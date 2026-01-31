
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-[#280905]/95 backdrop-blur-xl py-3 border-b border-[#740A03]' : 'bg-transparent py-8'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-full border border-[#740A03] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 sharingan-eye animate-eye-spin"></div>
            <div className="w-2 h-2 bg-black rounded-full z-10 shadow-[0_0_5px_#C3110C]"></div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tighter mono text-white">HATAKE</span>
            <span className="text-[8px] uppercase tracking-[0.5em] text-[#E6501B]">The Copy Ninja</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-400">
          <a href="#about" className="hover:text-[#E6501B] transition-colors relative group">
            Tactics
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C3110C] group-hover:w-full transition-all"></span>
          </a>
          <a href="#projects" className="hover:text-[#E6501B] transition-colors relative group">
            Missions
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C3110C] group-hover:w-full transition-all"></span>
          </a>
          <a href="#experience" className="hover:text-[#E6501B] transition-colors relative group">
            Log
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C3110C] group-hover:w-full transition-all"></span>
          </a>
          <a href="#contact" className="hover:text-[#E6501B] transition-colors relative group">
            Summon
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C3110C] group-hover:w-full transition-all"></span>
          </a>
        </div>

        <button className="md:hidden text-[#E6501B]">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
