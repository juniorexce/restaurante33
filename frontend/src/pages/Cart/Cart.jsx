import React, { useMemo } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { FaStar, FaRobot } from 'react-icons/fa'
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { getRecommendations } from '../../utils/recommendations'

const Cart = () => {
  const { cartItems, updateQuantity, removeItem, addToCart, subtotal, tax, total, priceToNum } = useCart()
  const navigate = useNavigate()

  const recommendations = useMemo(() => getRecommendations(cartItems, 4), [cartItems])

  const handleFinalizar = () => {
    navigate('/reserve')
  }

  const handleAddRecommendation = (item) => {
    addToCart(item)
  }

  return (
    <div className="min-h-screen bg-[#1C0F13]">
      <Navbar />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">
              Seu Pedido
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-amber-100 mt-2">
              Carrinho
            </h1>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>

          {cartItems.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-amber-200/40 text-6xl mb-4">🛒</div>
              <h2 className="text-2xl font-semibold text-amber-100 mb-4">Seu carrinho está vazio</h2>
              <p className="text-amber-200/60 mb-8">Adicione pratos deliciosos ao seu carrinho!</p>
              <Link
                to="/menu"
                className="inline-flex px-6 py-3 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold rounded-sm transition-colors duration-300"
              >
                Ver Cardápio
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#2D1822] rounded-lg border border-amber-900/30 p-4 flex items-center gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-amber-100 font-semibold">{item.title}</h3>
                      <p className="text-amber-400 font-bold mt-1">
                        {item.price}
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        className="p-1.5 bg-[#1C0F13] text-amber-400 rounded hover:bg-amber-600/20 transition-colors"
                      >
                        <FiMinus />
                      </button>
                      <span className="text-amber-100 font-medium w-8 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        className="p-1.5 bg-[#1C0F13] text-amber-400 rounded hover:bg-amber-600/20 transition-colors"
                      >
                        <FiPlus />
                      </button>
                    </div>
                    <div className="text-amber-100 font-semibold w-20 text-right">
                      ₹{(priceToNum(item.price) * item.quantity).toFixed(0)}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-rose-400 hover:text-rose-300 transition-colors"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-[#2D1822] rounded-lg border border-amber-900/30 p-6 h-fit">
                <h2 className="text-xl font-semibold text-amber-100 mb-6">Resumo do Pedido</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between text-amber-200/80">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-amber-200/80">
                    <span>Taxa (5%)</span>
                    <span>₹{tax.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-amber-200/80">
                    <span>Frete</span>
                    <span className="text-emerald-400">Grátis</span>
                  </div>
                  <div className="border-t border-amber-900/40 pt-3 flex justify-between text-amber-100 font-bold text-lg">
                    <span>Total</span>
                    <span className="text-amber-400">₹{total.toFixed(0)}</span>
                  </div>
                </div>
                <button
                  onClick={handleFinalizar}
                  className="w-full mt-6 py-3 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold rounded-sm transition-colors duration-300"
                >
                  Finalizar Pedido
                </button>
                <Link
                  to="/menu"
                  className="block text-center mt-3 text-amber-400 hover:text-amber-300 text-sm transition-colors"
                >
                  Continuar Comprando
                </Link>
              </div>
            </div>
          )}

          {cartItems.length > 0 && recommendations.length > 0 && (
            <section className="mt-16">
              <div className="flex items-center gap-3 mb-8">
                <FaRobot className="text-amber-500 text-xl" />
                <div>
                  <h2 className="text-2xl font-serif font-bold text-amber-100">
                    Sugestões para Você
                  </h2>
                  <p className="text-amber-200/60 text-sm">
                    Acompanhamentos e pratos similares baseados no seu carrinho
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {recommendations.map((item) => (
                  <div
                    key={item.id}
                    className="group bg-[#2D1822] rounded-lg overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/20"
                  >
                    <div className="relative overflow-hidden h-40">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      {item.popular && (
                        <span className="absolute top-2 left-2 px-2 py-1 bg-amber-600 text-neutral-900 text-xs font-semibold rounded">
                          Popular
                        </span>
                      )}
                      {item.special && (
                        <span className="absolute top-2 left-2 px-2 py-1 bg-purple-600 text-white text-xs font-semibold rounded">
                          Especial
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="text-amber-100 font-semibold text-base mb-1">{item.title}</h3>
                      <div className="flex items-center space-x-2 text-xs mb-2">
                        <span className="flex items-center text-amber-500">
                          <FaStar className="mr-1" /> {item.rating}
                        </span>
                      </div>
                      <p className="text-amber-200/60 text-xs mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-amber-400 font-bold">{item.price}</span>
                        <button
                          onClick={() => handleAddRecommendation(item)}
                          className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-neutral-900 text-xs font-medium rounded-sm transition-colors"
                        >
                          + Adicionar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Cart
