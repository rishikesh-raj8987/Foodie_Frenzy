import React, { useState } from 'react'
import { GiChefToque, GiForkKnifeSpoon } from 'react-icons/gi'
import { NavLink, useNavigate } from 'react-router-dom'
import { FiHome, FiBook, FiStar, FiPhone, FiShoppingCart, FiLogOut, FiKey, FiMenu, FiX } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import LoginModal from '../LoginModal/LoginModal'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const { isLoggedIn, user, logout } = useAuth()
  const { totalItems } = useCart()
  const navigate = useNavigate()

  const navLinks = [
    { name: 'Home', to: '/', icon: <FiHome /> },
    { name: 'Menu', to: '/menu', icon: <FiBook /> },
    { name: 'About', to: '/about', icon: <FiStar /> },
    { name: 'Contact', to: '/contact', icon: <FiPhone /> },
  ]

  const handleCartClick = () => {
    setIsOpen(false)
    if (isLoggedIn) {
      navigate('/cart')
    } else {
      setShowLoginModal(true)
    }
  }

  const linkClass = ({ isActive }) =>
    `group px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-3 text-sm md:text-[15px] lg:text-base relative
    transition-all duration-300 flex items-center gap-2 hover:bg-amber-900/20 rounded-3xl border-2 ${
      isActive
        ? 'border-amber-600/50 bg-amber-900/20 shadow-[0_0_15px] shadow-amber-500/20'
        : 'border-amber-900/30 hover:border-amber-600/50'
    } shadow-md shadow-amber-900/20`

  return (
    <nav className="bg-[#2D1B0E] border-b-8 border-amber-900/30 shadow-amber-900/30 sticky top-0 z-50 shadow-[0_25px_50px_-12px] group/nav overflow-x-hidden">
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4 pointer-events-none">
        <div className="h-[6px] bg-gradient-to-r from-transparent via-amber-600/50 to-transparent shadow-[0_0_20px] shadow-amber-500/30" />
        <div className="flex justify-between px-6">
          <GiForkKnifeSpoon className="text-amber-500/40 -mt-4 -ml-2 rotate-45" size={32} />
          <GiForkKnifeSpoon className="text-amber-500/40 -mt-4 -mr-2 -rotate-45" size={32} />
        </div>
      </div>

      {/* MAIN NAVIGATION CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="flex justify-between items-center h-16 md:h-20 lg:h-24">
          {/* LOGO SECTION */}
          <div className="flex-shrink-0 flex items-center space-x-2 group relative md:-translate-x-4 lg:-translate-x-6 ml-0 md:ml-2">
            <div className="absolute -inset-4 bg-amber-500/10 rounded-full blur-xl opacity-0 group-hover/nav:opacity-100 transition-opacity duration-300" />
            <GiChefToque className="text-3xl md:text-4xl lg:text-5xl text-amber-500 transition-all group-hover:rotate-12 group-hover:text-amber-400 hover:drop-shadow-[0_0_15px] hover:drop-shadow-amber-500/50" />
            <div className="flex flex-col relative ml-2 max-w-[140px] md:max-w-[160px] lg:max-w-none">
              <NavLink
                to="/"
                className="text-2xl md:text-xl lg:text-4xl bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent font-monsieur tracking-wider drop-shadow-[0_2px_2px] drop-shadow-black -translate-x-2 truncate md:whitespace-nowrap"
              >
                Foodie-Frenzy
              </NavLink>
              <div className="h-[3px] bg-gradient-to-r from-amber-600/30 via-amber-400/50 to-amber-600/30 mt-1 ml-1 shadow-[0_2px_5px] shadow-amber-500/20" />
            </div>
          </div>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center space-x-2 lg:space-x-4 flex-1 justify-end">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.to} className={linkClass}>
                <span className="text-amber-500">{link.icon}</span>
                <span className="text-amber-100">{link.name}</span>
              </NavLink>
            ))}

            <div className="flex items-center space-x-3 ml-2 lg:ml-4">
              <button
                onClick={handleCartClick}
                className="relative p-2 text-amber-100 hover:text-amber-300 transition-colors"
                aria-label="Cart"
              >
                <FiShoppingCart className="text-xl" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-amber-600 text-[#2D1B0E] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              {isLoggedIn ? (
                <button
                  onClick={logout}
                  className="flex items-center gap-2 bg-amber-900/30 border-2 border-amber-700/40 text-amber-100 px-4 py-2 rounded-full font-semibold hover:bg-amber-900/50 transition-colors"
                >
                  <FiLogOut /> Logout
                </button>
              ) : (
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-[#2D1B0E] px-4 py-2 rounded-full font-bold shadow-md shadow-amber-900/30 hover:brightness-110 transition-all"
                >
                  <FiKey /> Login
                </button>
              )}
            </div>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="lg:hidden flex items-center gap-3">
            <button onClick={handleCartClick} className="relative p-2 text-amber-100" aria-label="Cart">
              <FiShoppingCart className="text-xl" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-600 text-[#2D1B0E] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsOpen((prev) => !prev)}
              className="text-amber-500 hover:text-amber-300 p-2 rounded-xl border-2 border-amber-900/30 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <FiX size={22} /> : <FiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {isOpen && (
        <div className="lg:hidden bg-[#2D1B0E] border-t-4 border-amber-900/40">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                    isActive ? 'bg-amber-600/30 text-amber-400' : 'text-amber-100 hover:bg-amber-600/20'
                  }`
                }
              >
                <span className="text-amber-500">{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}
            <div className="pt-4 border-t border-amber-900/40">
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    logout()
                    setIsOpen(false)
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 text-amber-100 hover:bg-amber-600/20 rounded-xl"
                >
                  <FiLogOut /> Logout ({user?.name})
                </button>
              ) : (
                <button
                  onClick={() => {
                    setShowLoginModal(true)
                    setIsOpen(false)
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-[#2D1B0E] px-4 py-3 rounded-xl font-bold"
                >
                  <FiKey /> Login
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {showLoginModal && (
        <LoginModal
          onClose={() => setShowLoginModal(false)}
          onSuccess={() => {
            setShowLoginModal(false)
            navigate('/cart')
          }}
        />
      )}
    </nav>
  )
}

export default Navbar
