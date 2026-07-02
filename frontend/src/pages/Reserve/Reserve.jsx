import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { bannerAssets } from '../../assets/dummydata'
import { FiUser, FiPhone, FiMail, FiCalendar, FiClock, FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'

const Reserve = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    notes: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const err = await res.json()
        throw new Error(err.message || 'Erro ao fazer reserva')
      }

      setSubmitted(true)
    } catch (err) {
      setError(err.message)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#1C0F13]">
        <Navbar />
        <section className="py-32">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <div className="text-6xl mb-6">✓</div>
            <h1 className="text-4xl font-serif font-bold text-amber-100 mb-4">Reserva Confirmada!</h1>
            <p className="text-amber-200/60 text-lg mb-8">
              Sua reserva foi recebida com sucesso. Entraremos em contato em breve para confirmar.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold rounded-sm transition-colors duration-300"
            >
              Voltar ao Início
            </button>
          </div>
        </section>
        <Footer />
      </div>
    )
  }

  const fields = [
    { label: 'Nome Completo', name: 'name', type: 'text', placeholder: 'Seu nome', Icon: FiUser },
    { label: 'Telefone', name: 'phone', type: 'tel', placeholder: '+55 11 99999-9999', Icon: FiPhone },
    { label: 'Email', name: 'email', type: 'email', placeholder: 'seu@email.com', Icon: FiMail },
    { label: 'Data', name: 'date', type: 'date', placeholder: '', Icon: FiCalendar },
    { label: 'Horário', name: 'time', type: 'time', placeholder: '', Icon: FiClock },
    { label: 'Nº de Pessoas', name: 'guests', type: 'number', placeholder: '2', Icon: FiUsers },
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
          <span className="text-amber-500 font-medium text-sm uppercase tracking-[0.2em]">Reserva</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-amber-100 mt-2 mb-6">
            Reserve Sua <span className="text-amber-500">Mesa</span>
          </h1>
          <p className="text-amber-200/60 max-w-2xl mx-auto text-lg leading-relaxed">
            Escolha a data e horário ideal para desfrutar de uma experiência gastronômica inesquecível.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#1C0F13]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2D1822] rounded-lg border border-amber-900/30 p-8">
            {error && (
              <div className="mb-6 p-4 bg-rose-900/30 border border-rose-600/50 rounded-lg text-rose-300 text-sm">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.map((field) => (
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
                        min={field.type === 'number' ? '1' : undefined}
                        required
                        className="w-full rounded-lg bg-[#1C0F13] text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-600 py-3 pl-10 pr-4 border border-amber-900/30"
                      />
                    </div>
                  </div>
                ))}
                <div className="md:col-span-2">
                  <label className="block text-amber-300 text-sm font-medium mb-2">
                    Observações
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Alguma preferência ou solicitação especial?"
                    className="w-full rounded-lg bg-[#1C0F13] text-amber-100 placeholder-amber-400/50 focus:outline-none focus:ring-2 focus:ring-amber-600 py-3 px-4 border border-amber-900/30 resize-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-neutral-900 font-semibold rounded-sm transition-colors duration-300"
              >
                Confirmar Reserva
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Reserve
