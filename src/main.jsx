import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './reset.css'
import './index.css'    
import Dashboard from './pages/dashboard/Superior'
import NavegadorLateral from './pages/menulateral'
import MenuSuperior from './pages/menusuperior'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bar"> 
      <NavegadorLateral /> 

      <div className="content">
        <MenuSuperior />
      </div>
    </div>
        <Dashboard />

  </StrictMode>,
)
