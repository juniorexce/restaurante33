import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { features, stats, teamMembers } from '../../assets/dummydata'
import { FaQuoteLeft } from 'react-icons/fa'
import { FaFacebook, FaInstagram, FaXTwitter, FaLinkedin } from 'react-icons/fa6'

const socialIconMap = {
  twitter: FaXTwitter,
  instagram: FaInstagram,
  facebook: FaFacebook,
  linkedin: FaLinkedin,
}

const About = () => {
  return (
    <div className="min-h-screen bg-[#1C0F13]">
      <Navbar />

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/src/assets/hero.png')] bg-cover bg-center opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Sobre Nós</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-amber-100 mt-2 mb-6">
            Nossa <span className="text-amber-500">História</span>
          </h1>
          <p className="text-amber-200/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Somos apaixonados por criar experiências gastronômicas que unem tradição e inovação,
           levando o melhor da alta culinária até você.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#241318]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="text-center p-6 bg-[#2D1822] rounded-lg border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300"
              >
                <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${stat.gradient} mb-3`}>
                  <stat.icon className="text-xl text-white" />
                </div>
                <div className="text-3xl font-bold text-amber-400 mb-1">{stat.number}</div>
                <div className="text-amber-200/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1C0F13]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Diferenciais</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2">
              Por Que Somos Únicos
            </h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="group bg-[#2D1822] rounded-lg overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={feature.img}
                    alt={feature.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <feature.icon className="text-3xl text-amber-500 mb-3" />
                  <h3 className="text-xl font-semibold text-amber-100 mb-2">{feature.title}</h3>
                  <p className="text-amber-200/60 text-sm">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#241318]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Equipe</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2">
              Conheça Nossos Chefs
            </h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="group bg-[#2D1822] rounded-lg overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300 text-center"
              >
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <FaQuoteLeft className="text-amber-500/30 text-2xl mx-auto mb-2" />
                  <h3 className="text-xl font-semibold text-amber-100 mb-1">{member.name}</h3>
                  <span className="text-amber-500 text-sm font-medium">{member.role}</span>
                  <p className="text-amber-200/60 text-sm mt-2">{member.bio}</p>
                  <div className="flex justify-center space-x-3 mt-4">
                    {Object.entries(member.social).map(([platform, url]) => {
                      const Icon = socialIconMap[platform]
                      return Icon ? (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-amber-200/40 hover:text-amber-400 transition-colors"
                        >
                          <Icon />
                        </a>
                      ) : null
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default About
