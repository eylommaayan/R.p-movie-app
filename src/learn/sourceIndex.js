// Loads the source code of every file under src as plain text (the ?raw query in Vite),
// so the learning panel can show the real code lines rather than a copy of them.
const files = import.meta.glob('/src/**/*.{js,jsx}', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Built from pieces so this file does not count as a marker itself
const MARKER = '@' + 'learn:'
const markerRegex = new RegExp(`${MARKER}(start|end)\\s+([\\w-]+)`)

// @learn:start snippet-extract
export function getSnippet(id) {
  for (const [path, text] of Object.entries(files)) {
    const lines = text.split(/\r?\n/)
    const start = lines.findIndex((line) => isMarker(line, 'start', id))
    if (start === -1) continue

    const end = lines.findIndex((line, i) => i > start && isMarker(line, 'end', id))
    const body = lines
      .slice(start + 1, end === -1 ? undefined : end)
      .map((text, i) => ({ number: start + 2 + i, text }))
      .filter((line) => !markerRegex.test(line.text))

    return {
      file: path.replace(/^\//, ''),
      startLine: body[0]?.number,
      endLine: body.at(-1)?.number,
      lines: dedent(body),
    }
  }
  return null
}
// @learn:end snippet-extract

function isMarker(line, kind, id) {
  const match = line.match(markerRegex)
  return match !== null && match[1] === kind && match[2] === id
}

function dedent(lines) {
  const indents = lines
    .filter((line) => line.text.trim())
    .map((line) => line.text.match(/^\s*/)[0].length)
  const min = indents.length ? Math.min(...indents) : 0
  return lines.map((line) => ({ ...line, text: line.text.slice(min) }))
}
