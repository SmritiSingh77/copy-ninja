
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Participation from './components/Participation';
import Contact from './components/Contact';
import SenseiChat from './components/SenseiChat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen selection:bg-[#C3110C]/30 selection:text-[#E6501B]">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Experience />
        <Participation />
        <Contact />
      </main>
      
      <footer className="py-20 border-t border-[#740A03] bg-[#1a0503]">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-3">
            <span className="mono font-black tracking-[0.3em] text-2xl text-white">SMRITI.DEV</span>
            <div className="flex flex-col text-[10px] text-[#740A03] font-bold uppercase tracking-[0.4em] leading-relaxed">
               <span>Master of Computer Science</span>
               <span>Raipur, Chhattisgarh, India</span>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-neutral-500">
            <a href="https://github.com/thecreativecoder07" target="_blank" className="hover:text-[#E6501B] transition-all">GitHub</a>
            <a href="https://www.linkedin.com/in/smriti-singh0710/" target="_blank" className="hover:text-[#E6501B] transition-all">LinkedIn</a>
            <a href="mailto:hello.itzsmriti@gmail.com" className="hover:text-[#E6501B] transition-all">Summon</a>
          </div>

          <div className="text-[10px] text-[#C3110C] uppercase tracking-[0.6em] font-black border-l-2 border-[#E6501B] pl-6 py-2">
            PRECISION • STEALTH • SCALE
          </div>
        </div>
        <div className="mt-12 text-center text-[9px] uppercase tracking-[0.8em] text-neutral-800">
          © 2025 THE COPY NINJA PORTFOLIO • SMRITI SINGH
        </div>
      </footer>

      <SenseiChat />
    </div>
  );
};

export default App;
