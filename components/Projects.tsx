
import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-32">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-20 items-end text-right">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">Mission <span className="text-[#C3110C]">Archive</span></h2>
          <div className="h-1 w-24 bg-[#E6501B]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {PROJECTS.map((project) => (
            <div key={project.id} className="group relative bg-[#280905] border border-[#740A03] rounded-sm overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_rgba(116,10,3,0.3)]">
              {/* Rank Seal */}
              <div className="absolute top-4 right-4 z-20">
                 <div className={`w-12 h-12 flex items-center justify-center border-2 rotate-45 ${
                    project.missionRank === 'S' ? 'border-[#E6501B] text-[#E6501B]' :
                    project.missionRank === 'A' ? 'border-[#C3110C] text-[#C3110C]' :
                    'border-[#740A03] text-[#740A03]'
                 }`}>
                    <span className="-rotate-45 font-black text-lg">{project.missionRank}</span>
                 </div>
              </div>

              <div className="aspect-video relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#280905] to-transparent z-10 opacity-60 group-hover:opacity-20 transition-opacity"></div>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter grayscale group-hover:grayscale-0"
                />
              </div>
              
              <div className="p-8">
                <h3 className="text-2xl font-black text-white mb-4 tracking-tight uppercase group-hover:text-[#E6501B] transition-colors">{project.title}</h3>
                
                <p className="text-neutral-400 text-sm mb-8 leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="text-[9px] mono text-[#E6501B] border border-[#740A03] px-2 py-1 uppercase tracking-widest bg-black/40">
                      {t}
                    </span>
                  ))}
                </div>

                <a 
                  href={project.link} 
                  className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-[#C3110C] hover:text-[#E6501B] transition-all"
                >
                  Unseal Details
                  <svg className="w-5 h-5 translate-x-0 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
