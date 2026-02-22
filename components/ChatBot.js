'use client';
import { useState } from 'react';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Halo! Ada yang bisa SiDesa bantu informasikan?' }]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMsgs = [...messages, { role: 'user', text: input }];
    setMessages(newMsgs);
    setInput('');

    const res = await fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ message: input }),
    });
    const data = await res.json();
    setMessages([...newMsgs, { role: 'bot', text: data.reply }]);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="bg-desa-dark text-desa-light p-4 rounded-full shadow-2xl hover:bg-desa-slate transition-all"
      >
        {isOpen ? '✕' : '💬 Tanya SiDesa'}
      </button>

      {isOpen && (
        <div className="bg-desa-light w-80 h-[450px] mt-3 shadow-2xl rounded-2xl flex flex-col border border-desa-beige overflow-hidden">
          <div className="p-4 bg-desa-dark text-desa-light font-bold flex justify-between">
            <span>SiDesa Online</span>
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-white">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm ${
                  m.role === 'user' ? 'bg-desa-slate text-white' : 'bg-desa-blue text-desa-dark'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="p-3 bg-desa-light border-t border-desa-beige flex gap-2">
            <input 
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Tanya info desa..." 
              className="flex-1 p-2 rounded-xl border border-desa-beige outline-none text-sm"
            />
            <button onClick={sendMessage} className="bg-desa-dark text-white px-4 rounded-xl font-bold">↑</button>
          </div>
        </div>
      )}
    </div>
  );
}