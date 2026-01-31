
import React from 'react';
import { PARTICIPATIONS } from '../constants';

const Participation: React.FC = () => {
  return (
    <section id="participation" className="py-32 bg-[#280905]/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-16 items-center text-center">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">HackerHouse <span className="text-[#E6501B]">Combat</span></h2>
          <div className="h-1 w-24 bg-[#C3110C]"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {PARTICIPATIONS.map((item, idx) => (
            <div key={idx} className="bg-[#1a0503] border border-[#740A03] p-10 flex flex-col md:flex-row gap-8 items-center group hover:shadow-[0_0_40px_rgba(230,80,27,0.15)] transition-all">
               <div className="w-24 h-24 flex-shrink-0 bg-[#280905] border-2 border-[#E6501B] rounded-sm rotate-45 flex items-center justify-center group-hover:rotate-0 transition-transform">
                  <span className="text-3xl font-black -rotate-45 group-hover:rotate-0 transition-transform">ICP</span>
               </div>
               <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row justify-between items-center mb-4">
                     <h3 className="text-2xl font-black text-white uppercase tracking-tight">{item.title}</h3>
                     <span className="text-[#C3110C] mono text-xs font-bold">{item.date}</span>
                  </div>
                  <p className="text-neutral-400 font-light leading-relaxed">
                     {item.description}
                  </p>
                  <div className="mt-6 flex gap-4 justify-center md:justify-start">
                     <span className="px-3 py-1 bg-[#280905] border border-[#740A03] text-[10px] mono text-[#E6501B] uppercase tracking-widest">Chandigarh University</span>
                     <span className="px-3 py-1 bg-[#280905] border border-[#740A03] text-[10px] mono text-[#E6501B] uppercase tracking-widest">Hackathon 3.0</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Participation;
