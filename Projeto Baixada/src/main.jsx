import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './reset.css'
import './index.css'    
import Dashboard from './pages/dashboard'
import NavegadorLateral from './pages/menulateral'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Dashboard />
    <NavegadorLateral /> 

  </StrictMode>,
)
