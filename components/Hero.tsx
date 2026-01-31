
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20 overflow-hidden relative">
      <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-[#E6501B]/10 rounded-full blur-[150px] animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-[#C3110C]/10 rounded-full blur-[150px] animate-pulse"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none w-full max-w-5xl">
         <img 
            src="https://images.unsplash.com/photo-1578632292335-df3abbb0d586?q=80&w=1974&auto=format&fit=crop" 
            alt="Ninja Aesthetic" 
            className="w-full object-cover grayscale invert contrast-125"
         />
      </div>

      <div className="container mx-auto px-6 text-center z-10">
        <div className="inline-block px-4 py-1.5 mb-8 rounded-full border border-[#740A03] bg-[#280905]/80 backdrop-blur-sm">
          <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#E6501B]">SMRITI SINGH | FRONTEND NINJA</span>
        </div>
        
        <h1 className="text-6xl md:text-9xl font-black mb-8 tracking-tighter leading-none">
          THE COPY NINJA <br />
          <span className="red-gradient-text">OF REACT.</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-neutral-300 text-lg md:text-xl mb-12 leading-relaxed font-light">
          A Frontend Architect specializing in <span className="text-[#E6501B] font-bold">React.js, Next.js, and TypeScript</span>. 
          Mastering the art of pixel-perfect execution from Figma to reality, 
          optimized for stealth, speed, and cross-browser combat.
        </p>

        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a href="#projects" className="group relative px-10 py-5 bg-[#C3110C] hover:bg-[#E6501B] text-white rounded-sm font-black uppercase tracking-widest transition-all overflow-hidden shadow-[0_0_20px_rgba(195,17,12,0.4)]">
            <span className="relative z-10">Mission Archive</span>
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform"></div>
          </a>
          <a href="#contact" className="px-10 py-5 border-2 border-[#740A03] hover:border-[#E6501B] rounded-sm font-black uppercase tracking-widest transition-all hover:bg-[#740A03]/20">
            Initiate Summon
          </a>
        </div>

        <div className="mt-16 flex gap-8 justify-center grayscale opacity-60 hover:opacity-100 transition-opacity">
           <a href="https://github.com/thecreativecoder07" target="_blank" className="hover:text-[#E6501B]">GitHub</a>
           <a href="https://www.linkedin.com/in/smriti-singh0710/" target="_blank" className="hover:text-[#E6501B]">LinkedIn</a>
           <a href="mailto:hello.itzsmriti@gmail.com" className="hover:text-[#E6501B]">Email</a>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#740A03] font-bold">Scout Skills</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#C3110C] to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
