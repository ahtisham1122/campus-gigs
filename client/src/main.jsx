// main.jsx – the starting point of the React app
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter enables URL-based page navigation */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
