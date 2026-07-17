import React, { useState } from 'react'
import { FiUser, FiLock, FiEye, FiEyeOff, FiX, FiUserPlus } from 'react-icons/fi'
import { useAuth } from '../../context/AuthContext'

const LoginModal = ({ onClose, onSuccess }) => {
  const { login } = useAuth()
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ email: '', password: '', remember: false })
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.email || !form.password) {
      setError('Please fill in both email and password.')
      return
    }
    login(form.email)
    onSuccess?.()
  }

  return (
    <div
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-br from-[#2D1B0E] to-[#4a372a] rounded-2xl p-8 w-full max-w-md relative border-4 border-amber-700/30 shadow-2xl shadow-black/50"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-amber-500 hover:text-amber-300 transition-colors"
          aria-label="Close"
        >
          <FiX size={24} />
        </button>

        <h2 className="text-3xl font-monsieur bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent mb-6 text-center">
          Foodie-Frenzy
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <FiUser className="absolute top-1/2 -translate-y-1/2 left-3 text-amber-400" />
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full rounded-lg bg-[#2D1B0E] border border-amber-700/40 text-amber-100 placeholder-amber-400 pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div className="relative">
            <FiLock className="absolute top-1/2 -translate-y-1/2 left-3 text-amber-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full rounded-lg bg-[#2D1B0E] border border-amber-700/40 text-amber-100 placeholder-amber-400 pl-10 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="absolute top-1/2 -translate-y-1/2 right-3 text-amber-400 hover:text-amber-200"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <label className="flex items-center gap-2 text-amber-100 text-sm cursor-pointer">
            <input
              type="checkbox"
              name="remember"
              checked={form.remember}
              onChange={handleChange}
              className="accent-amber-600"
            />
            Remember me
          </label>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-[#2D1B0E] font-bold py-3 rounded-lg transition-all hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 flex items-center justify-center gap-2"
          >
            Sign In <span aria-hidden>&rarr;</span>
          </button>

          <button
            type="button"
            onClick={() => {
              login(form.email || 'guest@foodiefrenzy.com')
              onSuccess?.()
            }}
            className="w-full flex items-center justify-center gap-2 text-amber-400 hover:text-amber-200 text-sm transition-colors"
          >
            <FiUserPlus /> Create New Account
          </button>
        </form>
      </div>
    </div>
  )
}

export default LoginModal
