import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import Navbar from './components/Navbar'
import AuthProvider from './context/AuthContext';
import ProductDetail from './pages/ProductDetail'
import CartProvider from './context/CartContext'
import Checkout from './pages/checkout'
function App() {
  return (
  <AuthProvider>
    <CartProvider>
  <div className="app">
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/products/:id" element={<ProductDetail />} />
      
      

    </Routes>
  </div>
  </CartProvider>
  </AuthProvider>
);
   
  
}

export default App
