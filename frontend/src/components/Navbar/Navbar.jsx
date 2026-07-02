import React, { useState, useRef, useEffect } from 'react';
import { PiChefHat } from 'react-icons/pi';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiSearch, FiX } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import { useSearch } from '../../context/SearchContext';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const { searchQuery, setSearchQuery, addSearch } = useSearch();
  const navigate = useNavigate();
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '/' && !searchFocused) {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [searchFocused])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      addSearch(searchQuery)
      navigate('/menu')
    }
  }

  const navLinks = [
    { name: 'Início', to: '/' },
    { name: 'Menu', to: '/menu' },
    { name: 'Sobre Nós', to: '/about' },
    { name: 'Contato', to: '/contact' },
  ];

  return (
    <nav className="bg-[#2D1822] border-b-4 border-amber-950 sticky top-0 z-50 shadow-2xl font-sans text-amber-100">
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-amber-400 to-transparent opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          <Link to="/" className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute -inset-2 bg-amber-500/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <PiChefHat className="text-3xl md:text-4xl text-amber-500 transition-transform group-hover:rotate-12 duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wide text-amber-400">
                Exc<span className="text-amber-100">er</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/80 -mt-1">
                Alta Gastronomia
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className={`relative w-full transition-all duration-300 ${searchFocused ? 'scale-105' : ''}`}>
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                placeholder="Buscar pratos... (aperte /)"
                className="w-full bg-[#1C0F13] text-amber-100 placeholder-amber-600/50 text-sm py-2 pl-10 pr-8 rounded-sm border border-amber-900/40 focus:border-amber-600/60 focus:outline-none focus:ring-1 focus:ring-amber-600/30 transition-all"
              />
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500/60 text-sm" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-amber-500/60 hover:text-amber-400"
                >
                  <FiX size={14} />
                </button>
              )}
            </form>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.to}
                className="relative text-sm font-medium tracking-wider text-amber-200/80 hover:text-amber-400 transition-colors duration-200 before:content-[''] before:absolute before:-bottom-1 before:left-0 before:w-0 before:h-0.5 before:bg-amber-500 before:transition-all hover:before:w-full"
              >
                {link.name}
              </Link>
            ))}
            
            <Link
              to="/reserve"
              className="bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold text-sm px-5 py-2.5 rounded-sm transition-colors duration-300 shadow-md"
            >
              Reservar Mesa
            </Link>
          </div>

          <div className="flex md:hidden items-center space-x-2">
            <Link
              to="/menu"
              className="p-2 text-amber-400 hover:text-amber-300"
            >
              <FiSearch size={20} />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-amber-400 hover:text-amber-300 focus:outline-none p-2"
              aria-label="Toggle Menu"
            >
              {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>

        </div>
      </div>

      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-3 bg-[#241318] border-t border-amber-900/40">
          <form onSubmit={(e) => { handleSearch(e); setIsOpen(false) }} className="relative mb-4">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar pratos..."
              className="w-full bg-[#1C0F13] text-amber-100 placeholder-amber-600/50 text-sm py-2.5 pl-10 pr-3 rounded-sm border border-amber-900/40 focus:border-amber-600/60 focus:outline-none"
            />
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-amber-500/60" />
          </form>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              onClick={() => setIsOpen(false)}
              className="block text-base font-medium text-amber-200/90 hover:text-amber-400 py-2 border-b border-amber-900/20"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/reserve"
            onClick={() => setIsOpen(false)}
            className="block w-full mt-2 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold text-sm py-3 rounded-sm text-center transition-colors duration-300"
          >
            Reservar Mesa
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;