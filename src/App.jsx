import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Checkout from './pages/checkout'
import Auth from './pages/Auth'
import Navbar from './components/Navbar'

function App() {
  return (
  <div className="app">
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/auth" element={<Auth />} />
    </Routes>
  </div>
);
   
  
}

export default App
