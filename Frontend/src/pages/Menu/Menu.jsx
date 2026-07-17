import React, { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useCart } from '../../context/CartContext'
import { dummyMenuData } from '../../assets/OmDD'

const categories = Object.keys(dummyMenuData)

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [added, setAdded] = useState(null)
  const { addToCart } = useCart()

  const items = dummyMenuData[activeCategory] || []

  const handleAdd = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
    })
    setAdded(item.id)
    setTimeout(() => setAdded(null), 1200)
  }

  return (
    <>
      <Navbar />

      <section className="bg-[#1a120b] min-h-screen py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-vibes text-amber-300">Our Exquisite Menu</h1>
          <p className="text-amber-100/70 tracking-widest uppercase mt-2 text-sm md:text-base">
            A Symphony of Flavours
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-serif tracking-wide border-2 transition-all ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-orange-600 to-amber-500 border-amber-400 text-white shadow-lg shadow-amber-900/40'
                    : 'border-amber-900/40 text-amber-200 hover:border-amber-500/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-[#2D1B0E] rounded-2xl overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-colors group text-left"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-amber-100">{item.name}</h3>
                    <span className="flex items-center gap-1 text-amber-400 text-sm">
                      <FaStar /> {item.rating}
                    </span>
                  </div>
                  <p className="text-amber-100/60 text-sm mt-1 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-amber-300 font-bold text-lg">₹{item.price}</span>
                    <button
                      onClick={() => handleAdd(item)}
                      className="bg-gradient-to-r from-red-600 to-amber-600 text-white px-4 py-2 rounded-xl font-bold border-2 border-amber-400/30 hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 transition-all text-sm"
                    >
                      {added === item.id ? 'Added ✓' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {items.length === 0 && (
            <p className="text-amber-100/60 mt-20 text-lg">No dishes found in this category yet.</p>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Menu
