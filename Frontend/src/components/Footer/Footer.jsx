import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { socialIcons } from '../../assets/dummydata'
import { FiMail } from 'react-icons/fi'

const navItems = [
  { name: 'Home', to: '/' },
  { name: 'Menu', to: '/menu' },
  { name: 'About Us', to: '/about' },
  { name: 'Contact', to: '/contact' },
]

const Footer = () => {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)

  const handleJoin = (e) => {
    e.preventDefault()
    if (!email) return
    setJoined(true)
    setEmail('')
    setTimeout(() => setJoined(false), 3000)
  }

  return (
    <footer className="bg-[#1a120b] border-t-4 border-amber-900/30 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-3xl font-bold text-amber-400 mb-4">Foodie-Frenzy</h3>
          <p className="italic text-amber-100/70 mb-6">
            When culinary artistry meets doorstep convenience. Savor handcrafted
            perfection, delivered with care.
          </p>
          <p className="flex items-center gap-2 text-amber-400 font-semibold mb-3">
            <FiMail /> Get Exclusive Offers
          </p>
          <form onSubmit={handleJoin} className="flex rounded-lg overflow-hidden border border-amber-700/40">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email..."
              className="flex-1 bg-[#2D1B0E] text-amber-100 placeholder-amber-400/60 px-4 py-3 focus:outline-none"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-[#2D1B0E] font-bold px-5 flex items-center gap-1 hover:brightness-110 transition-all"
            >
              Join Now <span aria-hidden>&rarr;</span>
            </button>
          </form>
          {joined && <p className="text-emerald-400 text-sm mt-2">Thanks for joining! Check your inbox soon.</p>}
        </div>

        <div>
          <h4 className="italic text-xl text-amber-300 border-l-4 border-amber-500 pl-3 mb-5">Navigation</h4>
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 transition-colors ${
                      isActive ? 'text-amber-400 italic' : 'text-amber-100 hover:text-amber-400'
                    }`
                  }
                >
                  <span aria-hidden>&rsaquo;</span> {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="italic text-xl text-amber-300 border-l-4 border-amber-500 pl-3 mb-5">Social Connect</h4>
          <div className="flex gap-4">
            {socialIcons.map(({ icon: Icon, link, label }) => (
              <a
                key={label}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 rounded-full bg-amber-900/30 flex items-center justify-center text-amber-100 hover:bg-amber-600 hover:text-[#2D1B0E] transition-colors"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-amber-900/30 mt-12 pt-6 text-center text-amber-400/80 text-sm space-y-1">
        <p>&copy; {new Date().getFullYear()} Foodie-Frenzy. All rights reserved.</p>
        <p>Designed by Hexagon Digital Services</p>
      </div>
    </footer>
  )
}

export default Footer
