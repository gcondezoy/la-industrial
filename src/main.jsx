import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.scss'
import App from './App.jsx'
import { initAnalytics } from './analytics.js'

initAnalytics()

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En producción el HTML ya viene pre-renderizado; en desarrollo llega vacío
if (container.hasChildNodes()) hydrateRoot(container, app)
else createRoot(container).render(app)
