import { useLearn } from './context.js'

// Wraps a component. In learning mode it adds a dashed outline and a "</>" button
// that opens the lesson for that component.
// @learn:start explain-wrapper
export default function Explain({ lesson, when = true, children }) {
  const { enabled, openLesson, activeLessonId } = useLearn()

  if (!enabled || !when) return children

  const isActive = activeLessonId === lesson
  return (
    <div
      className={`relative rounded-xl outline-2 outline-dashed outline-offset-4 transition ${
        isActive ? 'outline-amber-400' : 'outline-sky-400/50'
      }`}
    >
      {children}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          openLesson(lesson)
        }}
        className={`absolute -top-3 -start-2 z-20 rounded-full px-2 py-0.5 font-mono text-xs font-bold shadow-lg transition hover:scale-110 ${
          isActive ? 'bg-amber-400 text-slate-950' : 'bg-sky-400 text-slate-950'
        }`}
        title="הצג את הקוד שמאחורי הרכיב"
      >
        {'</>'}
      </button>
    </div>
  )
}
// @learn:end explain-wrapper
