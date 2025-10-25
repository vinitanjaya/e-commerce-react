import { useState } from 'react'
import './styles/App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Dashboard from './pages/Dashboard'
import Shop from './pages/Shop'
import { CartProvider } from './components/Cart'

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/shop" element={<Shop/>}/>
        </Routes>
      </Router>
    </CartProvider>
  )
}

export default App
