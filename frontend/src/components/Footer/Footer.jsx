import React from 'react'
import { Link } from 'react-router-dom'
import { PiChefHat } from 'react-icons/pi'
import { socialIcons } from '../../assets/dummydata'

const Footer = () => {
  return (
    <footer className="bg-[#2D1822] border-t-4 border-amber-950 text-amber-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <PiChefHat className="text-3xl text-amber-500" />
              <div>
                <span className="font-serif text-xl font-bold tracking-wide text-amber-400">
                  Exc<span className="text-amber-100">er</span>
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-amber-200/60">
              Experiência gastronômica premium com os melhores sabores da culinária internacional.
            </p>
          </div>
          <div>
            <h3 className="text-amber-400 font-semibold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-amber-400 transition-colors">Início</Link></li>
              <li><Link to="/menu" className="hover:text-amber-400 transition-colors">Menu</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">Sobre Nós</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contato</Link></li>
              <li><Link to="/cart" className="hover:text-amber-400 transition-colors">Carrinho</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-amber-400 font-semibold mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              {socialIcons.map((social, idx) => (
                <a
                  key={idx}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-200/60 hover:text-amber-400 transition-colors text-2xl"
                >
                  <social.icon />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-amber-900/40 text-center text-sm text-amber-200/40">
              &copy; {new Date().getFullYear()} Excer. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  )
}

export default Footer
