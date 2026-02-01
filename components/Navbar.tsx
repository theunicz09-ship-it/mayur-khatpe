
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#A3FF00] rounded-full flex items-center justify-center font-bold text-black text-xl">KD</div>
          <span className="text-2xl font-oswald tracking-tighter font-bold">
            <span className="text-white">KD</span>
            <span className="text-[#A3FF00]">FITNESS</span>
          </span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-widest">
          <a href="#" className="hover:text-[#A3FF00] transition-colors">Home</a>
          <a href="#services" className="hover:text-[#A3FF00] transition-colors">Programs</a>
          <a href="#pricing" className="hover:text-[#A3FF00] transition-colors">Pricing</a>
          <a href="#contact" className="hover:text-[#A3FF00] transition-colors">Contact</a>
          <a href="#pricing" className="bg-[#A3FF00] text-black px-6 py-2 rounded-full hover:bg-white transition-all transform hover:scale-105">
            Join Now
          </a>
        </div>

        <button className="md:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
