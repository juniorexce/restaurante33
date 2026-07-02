import React, { useState, useMemo, useRef, useEffect } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { cardData, additionalData } from '../../assets/dummydata'
import { dummyMenuData } from '../../assets/OmDD'
import { FaStar, FaHeart, FaLightbulb } from 'react-icons/fa'
import { FiSearch, FiX } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useSearch } from '../../context/SearchContext'
import { smartSearch, autocomplete } from '../../utils/smartSearch'

const categories = [
  { key: 'todos', label: 'Todos' },
  { key: 'Breakfast', label: 'Café da Manhã' },
  { key: 'Lunch', label: 'Almoço' },
  { key: 'Dinner', label: 'Jantar' },
  { key: 'Mexican', label: 'Mexicano' },
  { key: 'Italian', label: 'Italiano' },
  { key: 'Desserts', label: 'Sobremesas' },
  { key: 'Drinks', label: 'Bebidas' },
]

function normalizeItem(item) {
  return {
    id: item.id,
    title: item.title || item.name || '',
    price: item.price,
    image: item.image,
    rating: item.rating || 0,
    hearts: item.hearts || 0,
    description: item.description || '',
    popular: item.popular || false,
    bestseller: item.bestseller || false,
    special: item.special || false,
  }
}

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState('todos')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [autocompleteOptions, setAutocompleteOptions] = useState([])
  const searchRef = useRef(null)
  const { addToCart } = useCart()
  const { searchQuery, setSearchQuery, addSearch } = useSearch()
  const navigate = useNavigate()

  const allItems = useMemo(() => {
    const main = [...cardData, ...additionalData].map(normalizeItem)
    const om = Object.values(dummyMenuData).flat().map(normalizeItem)
    const combined = [...main, ...om]
    const seen = new Set()
    return combined.filter((item) => {
      const key = String(item.id)
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
  }, [])

  const itemsWithCategory = useMemo(() => {
    const catMap = {}
    for (const [cat, items] of Object.entries(dummyMenuData)) {
      for (const item of items) {
        catMap[item.id] = cat
      }
    }
    return allItems.map((item) => ({
      ...item,
      category: catMap[item.id] || '',
    }))
  }, [allItems])

  const filteredItems = useMemo(() => {
    let items = itemsWithCategory
    if (activeCategory !== 'todos') {
      items = items.filter((item) => item.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const { results } = smartSearch(items, searchQuery)
      return results
    }
    return items
  }, [itemsWithCategory, activeCategory, searchQuery])

  const searchSuggestions = useMemo(() => {
    if (!searchQuery.trim()) return []
    const { suggestions } = smartSearch(itemsWithCategory, searchQuery)
    return suggestions
  }, [itemsWithCategory, searchQuery])

  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const ac = autocomplete(itemsWithCategory, searchQuery)
      setAutocompleteOptions(ac)
    } else {
      setAutocompleteOptions([])
    }
  }, [searchQuery, itemsWithCategory])

  useEffect(() => {
    function handleClickOutside(e) {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handlePedir = (item) => {
    addToCart(item)
    navigate('/cart')
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      addSearch(searchQuery)
      setShowSuggestions(true)
    }
  }

  return (
    <div className="min-h-screen bg-[#1C0F13]">
      <Navbar />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Cardápio</span>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2">
              Nosso Menu
            </h1>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>

          <div ref={searchRef} className="relative max-w-lg mx-auto mb-8">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value)
                  setShowSuggestions(true)
                }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Buscar por nome, ingrediente, preço (ex: barato, caro)..."
                className="w-full bg-[#2D1822] text-amber-100 placeholder-amber-600/50 text-sm py-3 pl-12 pr-10 rounded-sm border border-amber-900/40 focus:border-amber-600/60 focus:outline-none focus:ring-1 focus:ring-amber-600/30"
              />
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-500/60 text-lg" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); setAutocompleteOptions([]) }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500/60 hover:text-amber-400"
                >
                  <FiX size={18} />
                </button>
              )}
            </form>

            {showSuggestions && searchQuery.trim() && (autocompleteOptions.length > 0 || searchSuggestions.length > 0) && (
              <div className="absolute z-50 top-full mt-1 left-0 right-0 bg-[#2D1822] border border-amber-800/40 rounded-sm shadow-xl shadow-black/50">
                {autocompleteOptions.length > 0 && (
                  <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-amber-500/60 font-medium">
                    Sugestões
                  </div>
                )}
                {autocompleteOptions.map((text, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setSearchQuery(text)
                      setShowSuggestions(false)
                      addSearch(text)
                    }}
                    className="w-full text-left px-4 py-2 text-amber-200 hover:bg-amber-600/20 hover:text-amber-100 text-sm transition-colors flex items-center gap-2"
                  >
                    <FaLightbulb className="text-amber-500/60 text-xs shrink-0" />
                    {text}
                  </button>
                ))}
                {searchSuggestions.length > 0 && searchSuggestions.some((s) => !autocompleteOptions.includes(s)) && (
                  <>
                    <div className="border-t border-amber-800/30 mx-3" />
                    <div className="px-3 py-2 text-[10px] uppercase tracking-widest text-amber-500/60 font-medium">
                      Dicas
                    </div>
                    {searchSuggestions.filter((s) => !autocompleteOptions.includes(s)).slice(0, 3).map((tip, i) => (
                      <div
                        key={i}
                        className="px-4 py-2 text-amber-300/60 text-xs flex items-center gap-2"
                      >
                        <span className="text-amber-500/40">💡</span>
                        {tip}
                      </div>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 text-sm font-medium rounded-sm transition-colors ${
                  activeCategory === cat.key
                    ? 'bg-amber-600 text-neutral-900'
                    : 'bg-[#2D1822] text-amber-200/80 border border-amber-900/40 hover:border-amber-600/50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {filteredItems.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-amber-200/40 text-5xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-amber-100 mb-2">Nenhum prato encontrado</h3>
              <p className="text-amber-200/60 mb-4">Tente buscar por outro termo ou categoria.</p>
              {searchSuggestions.length > 0 && (
                <div className="max-w-md mx-auto">
                  <p className="text-amber-500/80 text-sm font-medium mb-2">💡 Dicas:</p>
                  {searchSuggestions.map((tip, i) => (
                    <p key={i} className="text-amber-300/60 text-sm">• {tip}</p>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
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
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Menu
