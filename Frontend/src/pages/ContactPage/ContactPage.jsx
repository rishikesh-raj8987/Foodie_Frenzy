import React, { useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { contactFormFields } from '../../assets/dummydata'
import { FiMapPin, FiPhone, FiMail, FiSend } from 'react-icons/fi'

const initialForm = contactFormFields.reduce((acc, field) => {
  acc[field.name] = ''
  return acc
}, { message: '' })

const ContactPage = () => {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setForm(initialForm)
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <>
      <Navbar />

      <section className="bg-gradient-to-br from-[#5c2c0e] via-[#3a2211] to-[#1a2438] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-center text-amber-300 mb-14">
            Connect With Us
          </h1>

          <div className="grid md:grid-cols-2 gap-10">
            {/* LEFT INFO CARDS */}
            <div className="space-y-6">
              <div className="bg-black/20 border-l-4 border-amber-500 rounded-xl p-6 flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-amber-600/30 flex items-center justify-center text-amber-300 text-xl">
                  <FiMapPin />
                </span>
                <div>
                  <h3 className="font-bold text-white">Our Headquater</h3>
                  <p className="text-amber-100/80">Madhubani, BIHAR</p>
                </div>
              </div>

              <div className="bg-black/20 border-l-4 border-emerald-500 rounded-xl p-6 flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-emerald-600/30 flex items-center justify-center text-emerald-300 text-xl">
                  <FiPhone />
                </span>
                <div>
                  <h3 className="font-bold text-white">Contact Number</h3>
                  <p className="text-amber-100/80">+91 9693974985</p>
                </div>
              </div>

              <div className="bg-black/20 border-l-4 border-orange-500 rounded-xl p-6 flex items-center gap-4">
                <span className="w-12 h-12 rounded-xl bg-orange-600/30 flex items-center justify-center text-orange-300 text-xl">
                  <FiMail />
                </span>
                <div>
                  <h3 className="font-bold text-white">Email Address</h3>
                  <p className="text-amber-100/80">rishikeshthakur8987@gmail.com</p>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}
            <form
              onSubmit={handleSubmit}
              className="bg-black/20 border border-amber-700/30 rounded-2xl p-8 space-y-5"
            >
              {contactFormFields.map(({ label, name, type, placeholder, pattern, Icon }) => (
                <div key={name}>
                  <label className="text-sm font-semibold text-white block mb-1">{label}</label>
                  <div className="relative">
                    <Icon className="absolute top-1/2 -translate-y-1/2 left-3 text-amber-400" />
                    <input
                      type={type}
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      placeholder={placeholder}
                      pattern={pattern}
                      className="w-full rounded-lg bg-white/10 border border-amber-500/20 text-white placeholder-amber-100/50 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                  </div>
                </div>
              ))}

              <div>
                <label className="text-sm font-semibold text-white block mb-1">Your Query</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Type your message here..."
                  className="w-full rounded-lg bg-white/10 border border-amber-500/20 text-white placeholder-amber-100/50 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold py-4 rounded-xl hover:brightness-110 transition-all active:scale-95"
              >
                Submit Query <FiSend />
              </button>

              {submitted && (
                <p className="text-emerald-400 text-center text-sm">
                  Thanks for reaching out! We'll get back to you soon.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default ContactPage
