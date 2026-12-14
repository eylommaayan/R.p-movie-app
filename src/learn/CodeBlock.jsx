import { getSnippet } from './sourceIndex.js'

const PROJECT_ROOT = import.meta.env.VITE_PROJECT_ROOT

const TOKEN =
  /(\/\/.*$|\{\/\*.*?\*\/\}|'[^']*'|"[^"]*"|`[^`]*`|<\/?[A-Za-z][\w.]*|\b(?:useState|useEffect|useContext|createContext)\b|\b(?:import|export|default|from|function|async|await|return|const|let|if|else|new|throw|true|false|null|continue)\b|\b\d+(?:\.\d+)?\b)/

function tokenClass(token) {
  if (token.startsWith('//') || token.startsWith('{/*')) return 'text-slate-500 italic'
  if (/^['"`]/.test(token)) return 'text-emerald-300'
  if (token.startsWith('<')) return 'text-sky-300'
  if (/^use|^create/.test(token)) return 'text-amber-300'
  if (/^\d/.test(token)) return 'text-orange-300'
  return 'text-fuchsia-300'
}

function highlight(text) {
  return text.split(TOKEN).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className={tokenClass(part)}>
        {part}
      </span>
    ) : (
      part
    ),
  )
}

export default function CodeBlock({ marker }) {
  const snippet = getSnippet(marker)

  if (!snippet) {
    return <p className="text-sm text-red-400">לא נמצא קטע קוד בשם: {marker}</p>
  }

  const location = `${snippet.file}:${snippet.startLine}-${snippet.endLine}`
  const editorLink = PROJECT_ROOT
    ? `vscode://file/${PROJECT_ROOT}/${snippet.file}:${snippet.startLine}`
    : null

  return (
    <figure dir="ltr" className="overflow-hidden rounded-lg border border-white/10 bg-slate-950">
      <figcaption className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-400">
        <span>{location}</span>
        {editorLink && (
          <a href={editorLink} className="text-sky-400 hover:underline">
            open in VS Code
          </a>
        )}
      </figcaption>
      <pre className="overflow-x-auto py-2 text-[13px] leading-6">
        <code>
          {snippet.lines.map((line) => (
            <div key={line.number} className="flex hover:bg-white/5">
              <span className="w-10 shrink-0 select-none pe-3 text-end text-slate-600">
                {line.number}
              </span>
              <span className="whitespace-pre pe-4 text-slate-200">{highlight(line.text)}</span>
            </div>
          ))}
        </code>
      </pre>
    </figure>
  )
}
