import { useState } from 'react'
import { LearnContext } from './context.js'

export default function LearnProvider({ children }) {
  // @learn:start learn-provider-state
  const [enabled, setEnabled] = useState(() => localStorage.getItem('learn-mode') !== 'off')
  const [activeLessonId, setActiveLessonId] = useState(null)

  function toggle() {
    const next = !enabled
    setEnabled(next)
    localStorage.setItem('learn-mode', next ? 'on' : 'off')
    if (!next) setActiveLessonId(null)
  }
  // @learn:end learn-provider-state

  const value = {
    enabled,
    toggle,
    activeLessonId,
    openLesson: setActiveLessonId,
    closeLesson: () => setActiveLessonId(null),
  }

  return <LearnContext.Provider value={value}>{children}</LearnContext.Provider>
}
