import React from 'react'
import { Download } from 'lucide-react'

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-primary-cream/80 backdrop-blur-md px-6 py-4 md:px-12 md:py-6 flex justify-between items-center shadow-sm">
      <div className="text-2xl font-bold text-primary-navy tracking-tight">
        S.<span className="text-accent-teal">Nikam.</span>
      </div>

      <nav className="hidden md:flex items-center space-x-10">
        <a href="#" className="text-primary-navy font-semibold hover:text-primary-gold transition-colors">( Home )</a>
        <a href="#services" className="text-primary-navy/70 font-medium hover:text-primary-gold transition-colors">Services</a>
        <a href="#projects" className="text-primary-navy/70 font-medium hover:text-primary-gold transition-colors">Projects</a>
        <a href="#contact" className="text-primary-navy/70 font-medium hover:text-primary-gold transition-colors">Contact</a>
      </nav>

      <button className="bg-primary-navy text-white px-7 py-3 rounded-full font-bold hover:bg-accent-teal hover:scale-105 transition-all flex items-center gap-2 shadow-lg shadow-primary-navy/20">
        Download CV
        <Download size={18} />
      </button>
    </header>
  )
}

export default Header
