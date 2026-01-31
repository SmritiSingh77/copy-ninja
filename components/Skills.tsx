
import React from 'react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const categories = ['Nature Transformation', 'Hidden Jutsu', 'Tactical'];

  return (
    <section id="about" className="py-32 bg-[#1a0503]/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col mb-20">
          <h2 className="text-4xl font-black tracking-tighter uppercase mb-4">Shinobi <span className="text-[#C3110C]">Arsenal</span></h2>
          <div className="h-1 w-24 bg-[#E6501B]"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-16">
          {categories.map((category) => (
            <div key={category} className="space-y-10 group">
              <h3 className="text-[#E6501B] mono text-xs font-black uppercase tracking-[0.3em] border-l-2 border-[#740A03] pl-4">{category}</h3>
              <div className="space-y-8">
                {SKILLS.filter(s => s.category === category).map((skill) => (
                  <div key={skill.name} className="space-y-3">
                    <div className="flex justify-between items-end text-xs uppercase tracking-widest">
                      <span className="text-neutral-200 font-bold">{skill.name}</span>
                      <span className="text-[#740A03] mono">{skill.level}%</span>
                    </div>
                    <div className="h-1 w-full bg-[#280905] overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#740A03] to-[#E6501B] transition-all duration-1000 ease-out group-hover:brightness-125"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
