import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { sleep } from '../../data.jsx'
import '../../index.css'
import App from './App.jsx'

// Retraso artificial para que se vea el fallback del servidor antes de hidratar
await sleep(1500)

hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <App />
  </StrictMode>,
)
