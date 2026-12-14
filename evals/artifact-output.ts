// OMP can show a complete short JSON envelope with one elided, long string line.
// A linked line read is sufficient only when replacing that exact preview line
// reconstructs a response that passes the caller's full installed-contract checks.
const localFooter = /\n+\[Some lines truncated to \d+ bytes\. Use (local:\/\/\d+\.log):raw:(\d+)-(\d+) to read line \d+ whole\]$/u
const artifactPath = /^(artifact:\/\/[\w-]+|local:\/\/\d+\.log)(?::|$)/u

export function artifactId(path: string): string | undefined { return path.match(artifactPath)?.[1] }

export function artifactLink(value: string): string | undefined {
  const display = clean(value)
  return display.match(/\n\[[^\n]*Read (artifact:\/\/[\w-]+) for full output\]$/u)?.[1]
    ?? display.match(/\n\[raw output: (artifact:\/\/[\w-]+)\]$/u)?.[1]
    ?? display.match(localFooter)?.[1]
}

function clean(value: string): string {
  return value.trim().replace(/(?:\n+Wall time: [^\n]+)+$/u, '').trim()
}

export function recoveredOutput(value: string, preview: string, path: string): string {
  const display = clean(preview)
  const footer = display.match(localFooter)
  const line = clean(value)
  if (footer === null || footer[2] !== footer[3] || line.includes('\n')) return value
  const linkedLine = footer[1] + ':raw:' + footer[2]
  if (path !== linkedLine && path !== linkedLine + '-' + footer[3]) return value
  const lines = display.slice(0, footer.index).split('\n')
  const index = Number(footer[2]) - 1
  const clipped = lines[index]?.trim()
  if (!clipped?.endsWith('…') || !line.startsWith(clipped.slice(0, -1))) return value
  lines[index] = line
  return lines.join('\n')
}
