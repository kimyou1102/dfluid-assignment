import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/exo-2/latin-400.css'
import '@fontsource/exo-2/latin-700.css'
import '@fontsource/montserrat/latin-400.css'
import '@fontsource/montserrat/latin-700.css'
import { App } from './App'
import './styles/tokens.css'

const root = document.getElementById('root')

if (!root) {
  throw new Error('The application root is missing')
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
