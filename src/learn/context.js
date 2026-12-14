import { createContext, useContext } from 'react'

// @learn:start learn-context
export const LearnContext = createContext(null)

export function useLearn() {
  return useContext(LearnContext)
}
// @learn:end learn-context
