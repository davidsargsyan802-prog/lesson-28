import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './PagesMainStyles.css'
import { AppRouter } from './App.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppRouter />
  </BrowserRouter>,
)
