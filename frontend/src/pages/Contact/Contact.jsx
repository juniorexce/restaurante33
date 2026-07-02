import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { contactFormFields, bannerAssets } from '../../assets/dummydata'
import { FiPhone, FiMail, FiMapPin, FiClock } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', address: '', dish: '', query: ''
  })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const message = `
Name: ${formData.name}
Phone: ${formData.phone}
Email: ${formData.email}
Address: ${formData.address}
Dish: ${formData.dish}
Query: ${formData.query}
    `.trim()
    const whatsappNumber = '5511999999999'
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
    setFormData({ name: '', phone: '', email: '', address: '', dish: '', query: '' })
  }

  const contactInfo = [
    { icon: FiPhone, title: 'Telefone', text: '+55 11 99999-9999', link: 'tel:+5511999999999' },
    { icon: FiMail, title: 'Email', text: 'contato@gourmetresto.com', link: 'mailto:contato@gourmetresto.com' },
    { icon: FiMapPin, title: 'Endereço', text: 'Av. Paulista, 1000 - São Paulo, SP' },
    { icon: FiClock, title: 'Horários', text: 'Seg-Dom: 11h às 23h' },
  ]

  return (
    <div className="min-h-screen bg-[#1C0F13]">
      <Navbar />

      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={bannerAssets.bannerImage}
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1C0F13] via-[#1C0F13]/90 to-[#1C0F13]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Fale Conosco</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-amber-100 mt-2 mb-6">
            Entre em <span className="text-amber-500">Contato</span>
          </h1>
          <p className="text-amber-200/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Tem alguma dúvida ou quer fazer uma reserva? Estamos aqui para ajudar!
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#241318]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {contactInfo.map((info, idx) => (
              <div
                key={idx}
                className="text-center p-6 bg-[#2D1822] rounded-lg border border-amber-900/30 hover:border-amber-600/50 transition-all duration-300"
              >
                <info.icon className="text-3xl text-amber-500 mx-auto mb-3" />
                <h3 className="text-amber-100 font-semibold mb-1">{info.title}</h3>
                {info.link ? (
                  <a href={info.link} className="text-amber-200/60 text-sm hover:text-amber-400 transition-colors">
                    {info.text}
                  </a>
                ) : (
                  <p className="text-amber-200/60 text-sm">{info.text}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#1C0F13]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Formulário</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-amber-100 mt-2">
              Envie Sua Mensagem
            </h2>
            <div className="w-20 h-1 bg-amber-600 mx-auto mt-4" />
          </div>

          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6 bg-[#2D1822] p-8 rounded-lg border border-amber-900/30">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {contactFormFields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-amber-300 text-sm font-medium mb-2">
                      {field.label}
                    </label>
                    <div className="relative">
                      <field.Icon className="absolute top-1/2 -translate-y-1/2 left-3 text-amber-400" />
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        pattern={field.pattern}
                        required
                        className="w-full rounded-lg bg-[#1C0F13] text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-600 py-3 pl-10 pr-4 border border-amber-900/30"
                      />
                    </div>
                  </div>
                ))}
                <div className="md:col-span-2">
                  <label className="block text-amber-300 text-sm font-medium mb-2">
                    Mensagem / Dúvida
                  </label>
                  <textarea
                    name="query"
                    value={formData.query}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Digite sua mensagem aqui..."
                    required
                    className="w-full rounded-lg bg-[#1C0F13] text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-600 py-3 px-4 border border-amber-900/30 resize-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-sm transition-colors duration-300 flex items-center justify-center space-x-2"
              >
                <FaWhatsapp className="text-xl" />
                <span>Enviar via WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact
