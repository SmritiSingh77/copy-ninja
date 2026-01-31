
import React, { useState, useRef, useEffect } from 'react';
import { getSenseiResponse } from '../services/gemini';
import { ChatMessage } from '../types';

const SenseiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Hmm? A visitor? State your mission, or just ask about my tactics. I have a few minutes before my next assignment.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    const aiResponse = await getSenseiResponse(messages, userMessage);
    
    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'model', text: aiResponse }]);
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="bg-[#280905] border-2 border-[#740A03] w-80 md:w-[400px] h-[550px] rounded-sm shadow-[20px_20px_0_#1a0503] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
          <div className="bg-[#1a0503] p-5 border-b border-[#740A03] flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full sharingan-eye animate-eye-spin border border-[#C3110C]"></div>
              <div>
                <span className="block font-black text-xs tracking-[0.3em] uppercase text-white">Sensei Guide</span>
                <span className="block text-[8px] text-[#E6501B] font-bold uppercase">Online & Watching</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-[#740A03] hover:text-[#E6501B] transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-gradient-to-b from-[#1a0503] to-[#280905]">
            {messages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] px-5 py-3 rounded-sm text-sm leading-relaxed ${
                  m.role === 'user' 
                  ? 'bg-[#C3110C] text-white border-r-4 border-[#E6501B]' 
                  : 'bg-[#1a0503] text-neutral-300 border-l-4 border-[#740A03]'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-[#1a0503] px-5 py-3 rounded-sm border-l-4 border-[#740A03] flex gap-2">
                  <div className="w-2 h-2 bg-[#E6501B] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#E6501B] rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-2 h-2 bg-[#E6501B] rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 border-t border-[#740A03] bg-[#1a0503]">
            <div className="flex gap-4">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Message your Sensei..." 
                className="flex-1 bg-[#280905] border border-[#740A03] rounded-sm px-4 py-3 text-sm focus:border-[#E6501B] outline-none transition-all placeholder:text-neutral-700 text-white"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-12 h-12 flex items-center justify-center bg-[#C3110C] text-white rounded-sm hover:bg-[#E6501B] disabled:opacity-20 transition-all shadow-md group"
              >
                <svg className="w-6 h-6 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-20 h-20 bg-[#C3110C] rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(195,17,12,0.5)] hover:scale-110 transition-transform group relative overflow-hidden"
        >
          <div className="absolute inset-0 sharingan-eye group-hover:animate-eye-spin opacity-80"></div>
          <div className="w-4 h-4 bg-black rounded-full z-10 shadow-[0_0_10px_#C3110C] border border-[#740A03]"></div>
          {/* Pulsing ring */}
          <div className="absolute inset-0 border-4 border-[#E6501B] rounded-full animate-ping opacity-20"></div>
        </button>
      )}
    </div>
  );
};

export default SenseiChat;
