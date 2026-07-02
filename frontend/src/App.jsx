import React from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Cart from './pages/Cart/Cart'
import Contact from './pages/Contact/Contact'
import Menu from './pages/Menu/Menu'
import Reserve from './pages/Reserve/Reserve'
import { useCart } from './context/CartContext'
import useVoiceCommands from './hooks/useVoiceCommands'
import VoiceControl from './components/VoiceControl/VoiceControl'

const App = () => {
  const navigate = useNavigate()
  const { addToCart, updateQuantity, removeItem, clearCart, cartItems } = useCart()
  const { isListening, transcript, feedback, toggleListening, supported, isModelLoading, modelProgress } = useVoiceCommands({
    addToCart, updateQuantity, removeItem, clearCart, cartItems, navigate,
  })

  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/reserve' element={<Reserve />} />
      </Routes>
      <VoiceControl
        isListening={isListening}
        feedback={feedback}
        transcript={transcript}
        toggleListening={toggleListening}
        supported={supported}
        isModelLoading={isModelLoading}
        modelProgress={modelProgress}
      />
    </>
  )
}

export default App
