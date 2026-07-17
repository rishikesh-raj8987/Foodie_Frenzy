import React from 'react'
import Navbar from '../../../components/Navbar/Navbar'
import Footer from '../../../components/Footer/Footer'
import { features, stats, teamMembers } from '../../../assets/dummydata'
import { FaXTwitter, FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa6'

const AboutPage = () => {
  return (
    <>
      <Navbar />

      <section className="bg-[#1a120b] py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-amber-400">
            Culinary Express
          </h1>
          <p className="mt-4 text-amber-100/70 text-lg">
            Crafting unforgettable dining experiences delivered to your doorstep.
          </p>
        </div>

        <div className="max-w-6xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ id, title, text, icon: Icon, img }) => (
            <div
              key={id}
              className="bg-[#2D1B0E] rounded-2xl overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-colors"
            >
              <div className="h-48 overflow-hidden">
                <img src={img} alt={title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 text-left">
                <div className="w-12 h-12 rounded-full bg-amber-600/20 flex items-center justify-center text-amber-400 text-xl mb-4">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold text-amber-100">{title}</h3>
                <p className="text-amber-100/60 mt-2">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#1a120b] pb-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ number, label, icon: Icon, gradient }) => (
            <div
              key={label}
              className="bg-[#2D1B0E] rounded-2xl p-8 text-center border border-amber-900/30"
            >
              <div className={`w-14 h-14 mx-auto rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white text-2xl mb-4`}>
                <Icon />
              </div>
              <p className="text-3xl font-bold text-amber-200">{number}</p>
              <p className="text-amber-100/60 tracking-widest uppercase text-xs mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section className="bg-[#1a120b] pb-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-amber-100">
            Meet Our <span className="text-amber-400">Culinary Artists</span>
          </h2>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="bg-[#2D1B0E] rounded-2xl overflow-hidden border border-amber-900/30 hover:border-amber-600/50 transition-colors text-left"
              >
                <div className="h-72 overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-amber-100">{member.name}</h3>
                  <p className="text-amber-400 text-sm">{member.role}</p>
                  <p className="text-amber-100/60 text-sm mt-2">{member.bio}</p>
                  <div className="flex gap-4 mt-5 text-amber-300">
                    <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-amber-500">
                      <FaXTwitter />
                    </a>
                    <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-amber-500">
                      <FaInstagram />
                    </a>
                    <a href={member.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-amber-500">
                      <FaFacebook />
                    </a>
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-amber-500">
                      <FaLinkedin />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default AboutPage
