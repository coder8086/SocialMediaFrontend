import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Register from './pages/register.jsx'
import { BrowserRouter, Routes,Route } from 'react-router-dom'

import LandingPage from './pages/landingPage.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <BrowserRouter>
    <Routes>
        <Route path="/" element={<App />} />
         <Route path="/register" element={<Register />} />
         <Route path="/landingPage" element={<LandingPage/>} />
    </Routes>
  </BrowserRouter>
  </StrictMode>,
)
