import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { bannerAssets, cardData, additionalData, aboutfeature } from '../../assets/dummydata'
import { FaStar, FaHeart, FaLeaf, FaShippingFast, FaRobot } from 'react-icons/fa'
import { GiChefToque } from 'react-icons/gi'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useSearch } from '../../context/SearchContext'
import { getPratoDoDia, getTimeBasedMeal } from '../../utils/recommendations'

const Home = () => {
  const allCards = [...cardData, ...additionalData]
  const { addToCart } = useCart()
  const { searchHistory } = useSearch()
  const navigate = useNavigate()

  const pratoDoDia = getPratoDoDia(searchHistory)
  const mealTime = getTimeBasedMeal()

  const handlePedir = (item) => {
    addToCart(item)
    navigate('/cart')
  }

  return (
    <div className="min-h-screen bg-[#1C0F13]">
      <Navbar />

      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={bannerAssets.bannerImage}
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C0F13] via-[#1C0F13]/80 to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-block px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-sm font-medium mb-6">
              Alta Gastronomia
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-amber-100 leading-tight mb-6">
              Sabores que
              <span className="text-amber-500"> Encantam</span>
            </h1>
            <p className="text-lg text-amber-200/60 mb-8 leading-relaxed">
              Descubra uma experiência culinária única com ingredientes selecionados e pratos preparados pelos melhores chefs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/menu"
                className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold rounded-sm transition-colors duration-300 shadow-lg"
              >
                Ver Cardápio
              </Link>
              <Link
                to="/reserve"
                className="px-8 py-3 border border-amber-600/50 text-amber-400 hover:bg-amber-600/10 font-semibold rounded-sm transition-colors duration-300"
              >
                Reservar Mesa
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1C0F13]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-[#2D1822] to-[#2D1822] rounded-xl border border-amber-700/30 overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
              <div className="flex-shrink-0 w-48 h-48 md:w-56 md:h-56 rounded-xl overflow-hidden border-2 border-amber-500/30 shadow-xl shadow-amber-900/20">
                <img
                  src={pratoDoDia.image}
                  alt={pratoDoDia.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-400 text-xs font-medium mb-4">
                  <FaRobot /> Prato do Dia • {mealTime.icon} {mealTime.label}
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mb-3">
                  {pratoDoDia.title}
                </h2>
                <div className="flex items-center justify-center md:justify-start space-x-4 text-sm mb-3">
                  <span className="flex items-center text-amber-500">
                    <FaStar className="mr-1" /> {pratoDoDia.rating}
                  </span>
                  <span className="flex items-center text-rose-400">
                    <FaHeart className="mr-1" /> {pratoDoDia.hearts}
                  </span>
                  {pratoDoDia.popular && (
                    <span className="px-2 py-0.5 bg-amber-600 text-neutral-900 text-xs font-semibold rounded">Popular</span>
                  )}
                  {pratoDoDia.special && (
                    <span className="px-2 py-0.5 bg-purple-600 text-white text-xs font-semibold rounded">Especial</span>
                  )}
                </div>
                <p className="text-amber-200/60 mb-6 max-w-xl">{pratoDoDia.description}</p>
                <div className="flex items-center justify-center md:justify-start space-x-4">
                  <span className="text-amber-400 font-bold text-2xl">{pratoDoDia.price}</span>
                  <button
                    onClick={() => handlePedir(pratoDoDia)}
                    className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold text-sm rounded-sm transition-colors"
                  >
                    + Pedir
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#241318]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Destaques</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2">
              Pratos Especiais
            </h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {allCards.map((item) => (
              <div
                key={item.id}
                className="group bg-[#2D1822] rounded-lg overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-900/20"
              >
                <div className="relative overflow-hidden h-48">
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
                  {item.bestseller && (
                    <span className="absolute top-2 left-2 px-2 py-1 bg-rose-600 text-white text-xs font-semibold rounded">
                      Best Seller
                    </span>
                  )}
                  {item.special && (
                    <span className="absolute top-2 left-2 px-2 py-1 bg-purple-600 text-white text-xs font-semibold rounded">
                      Especial
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-amber-100 font-semibold text-lg mb-1">{item.title}</h3>
                  <div className="flex items-center space-x-2 text-sm mb-2">
                    <span className="flex items-center text-amber-500">
                      <FaStar className="mr-1" /> {item.rating}
                    </span>
                    <span className="flex items-center text-rose-400">
                      <FaHeart className="mr-1" /> {item.hearts}
                    </span>
                  </div>
                  <p className="text-amber-200/60 text-sm mb-3">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-amber-400 font-bold text-lg">{item.price}</span>
                    <button
                      onClick={() => handlePedir(item)}
                      className="px-4 py-1.5 bg-amber-600 hover:bg-amber-700 text-neutral-900 text-sm font-medium rounded-sm transition-colors"
                    >
                      + Pedir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1C0F13]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Por que Nos Escolher</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2">
              Experiência Premium
            </h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutfeature.map((feature, idx) => (
              <div
                key={idx}
                className="text-center p-6 bg-[#2D1822] rounded-lg border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300"
              >
                <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${feature.color} mb-4`}>
                  <feature.icon className="text-2xl text-white" />
                </div>
                <h3 className="text-amber-100 font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-amber-200/60 text-sm">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#241318]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Nossa História</span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2 mb-6">
                Onde a Paixão Encontra o Sabor
              </h2>
              <p className="text-amber-200/60 mb-6 leading-relaxed">
                No Excer, cada prato é uma obra de arte. Nossos chefs combinam técnicas tradicionais com
                inovação para criar experiências gastronômicas inesquecíveis.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3 text-amber-200/80">
                  <FaShippingFast className="text-amber-500" />
                  <span className="text-sm">Entrega Rápida</span>
                </div>
                <div className="flex items-center space-x-3 text-amber-200/80">
                  <GiChefToque className="text-amber-500" />
                  <span className="text-sm">Chefs Premiados</span>
                </div>
                <div className="flex items-center space-x-3 text-amber-200/80">
                  <FaLeaf className="text-amber-500" />
                  <span className="text-sm">Ingredientes Frescos</span>
                </div>
                <div className="flex items-center space-x-3 text-amber-200/80">
                  <FaHeart className="text-amber-500" />
                  <span className="text-sm">Feito com Amor</span>
                </div>
              </div>
              <Link
                to="/about"
                className="inline-flex px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold text-sm rounded-sm transition-colors duration-300"
              >
                Saiba Mais
              </Link>
            </div>
            <div className="relative">
              <img
                src={bannerAssets.bannerImage}
                alt="Restaurante"
                className="rounded-lg w-full h-96 object-cover border border-amber-900/30"
              />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-4 border-amber-600/30 rounded-lg" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-4 border-amber-600/30 rounded-lg" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Home
