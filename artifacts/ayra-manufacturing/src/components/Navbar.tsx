import { useState, useEffect } from "react";
import logoPath from "@assets/image_1778689544175.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-dark-950/80 nav-blur border-b border-white/5 py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="#" className="flex items-center space-x-3 group">
              <img src={logoPath} alt="Ayra logo" className="w-10 h-10 object-contain transform group-hover:rotate-6 transition-transform duration-300" />
              <div>
                <span className="font-display font-bold text-xl text-white tracking-wide">AYRA</span>
                <span className="block text-[10px] text-brand-500 tracking-[0.3em] uppercase -mt-1">Manufacturing</span>
              </div>
            </a>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#services" className="text-sm text-gray-400 hover:text-brand-400 transition-colors duration-300 tracking-wide">Services</a>
              <a href="#capabilities" className="text-sm text-gray-400 hover:text-brand-400 transition-colors duration-300 tracking-wide">Capabilities</a>
              <a href="#process" className="text-sm text-gray-400 hover:text-brand-400 transition-colors duration-300 tracking-wide">Process</a>
              <a href="#industries" className="text-sm text-gray-400 hover:text-brand-400 transition-colors duration-300 tracking-wide">Industries</a>
              <a href="#global" className="text-sm text-gray-400 hover:text-brand-400 transition-colors duration-300 tracking-wide">Global Export</a>
              <a href="#contact" className="btn-shine bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 px-6 py-2.5 rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-brand-500/25 transition-all duration-300">Get Quote</a>
            </div>

            {/* Mobile Menu Button */}
            <button className="lg:hidden text-white p-2" onClick={toggleMenu} aria-label="Toggle Menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu fixed top-0 right-0 w-80 h-full bg-dark-950/95 nav-blur border-l border-brand-500/10 lg:hidden z-[60] ${mobileMenuOpen ? "open" : ""}`}>
        <div className="p-6">
          <button onClick={toggleMenu} className="absolute top-6 right-6 text-gray-400 hover:text-white" aria-label="Close Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
          <div className="mt-12 space-y-6">
            <a href="#services" onClick={toggleMenu} className="block text-lg text-gray-300 hover:text-brand-400 transition-colors">Services</a>
            <a href="#capabilities" onClick={toggleMenu} className="block text-lg text-gray-300 hover:text-brand-400 transition-colors">Capabilities</a>
            <a href="#process" onClick={toggleMenu} className="block text-lg text-gray-300 hover:text-brand-400 transition-colors">Process</a>
            <a href="#industries" onClick={toggleMenu} className="block text-lg text-gray-300 hover:text-brand-400 transition-colors">Industries</a>
            <a href="#global" onClick={toggleMenu} className="block text-lg text-gray-300 hover:text-brand-400 transition-colors">Global Export</a>
            <a href="#contact" onClick={toggleMenu} className="block mt-8 bg-gradient-to-r from-brand-500 to-brand-600 text-dark-950 px-6 py-3 rounded-lg font-semibold text-center">Get Quote</a>
          </div>
        </div>
      </div>
      
      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[55] lg:hidden"
          onClick={toggleMenu}
        />
      )}
    </>
  );
}
