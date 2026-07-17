import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useCart } from '../../context/CartContext'

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, subtotal, clearCart } = useCart()
  const [placed, setPlaced] = useState(false)

  const deliveryFee = cartItems.length > 0 ? 40 : 0
  const total = subtotal + deliveryFee

  const handleCheckout = () => {
    setPlaced(true)
    clearCart()
    setTimeout(() => setPlaced(false), 5000)
  }

  return (
    <>
      <Navbar />

      <section className="bg-[#1a120b] min-h-screen py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-vibes text-amber-300 text-center mb-14">
            Your Cart
          </h1>

          {placed ? (
            <div className="bg-emerald-900/20 border border-emerald-600/40 rounded-2xl p-10 text-center">
              <h2 className="text-2xl font-bold text-emerald-300">Order Placed! 🎉</h2>
              <p className="text-emerald-100/70 mt-2">
                Your delicious food is on its way. Estimated delivery: 60 minutes.
              </p>
              <Link
                to="/menu"
                className="inline-block mt-6 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-3 rounded-full font-semibold hover:brightness-110 transition-all"
              >
                Order More
              </Link>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-20">
              <FiShoppingBag className="mx-auto text-6xl text-amber-700/50 mb-6" />
              <p className="text-amber-100/70 text-lg">Your cart is empty. Time to treat yourself!</p>
              <Link
                to="/menu"
                className="inline-block mt-6 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-3 rounded-full font-semibold hover:brightness-110 transition-all"
              >
                Browse Menu
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-10">
              <div className="md:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#2D1B0E] border border-amber-900/30 rounded-2xl p-4 flex items-center gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-amber-100">{item.name}</h3>
                      <p className="text-amber-300 font-bold mt-1">₹{item.price}</p>
                    </div>
                    <div className="flex items-center gap-3 bg-amber-900/20 rounded-full px-3 py-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="text-amber-300 hover:text-amber-100"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus />
                      </button>
                      <span className="text-amber-100 w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="text-amber-300 hover:text-amber-100"
                        aria-label="Increase quantity"
                      >
                        <FiPlus />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-amber-500 hover:text-red-400 transition-colors p-2"
                      aria-label="Remove item"
                    >
                      <FiTrash2 />
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-[#2D1B0E] border border-amber-900/30 rounded-2xl p-6 h-fit">
                <h3 className="text-xl font-bold text-amber-100 mb-6">Order Summary</h3>
                <div className="space-y-3 text-amber-100/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-amber-900/30 pt-3 flex justify-between text-amber-200 font-bold text-lg">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </div>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full mt-6 bg-gradient-to-r from-orange-600 to-amber-500 text-white font-bold py-3 rounded-xl hover:brightness-110 transition-all active:scale-95"
                >
                  Checkout
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Cart
