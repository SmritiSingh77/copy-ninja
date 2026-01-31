
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 border-t border-[#740A03]">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <div className="md:w-1/2 text-left">
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-8 tracking-tighter leading-none">
              SUMMON <br />
              <span className="text-[#C3110C]">A NINJA.</span>
            </h2>
            <p className="text-neutral-400 text-lg mb-8 leading-relaxed font-light">
              High-ranking missions require high-ranking engineers. <br />
              Initiate the summoning jutsu below to discuss your project.
            </p>
            <div className="flex gap-6 items-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all cursor-pointer">
               <div className="w-12 h-12 rounded-full border border-[#740A03] flex items-center justify-center sharingan-eye"></div>
               <span className="text-xs font-black uppercase tracking-[0.3em] text-[#E6501B]">Status: Ready for deployment</span>
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <form className="space-y-8 bg-[#1a0503] p-10 border border-[#740A03] shadow-[20px_20px_0_#740A03]" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-black text-[#740A03]">Codename</label>
                  <input type="text" placeholder="HIDDEN VILLAGE" className="w-full bg-[#280905] border-b border-[#740A03] px-0 py-2 text-white placeholder:text-neutral-700 focus:border-[#E6501B] outline-none transition-colors" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] uppercase tracking-[0.4em] font-black text-[#740A03]">Messenger Link</label>
                  <input type="email" placeholder="YOUR@VILLAGE.COM" className="w-full bg-[#280905] border-b border-[#740A03] px-0 py-2 text-white placeholder:text-neutral-700 focus:border-[#E6501B] outline-none transition-colors" />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.4em] font-black text-[#740A03]">Mission Objective</label>
                <textarea rows={4} placeholder="DESCRIBE THE OPERATION..." className="w-full bg-[#280905] border-b border-[#740A03] px-0 py-2 text-white placeholder:text-neutral-700 focus:border-[#E6501B] outline-none transition-colors resize-none"></textarea>
              </div>
              <button className="w-full py-5 bg-[#C3110C] text-white font-black uppercase tracking-[0.5em] hover:bg-[#E6501B] transition-all transform active:scale-95 shadow-lg">
                Cast Summon
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
