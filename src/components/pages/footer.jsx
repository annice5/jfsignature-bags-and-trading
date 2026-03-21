import React from 'react'

const quickLinks = ["Home", "Shop All", "About", "Contact"]

const contactInfo = [
  "janetanaman64@gmail.com",
  "+233 249487864",
  "Tema, Community 2",
]

const Footer = () => {
  return (
    <footer style={{ backgroundColor: "#7d8a4f" }} className="w-full px-8 py-12">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-16">

        <div className="flex items-start">
          <div className="bg-white p-2 rounded-sm w-24 h-24 flex items-center justify-center">
            <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
          </div>
        </div>

        <div>
          <h3 className="text-white text-base mb-5" style={{ fontFamily: "Georgia, serif" }}>
            Quick Links
          </h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => {
              return (
                <li key={link}>
                  <a href="#" className="text-white text-sm hover:opacity-70" style={{ fontFamily: "Georgia, serif" }}>
                    {link}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <h3 className="text-white text-base mb-5" style={{ fontFamily: "Georgia, serif" }}>
            Contact Us
          </h3>
          <ul className="space-y-2">
            {contactInfo.map((item) => {
              return (
                <li key={item} className="text-white text-sm" style={{ fontFamily: "Georgia, serif" }}>
                  {item}
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <h3 className="text-white text-base mb-5" style={{ fontFamily: "Georgia, serif" }}>
            Follow Us
          </h3>
          <div className="flex gap-4">

            <a href="#" className="text-white hover:opacity-70">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>

            <a href="#" className="text-white hover:opacity-70">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>

            <a href="#" className="text-white hover:opacity-70">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>

            <a href="#" className="text-white hover:opacity-70">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.75a4.85 4.85 0 01-1.01-.06z" />
              </svg>
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-white/20 pt-6">
        <p className="text-center text-white text-sm" style={{ fontFamily: "Georgia, serif" }}>
          © 2025 JF Signature Bags and Trading. All rights reserved
        </p>
      </div>

    </footer>
  )
}

export default Footer