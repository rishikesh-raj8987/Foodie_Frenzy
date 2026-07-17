import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiDownload, FiPlay, FiInfo } from 'react-icons/fi'
import { FaStar, FaHeart } from 'react-icons/fa'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import { useCart } from '../../context/CartContext'
import {
  bannerAssets,
  aboutfeature,
  cardData,
  additionalData,
} from '../../assets/dummydata'
import chefImage from '../../assets/AboutImage.png'

const Home = () => {
  const { addToCart } = useCart()
  const [added, setAdded] = useState(null)

  const menuPreview = [...cardData, ...additionalData]

  const handleAdd = (item) => {
    addToCart({
      id: item.id,
      name: item.title,
      price: item.price,
      image: item.image,
    })
    setAdded(item.id)
    setTimeout(() => setAdded(null), 1200)
  }

  return (
    <>
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative bg-gradient-to-br from-[#3a2211] via-[#5c3417] to-[#c2691d] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight">
              We're Here <br />
              <span className="text-amber-300">For Food &amp;</span> <br />
              Delivery
            </h1>
            <p className="mt-6 text-amber-50/90 text-lg max-w-md">
              Best cooks and best delivery guys all at your service. Hot tasty
              food will reach you in 60 minutes.
            </p>

            <div className="mt-8 flex items-center bg-black/20 border border-amber-200/30 rounded-xl overflow-hidden max-w-md">
              <FiSearch className="ml-4 text-amber-100/70" />
              <input
                type="text"
                placeholder="Discover your next favorite meal..."
                className="flex-1 bg-transparent px-3 py-3 text-white placeholder-amber-100/60 focus:outline-none"
              />
              <button className="bg-amber-400 text-[#3a2211] font-bold px-6 py-3 hover:bg-amber-300 transition-colors">
                Search
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              <button className="flex items-center gap-2 border-2 border-amber-100/40 text-amber-50 px-5 py-3 rounded-xl font-semibold hover:bg-white/10 transition-colors">
                <FiDownload /> Download App
              </button>
              <Link
                to="/menu"
                className="flex items-center gap-2 bg-amber-400 text-[#3a2211] px-5 py-3 rounded-xl font-semibold hover:bg-amber-300 transition-colors"
              >
                <FiPlay /> Explore Menu
              </Link>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="relative w-[280px] h-[280px] md:w-[380px] md:h-[380px] rounded-full border-2 border-amber-200/30">
              <img
                src={bannerAssets.bannerImage}
                alt="Foodie Frenzy customer enjoying a meal"
                className="w-full h-full object-cover rounded-full shadow-2xl shadow-black/40"
              />
              {bannerAssets.orbitImages.map((img, i) => {
                const positions = [
                  '-top-6 -left-10',
                  '-top-4 -right-12',
                  'bottom-2 -left-14',
                  '-bottom-6 right-0',
                ]
                return (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className={`hidden sm:block absolute ${positions[i]} w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-amber-200/40 shadow-lg`}
                  />
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===== EPICUREAN ELEGANCE SECTION ===== */}
      <section className="bg-[#1a120b] py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img
              src={chefImage}
              alt="Chef presenting a signature roasted dish"
              className="max-w-xs md:max-w-sm"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-vibes text-amber-400">Epicurean Elegance</h2>
            <p className="text-2xl text-amber-50/90 mt-2">Where Flavors Dance &amp; Memories Bloom</p>

            <blockquote className="mt-6 bg-amber-800/30 border-l-4 border-amber-500 rounded-r-xl p-5 italic text-amber-100/90">
              "In our kitchen, passion meets precision. We craft not just meals,
              but culinary journeys that linger on the palate and in the heart."
            </blockquote>

            <div className="mt-10 grid grid-cols-2 gap-8">
              {aboutfeature.map(({ icon: Icon, title, text, color }) => (
                <div key={title} className="flex flex-col items-center text-center gap-3">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white text-2xl shadow-lg`}>
                    <Icon />
                  </div>
                  <p className="font-vibes text-xl text-amber-100">{title}</p>
                  <p className="text-amber-100/60 text-sm">{text}</p>
                </div>
              ))}
            </div>

            <button className="mt-10 flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-amber-900/30 hover:brightness-110 transition-all">
              <FiInfo /> Unveil Our Legacy
            </button>
          </div>
        </div>
      </section>

      {/* ===== MENU PREVIEW SECTION ===== */}
      <section className="bg-[#1a120b] py-20 px-6 border-t border-amber-900/20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-vibes text-amber-300">Our Exquisite Menu</h2>
          <p className="text-amber-100/70 tracking-widest uppercase mt-2 text-sm md:text-base">
            A Symphony of Flavours
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {menuPreview.map((item) => (
              <div
                key={item.id}
                className="bg-[#2D1B0E] rounded-2xl overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-colors group"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-amber-100">{item.title}</h3>
                    <span className="flex items-center gap-1 text-amber-400 text-sm">
                      <FaStar /> {item.rating}
                    </span>
                  </div>
                  <p className="text-amber-100/60 text-sm mt-1 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-amber-300 font-bold text-lg">{item.price}</span>
                    <span className="flex items-center gap-1 text-rose-400 text-sm">
                      <FaHeart /> {item.hearts}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAdd(item)}
                    className="mt-4 w-full bg-gradient-to-r from-red-600 to-amber-600 text-white py-2 rounded-xl font-bold border-2 border-amber-400/30 hover:shadow-lg hover:shadow-amber-500/30 active:scale-95 transition-all"
                  >
                    {added === item.id ? 'Added ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/menu"
            className="inline-block mt-14 border-2 border-amber-600/50 text-amber-200 px-8 py-3 rounded-full font-semibold tracking-wide hover:bg-amber-600/20 transition-colors"
          >
            Explore Full Menu
          </Link>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Home
