import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const rootElement = document.getElementById('root')!

// Create and mount the React application into the root DOM node.
createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
