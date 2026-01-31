
import React from 'react';
import { EXPERIENCES } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-32 bg-[#1a0503]/80 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="grid grid-cols-12 h-full w-full">
           {Array.from({length: 12}).map((_, i) => (
             <div key={i} className="border-r border-[#740A03]"></div>
           ))}
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col mb-20">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">Chronicles of <span className="text-[#C3110C]">Service</span></h2>
          <div className="h-1 w-24 bg-[#E6501B]"></div>
        </div>

        <div className="max-w-5xl mx-auto space-y-20">
          {EXPERIENCES.map((exp, idx) => (
            <div key={exp.id} className={`flex flex-col md:flex-row gap-8 items-start group`}>
              <div className="md:w-1/4 pt-2">
                 <span className="text-[#E6501B] mono text-sm font-black tracking-widest">{exp.period}</span>
              </div>
              
              <div className="flex-1 relative pl-12 border-l-2 border-[#740A03] group-hover:border-[#E6501B] transition-colors pb-8">
                <div className="absolute top-0 -left-[9px] w-4 h-4 bg-[#280905] border-2 border-[#740A03] group-hover:border-[#E6501B] rotate-45 transition-all"></div>
                
                <div className="mb-4">
                  <h3 className="text-3xl font-black text-white uppercase tracking-tight mb-1">{exp.role}</h3>
                  <p className="text-[#C3110C] font-bold text-sm tracking-widest uppercase">{exp.company}</p>
                </div>
                
                <ul className="space-y-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex gap-4 text-neutral-400 text-sm leading-relaxed max-w-2xl">
                      <span className="text-[#740A03] font-bold">»</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
