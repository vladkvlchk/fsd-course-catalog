import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Mock API must be imported BEFORE App so the fetch interceptor is in place.
import './app/mock-api'
import { App } from './app/App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
