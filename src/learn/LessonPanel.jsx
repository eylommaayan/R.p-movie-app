import { useLearn } from './context.js'
import { lessons } from './lessons.js'
import CodeBlock from './CodeBlock.jsx'

export default function LessonPanel() {
  const { activeLessonId, openLesson, closeLesson } = useLearn()
  const lesson = lessons[activeLessonId]

  if (!lesson) return null

  return (
    <aside className="fixed inset-y-0 left-0 z-[60] flex w-full max-w-xl flex-col border-e border-white/10 bg-slate-900 shadow-2xl">
      <header className="flex items-start justify-between gap-4 border-b border-white/10 p-5">
        <div>
          <p className="text-xs font-semibold tracking-wide text-sky-400">שיעור</p>
          <h2 className="text-xl font-bold">{lesson.title}</h2>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {lesson.concepts.map((concept) => (
              <span key={concept} dir="ltr" className="rounded bg-white/10 px-2 py-0.5 font-mono text-xs">
                {concept}
              </span>
            ))}
          </div>
        </div>
        <button
          type="button"
          onClick={closeLesson}
          className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
          aria-label="סגור"
        >
          ✕
        </button>
      </header>

      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        <p className="leading-7 text-slate-300">{lesson.summary}</p>

        {lesson.steps.map((step, index) => (
          <section key={step.marker} className="space-y-2">
            <h3 className="font-semibold">
              <span className="me-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-400 text-sm text-slate-950">
                {index + 1}
              </span>
              {step.title}
            </h3>
            <CodeBlock marker={step.marker} />
            <p className="leading-7 text-slate-300">{step.note}</p>
          </section>
        ))}

        <nav className="border-t border-white/10 pt-5">
          <p className="mb-2 text-sm text-slate-400">כל השיעורים בפרויקט:</p>
          <div className="flex flex-wrap gap-2">
            {Object.entries(lessons).map(([id, item]) => (
              <button
                key={id}
                type="button"
                onClick={() => openLesson(id)}
                className={`rounded-full px-3 py-1 text-sm transition ${
                  id === activeLessonId
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 hover:bg-white/20'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </aside>
  )
}
