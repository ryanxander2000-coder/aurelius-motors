import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/global.css'
import './styles/layout.css'
import './styles/home.css'
import './styles/pages.css'
import './styles/catalogue.css'
import './styles/vehicle-detail.css'
import './styles/transitions.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
