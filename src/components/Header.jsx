import { useLearn } from '../learn/context.js'
import Explain from '../learn/Explain.jsx'

export default function Header() {
  const { enabled, toggle, openLesson } = useLearn()

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Explain lesson="tailwind">
          {/* @learn:start header-title */}
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            <span className="text-red-500">קולנוע</span> עכשיו
          </h1>
          {/* @learn:end header-title */}
        </Explain>

        <div className="flex items-center gap-3">
          {enabled && (
            <button
              type="button"
              onClick={() => openLesson('overview')}
              className="rounded-full border border-sky-400/50 px-4 py-2 text-sm text-sky-300 hover:bg-sky-400/10"
            >
              מאיפה הכל מתחיל?
            </button>
          )}

          <Explain lesson="learn-mode">
            {/* @learn:start learn-toggle-button */}
            <button
              type="button"
              onClick={toggle}
              aria-pressed={enabled}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                enabled ? 'bg-sky-400 text-slate-950' : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {enabled ? 'מצב לימוד: פעיל' : 'מצב לימוד: כבוי'}
            </button>
            {/* @learn:end learn-toggle-button */}
          </Explain>
        </div>
      </div>
    </header>
  )
}
