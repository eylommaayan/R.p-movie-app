import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LearnProvider from './learn/LearnProvider.jsx'

// @learn:start main-render
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LearnProvider>
      <App />
    </LearnProvider>
  </StrictMode>,
)
// @learn:end main-render
