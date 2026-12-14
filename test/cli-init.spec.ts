import { spawnSync } from 'node:child_process'
import { cp, mkdtemp, mkdir, readFile, readdir, symlink } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { roots, cli, initTargets, put, json, snapshotTree } from './fixtures/cli-suite.js'


describe('focused-spec CLI', () => {
  it('requires explicit init targets without interactive input', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-explicit-'))
    roots.push(root)
    await mkdir(join(root, '.claude'))
    for (const args of [[], ['--json']]) {
      const result = spawnSync(process.execPath, [cli, 'init', ...args], { cwd: root, encoding: 'utf8' })
      expect(result.status).toBe(1)
      expect(result.stderr).toContain('--tools')
      expect(await readdir(root, { recursive: true })).toEqual(['.claude'])
    }
  })

  it('rejects invalid init arguments before writing files', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-invalid-'))
    roots.push(root)
    for (const args of [['--tools', 'unknown'], ['--tools', 'all'], ['--tools', 'none'], ['--tools', 'claude,'], ['--tools', ''], ['--tools'], ['--wat'], ['--tools', 'claude', '--tools', 'codex'], [root, root, '--tools', 'claude']]) {
      const result = spawnSync(process.execPath, [cli, 'init', ...args], { cwd: root, encoding: 'utf8' })
      expect(result.status).toBe(1)
      expect(result.stderr).toContain('init --help')
      expect(await readdir(root)).toEqual([])
    }
  })

  it('rejects unavailable init roots without creating a project', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-root-'))
    roots.push(root)
    await put(root, 'file', 'not a directory')
    for (const path of [join(root, 'missing'), join(root, 'file')]) {
      const result = spawnSync(process.execPath, [cli, 'init', path, '--tools', 'claude', '--json'], { cwd: root, encoding: 'utf8' })
      expect(result.status).toBe(1)
      expect(json(result.stdout)).toMatchObject({ root: null, files: [], errors: expect.arrayContaining([expect.objectContaining({ message: expect.any(String) })]) })
    }
    expect(await readdir(root)).toEqual(['file'])
  })

  it('reports actual init actions and conflicts as one JSON document', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-json-'))
    roots.push(root)
    const invoke = (...args: string[]) => spawnSync(process.execPath, [cli, 'init', root, '--tools', ' agents,codex,agents ', '--json', ...args], { encoding: 'utf8' })
    const preview = invoke('--dry-run')
    expect(preview.status, preview.stderr).toBe(0)
    expect(json(preview.stdout)).toMatchObject({ tools: ['agents', 'codex'], dryRun: true, files: [{ path: '.agents/skills/focused-spec/SKILL.md', action: 'install', applied: false }], errors: [] })
    const installed = invoke()
    expect(installed.status, installed.stderr).toBe(0)
    expect(json(installed.stdout)).toMatchObject({ files: [{ path: '.agents/skills/focused-spec/SKILL.md', action: 'install', applied: true }], errors: [] })
    await put(root, '.agents/skills/focused-spec/SKILL.md', 'custom loader')
    const conflict = invoke()
    expect(conflict.status).toBe(1)
    expect(json(conflict.stdout)).toMatchObject({ files: [{ path: '.agents/skills/focused-spec/SKILL.md', action: 'conflict', applied: false }], errors: expect.arrayContaining([expect.objectContaining({ path: '.agents/skills/focused-spec/SKILL.md' })]) })
    expect(await readFile(join(root, '.agents/skills/focused-spec/SKILL.md'), 'utf8')).toBe('custom loader')
  })
  it('auto installs the shared loader in an unconfigured project', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-auto-fallback-'))
    roots.push(root)
    const preview = spawnSync(process.execPath, [cli, 'init', root, '--tools', 'auto', '--dry-run', '--json'], { encoding: 'utf8' })
    expect(preview.status, preview.stderr).toBe(0)
    expect(json(preview.stdout)).toMatchObject({ tools: ['agents'], files: [{ path: '.agents/skills/focused-spec/SKILL.md', action: 'install', applied: false }], errors: [] })
    const installed = spawnSync(process.execPath, [cli, 'init', root, '--tools', 'auto', '--json'], { encoding: 'utf8' })
    expect(installed.status, installed.stderr).toBe(0)
    expect(json(installed.stdout)).toMatchObject({ tools: ['agents'], files: [{ path: '.agents/skills/focused-spec/SKILL.md', action: 'install', applied: true }], errors: [] })
    expect(await readdir(root, { recursive: true })).toEqual(['.agents', '.agents/skills', '.agents/skills/focused-spec', '.agents/skills/focused-spec/SKILL.md'])
  })

  it('auto detects project-local hosts and deduplicates shared destinations', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-auto-hosts-'))
    const home = await mkdtemp(join(tmpdir(), 'focused-init-auto-home-'))
    roots.push(root, home)
    for (const path of ['.claude', '.amp', '.codex/skills']) await mkdir(join(root, path), { recursive: true })
    await put(root, '.claude/project-note.md', 'keep project notes')
    await put(home, '.minimax/settings.json', 'keep home settings')
    const beforeHome = await snapshotTree(home)
    const result = spawnSync(process.execPath, [cli, 'init', root, '--tools', 'auto', '--json'], {
      encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home },
    })
    expect(result.status, result.stderr).toBe(0)
    const response = json(result.stdout)
    expect(response.tools).toEqual(['amp', 'claude', 'codex'])
    const installed = [
      '.agents/skills/focused-spec/SKILL.md',
      '.claude/commands/focused-spec.md',
      '.claude/skills/focused-spec/SKILL.md',
    ]
    expect(response.files).toHaveLength(installed.length)
    expect(response.files).toEqual(expect.arrayContaining(installed.map(path => ({ path, action: 'install', applied: true }))))
    const tree = JSON.parse(await snapshotTree(root)) as [string, string][]
    expect(tree.filter(([, kind]) => kind !== 'directory').map(([path]) => path)).toEqual([...installed, '.claude/project-note.md'].sort())
    expect(await readFile(join(root, '.claude/project-note.md'), 'utf8')).toBe('keep project notes')
    expect(await snapshotTree(home)).toBe(beforeHome)
  })

  it('blocks automatic writes on divergent and unsafe destinations', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-auto-conflict-'))
    roots.push(root)
    await mkdir(join(root, '.omp'))
    const invoke = (...args: string[]) => spawnSync(process.execPath, [cli, 'init', root, '--tools', 'auto', '--json', ...args], { encoding: 'utf8' })
    const skill = '.claude/skills/focused-spec/SKILL.md'
    await put(root, skill, 'custom loader\n')
    const before = await snapshotTree(root)
    const conflict = invoke()
    expect(conflict.status).toBe(1)
    expect(json(conflict.stdout)).toMatchObject({ files: expect.arrayContaining([{ path: skill, action: 'conflict', applied: false }]) })
    expect(await snapshotTree(root)).toBe(before)
    const replaced = invoke('--replace')
    expect(replaced.status, replaced.stderr).toBe(0)
    expect(json(replaced.stdout)).toMatchObject({ files: expect.arrayContaining([{ path: skill, action: 'replace', applied: true }]) })
    expect(await readFile(join(root, skill), 'utf8')).not.toBe('custom loader\n')

    const outside = await mkdtemp(join(tmpdir(), 'focused-init-auto-outside-'))
    roots.push(outside)
    await put(outside, 'sentinel', 'do not modify outside project')
    await symlink(outside, join(root, '.cursor'), 'dir')
    await mkdir(join(root, '.gemini'))
    const beforeUnsafe = await snapshotTree(root)
    const beforeOutside = await snapshotTree(outside)
    const unsafe = invoke('--replace')
    expect(unsafe.status).toBe(1)
    expect(json(unsafe.stdout).errors).toEqual(expect.arrayContaining([expect.objectContaining({ message: expect.stringMatching(/symlink/i) })]))
    expect(await snapshotTree(root)).toBe(beforeUnsafe)
    expect(await snapshotTree(outside)).toBe(beforeOutside)
  })

  it('does not add detected hosts to an explicit init target', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-explicit-host-'))
    roots.push(root)
    await put(root, '.omp/settings.json', 'keep existing host settings')
    const invoke = (...args: string[]) => spawnSync(process.execPath, [cli, 'init', root, '--tools', 'claude', '--json', ...args], { encoding: 'utf8' })
    const before = await snapshotTree(root)
    const preview = invoke('--dry-run')
    expect(preview.status, preview.stderr).toBe(0)
    expect(json(preview.stdout)).toMatchObject({ tools: ['claude'], files: [
      { path: '.claude/skills/focused-spec/SKILL.md', action: 'install', applied: false },
      { path: '.claude/commands/focused-spec.md', action: 'install', applied: false },
    ] })
    expect(await snapshotTree(root)).toBe(before)
    const installed = invoke()
    expect(installed.status, installed.stderr).toBe(0)
    expect(json(installed.stdout)).toMatchObject({ tools: ['claude'], files: [
      { path: '.claude/skills/focused-spec/SKILL.md', action: 'install', applied: true },
      { path: '.claude/commands/focused-spec.md', action: 'install', applied: true },
    ] })
    expect(await readdir(join(root, '.omp'))).toEqual(['settings.json'])
    expect(await readdir(root)).toEqual(['.claude', '.omp'])
  })

  it('explains initialization without reading or modifying project state', async () => {
    const root = await mkdtemp(join(tmpdir(), 'focused-init-help-'))
    roots.push(root)
    await cp(new URL('../packages/core/dist/', import.meta.url), join(root, 'dist'), { recursive: true })
    await symlink(fileURLToPath(new URL('../node_modules', import.meta.url)), join(root, 'node_modules'), 'dir')
    await put(root, 'package.json', '{"type":"module"}')
    await put(root, '.focused-spec/config.yaml', 'invalid: [')
    const before = await readdir(root, { recursive: true })
    const home = join(root, 'missing-home')
    for (const args of [['init', '--help'], ['init', '-h'], ['help', 'init'], ['init', '--json', '--help']]) {
      const result = spawnSync(process.execPath, [join(root, 'dist/cli.js'), ...args], { cwd: root, encoding: 'utf8', env: { ...process.env, HOME: home, USERPROFILE: home } })
      expect(result.status, result.stderr).toBe(0)
      expect(result.stderr).toBe('')
      expect(result.stdout).toContain('--replace')
      expect(result.stdout).toContain('--dry-run')
      expect(result.stdout).toContain('--no-animation')
      expect(result.stdout).toContain('Space to toggle')
      for (const target of initTargets) {
        expect(result.stdout).toContain(target.id)
        expect(result.stdout).toContain(`${target.home ? '~/' : ''}${target.skill}`)
        if (target.command !== null) expect(result.stdout).toContain(target.command)
      }
      expect(result.stdout).toMatch(/windsurf\s*->\s*devin/)
      expect(result.stdout).toMatch(/global-only/i)
      expect(result.stdout).toMatch(/canonical absolute/i)
      expect(await readdir(root, { recursive: true })).toEqual(before)
    }
  })
})
