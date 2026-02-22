'use client';
import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';

export default function Home() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Halo Bapak/Ibu! Saya **SADEWA**. Ada informasi layanan desa yang bisa saya bantu hari ini?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('large');
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggestedPrompts = [
    { title: 'Perangkat Desa', desc: 'Info struktur & kontak desa', icon: '👥', color: '#1a4a7a' },
    { title: 'Layanan Publik', desc: 'Syarat KTP, KK, Surat', icon: '📄', color: '#1a5c3a' },
    { title: 'Info Posyandu', desc: 'Jadwal & tempat kesehatan', icon: '🏥', color: '#6b2d6b' },
    { title: 'Lapor Masalah', desc: 'Sampaikan pengaduan warga', icon: '📢', color: '#8b3a1a' },
    { title: 'Bantuan Sosial', desc: 'Info bansos & PKH', icon: '🤝', color: '#1a5c5c' },
    { title: 'Agenda Desa', desc: 'Kegiatan & jadwal desa', icon: '📅', color: '#4a3a7a' },
  ];

  const fontSizeMap = {
    normal: { base: '16px', chat: '17px', heading: '20px', label: '13px' },
    large: { base: '18px', chat: '20px', heading: '24px', label: '15px' },
    xlarge: { base: '22px', chat: '24px', heading: '28px', label: '17px' },
  };

  const fs = fontSizeMap[fontSize];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const handleScroll = () => {
      setShowScrollBtn(el.scrollHeight - el.scrollTop - el.clientHeight > 200);
    };
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  };

  const handleSend = async (customMessage?: string) => {
    const messageToSend = customMessage || input;
    if (!messageToSend.trim() || isLoading) return;
    setMessages(prev => [...prev, { role: 'user', text: messageToSend }]);
    setInput('');
    setIsLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: messageToSend }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'bot', text: data.reply || 'Maaf Bapak/Ibu, sistem sedang memproses.' }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: 'Koneksi internet terputus. Mohon periksa sinyal HP Anda.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([{ role: 'bot', text: 'Halo Bapak/Ibu! Saya **SADEWA**. Ada informasi layanan desa yang bisa saya bantu hari ini?' }]);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&family=Lora:wght@500;600;700&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        :root {
          --navy: #0a2540;
          --navy-mid: #1a3a5c;
          --navy-light: #2d5a8e;
          --cream: #faf8f4;
          --warm-white: #ffffff;
          --gold: #d4951a;
          --gold-light: #f0b429;
          --text-dark: #0a2540;
          --text-mid: #3a5a7a;
          --text-soft: #7a9ab5;
          --border: rgba(10,37,64,0.12);
          --shadow-soft: 0 4px 24px rgba(10,37,64,0.08);
          --shadow-mid: 0 8px 40px rgba(10,37,64,0.14);
          --radius-xl: 24px;
          --radius-2xl: 32px;
          --radius-bubble: 20px;
        }

        body { font-family: 'Plus Jakarta Sans', sans-serif; background: var(--cream); }

        .app { display: flex; flex-direction: column; height: 100dvh; height: 100vh; background: var(--cream); }

        /* HEADER */
        .header {
          flex-shrink: 0;
          background: var(--navy);
          padding: 0 20px;
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: 0 2px 20px rgba(10,37,64,0.3);
          z-index: 30;
          position: relative;
        }
        .header::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 3px;
          background: linear-gradient(90deg, var(--gold), var(--gold-light), var(--gold));
        }
        .header-brand { display: flex; align-items: center; gap: 14px; }
        .header-logo {
          width: 48px; height: 48px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          font-family: 'Lora', serif;
          font-weight: 700; font-size: 18px; color: var(--navy);
          box-shadow: 0 4px 12px rgba(212,149,26,0.4);
          letter-spacing: -0.5px;
        }
        .header-title { font-family: 'Lora', serif; font-size: 22px; font-weight: 700; color: white; letter-spacing: -0.3px; }
        .header-status { display: flex; align-items: center; gap: 7px; margin-top: 3px; }
        .status-dot { width: 8px; height: 8px; background: #4ade80; border-radius: 50%; box-shadow: 0 0 8px #4ade80; animation: pulse-dot 2s infinite; }
        @keyframes pulse-dot { 0%,100% { opacity:1; transform:scale(1); } 50% { opacity:0.7; transform:scale(1.3); } }
        .status-text { font-size: 12px; color: #86efac; font-weight: 600; letter-spacing: 0.3px; }

        .header-actions { display: flex; align-items: center; gap: 10px; }
        .font-controls { display: flex; align-items: center; gap: 6px; background: rgba(255,255,255,0.1); border-radius: 12px; padding: 6px 10px; }
        .font-label { font-size: 11px; color: rgba(255,255,255,0.6); font-weight: 600; margin-right: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
        .font-btn {
          width: 32px; height: 32px; border-radius: 8px; border: 1.5px solid rgba(255,255,255,0.2);
          background: transparent; color: white; cursor: pointer; font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700; transition: all 0.2s; display: flex; align-items: center; justify-content: center;
        }
        .font-btn:hover { background: rgba(255,255,255,0.15); }
        .font-btn.active { background: var(--gold); border-color: var(--gold); color: var(--navy); }
        .clear-btn {
          padding: 8px 14px; border-radius: 10px; border: 1.5px solid rgba(255,255,255,0.2);
          background: transparent; color: rgba(255,255,255,0.8); cursor: pointer;
          font-size: 12px; font-weight: 600; font-family: 'Plus Jakarta Sans', sans-serif;
          transition: all 0.2s; display: flex; align-items: center; gap: 6px;
        }
        .clear-btn:hover { background: rgba(255,255,255,0.1); color: white; }

        /* CHAT AREA */
        .chat-area {
          flex: 1; overflow-y: auto; padding: 28px 16px;
          scroll-behavior: smooth;
          position: relative;
        }
        .chat-area::-webkit-scrollbar { width: 6px; }
        .chat-area::-webkit-scrollbar-track { background: transparent; }
        .chat-area::-webkit-scrollbar-thumb { background: rgba(10,37,64,0.15); border-radius: 3px; }

        .chat-inner { max-width: 760px; margin: 0 auto; }

        /* WELCOME CARD */
        .welcome-card {
          text-align: center;
          padding: 40px 24px 32px;
          margin-bottom: 32px;
          background: white;
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-soft);
          border: 1.5px solid var(--border);
          animation: fadeInUp 0.6s ease both;
        }
        @keyframes fadeInUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        .welcome-icon-wrap {
          width: 88px; height: 88px; margin: 0 auto 20px;
          background: linear-gradient(135deg, #e8f0fe 0%, #f0e8fe 100%);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 44px;
          box-shadow: 0 8px 32px rgba(10,37,64,0.12);
          border: 3px solid white;
        }
        .welcome-title { font-family: 'Lora', serif; font-size: 26px; font-weight: 700; color: var(--navy); margin-bottom: 12px; }
        .welcome-subtitle {
          font-size: 16px; color: var(--text-mid); line-height: 1.7; max-width: 420px; margin: 0 auto;
          font-weight: 500;
        }
        .welcome-badges { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-top: 20px; }
        .welcome-badge {
          padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 600;
          background: #f0f6ff; color: var(--navy-light); border: 1.5px solid #d0e4f8;
        }

        /* MESSAGE BUBBLES */
        .msg-row { display: flex; align-items: flex-end; gap: 10px; margin-bottom: 16px; animation: fadeInUp 0.35s ease both; }
        .msg-row.user { flex-direction: row-reverse; }
        .msg-avatar {
          width: 42px; height: 42px; border-radius: 14px; flex-shrink: 0;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800; font-size: 13px; font-family: 'Lora', serif;
          letter-spacing: -0.5px;
        }
        .msg-avatar.bot { background: var(--navy); color: var(--gold); box-shadow: 0 4px 12px rgba(10,37,64,0.25); }
        .msg-avatar.user { background: linear-gradient(135deg, #4a90d9, #2d6ab5); color: white; box-shadow: 0 4px 12px rgba(45,106,181,0.3); }
        .msg-content { max-width: 78%; }

        .msg-bubble {
          padding: 16px 20px;
          border-radius: var(--radius-bubble);
          line-height: 1.75;
          font-weight: 500;
          word-break: break-word;
          position: relative;
        }
        .msg-bubble.bot {
          background: white;
          color: var(--text-dark);
          border-radius: var(--radius-bubble) var(--radius-bubble) var(--radius-bubble) 6px;
          box-shadow: var(--shadow-soft);
          border: 1.5px solid var(--border);
        }
        .msg-bubble.user {
          background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%);
          color: white;
          border-radius: var(--radius-bubble) var(--radius-bubble) 6px var(--radius-bubble);
          box-shadow: 0 4px 16px rgba(10,37,64,0.25);
        }
        .msg-time { font-size: 11px; color: var(--text-soft); margin-top: 5px; font-weight: 500; }
        .msg-row.user .msg-time { text-align: right; }

        /* BOT BADGE */
        .bot-label {
          font-size: 11px; font-weight: 700; color: var(--gold); text-transform: uppercase;
          letter-spacing: 0.8px; margin-bottom: 6px; display: flex; align-items: center; gap: 5px;
        }
        .bot-label::before { content:''; width:16px; height:2px; background:var(--gold); border-radius:1px; }

        /* WA BUTTON */
        .wa-btn {
          margin-top: 14px;
          display: flex; align-items: center; gap: 12px;
          background: linear-gradient(135deg, #128c7e 0%, #25d366 100%);
          color: white; padding: 14px 20px; border-radius: 16px;
          text-decoration: none; font-weight: 700;
          box-shadow: 0 6px 20px rgba(18,140,126,0.35);
          transition: all 0.25s; border: none; cursor: pointer;
          border-bottom: 3px solid rgba(0,0,0,0.15);
        }
        .wa-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(18,140,126,0.45); }
        .wa-btn:active { transform: translateY(0); }
        .wa-icon { width: 36px; height: 36px; background: rgba(255,255,255,0.2); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
        .wa-text-main { font-size: 15px; }
        .wa-text-sub { font-size: 12px; opacity: 0.85; font-weight: 500; margin-top: 1px; }

        /* TYPING */
        .typing-row { display: flex; align-items: flex-end; gap: 10px; margin-bottom: 16px; animation: fadeInUp 0.3s ease both; }
        .typing-bubble { background: white; padding: 16px 20px; border-radius: var(--radius-bubble) var(--radius-bubble) var(--radius-bubble) 6px; box-shadow: var(--shadow-soft); border: 1.5px solid var(--border); display: flex; align-items: center; gap: 8px; }
        .typing-dot { width: 10px; height: 10px; background: var(--navy-light); border-radius: 50%; animation: bounce 1.2s ease infinite; }
        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }
        @keyframes bounce { 0%,60%,100% { transform:translateY(0); } 30% { transform:translateY(-8px); } }
        .typing-text { font-size: 13px; font-weight: 600; color: var(--text-mid); margin-left: 4px; }

        /* SCROLL TO BOTTOM BTN */
        .scroll-btn {
          position: absolute; bottom: 16px; right: 16px; z-index: 10;
          width: 48px; height: 48px; border-radius: 50%;
          background: var(--navy); color: white; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px rgba(10,37,64,0.35);
          transition: all 0.25s; font-size: 20px;
        }
        .scroll-btn:hover { transform: translateY(-2px); background: var(--navy-mid); }

        /* FOOTER */
        .footer {
          flex-shrink: 0;
          background: white;
          border-top: 1.5px solid var(--border);
          box-shadow: 0 -8px 32px rgba(10,37,64,0.08);
          padding: 16px;
          z-index: 20;
        }
        .footer-inner { max-width: 760px; margin: 0 auto; }

        /* QUICK MENU */
        .quick-menu { margin-bottom: 14px; }
        .quick-label { font-size: 11px; font-weight: 700; color: var(--text-soft); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 10px; }
        .quick-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        
        @media (min-width: 600px) { .quick-grid { grid-template-columns: repeat(6, 1fr); } }

        .quick-btn {
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 6px; padding: 12px 6px 10px;
          background: var(--cream); border-radius: 16px;
          border: 1.5px solid var(--border); cursor: pointer;
          transition: all 0.2s; text-align: center;
          min-height: 82px;
        }
        .quick-btn:hover { border-color: var(--navy); background: #f0f6ff; transform: translateY(-2px); box-shadow: var(--shadow-soft); }
        .quick-btn:active { transform: translateY(0); }
        .quick-icon { font-size: 24px; line-height: 1; }
        .quick-name { font-size: 11px; font-weight: 700; color: var(--text-dark); line-height: 1.3; }

        /* INPUT */
        .input-row { display: flex; gap: 10px; align-items: flex-end; }
        .input-wrap {
          flex: 1; background: var(--cream); border-radius: 20px;
          border: 2px solid var(--border); display: flex; align-items: center;
          padding: 4px 4px 4px 18px; transition: border-color 0.2s;
          box-shadow: inset 0 2px 8px rgba(10,37,64,0.04);
        }
        .input-wrap:focus-within { border-color: var(--navy); background: white; box-shadow: 0 0 0 4px rgba(10,37,64,0.06); }
        .input-field {
          flex: 1; background: transparent; border: none; outline: none;
          color: var(--text-dark); font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 500; padding: 12px 0;
          caret-color: var(--navy);
        }
        .input-field::placeholder { color: var(--text-soft); }
        .send-btn {
          width: 56px; height: 56px; border-radius: 16px;
          background: linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%);
          color: white; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 16px rgba(10,37,64,0.3);
          transition: all 0.2s; flex-shrink: 0;
        }
        .send-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(10,37,64,0.35); }
        .send-btn:active:not(:disabled) { transform: translateY(0); }
        .send-btn:disabled { opacity: 0.45; cursor: not-allowed; }
        .send-btn svg { width: 24px; height: 24px; }

        /* PROSE OVERRIDES */
        .prose-content p { margin-bottom: 8px; }
        .prose-content p:last-child { margin-bottom: 0; }
        .prose-content ul, .prose-content ol { margin: 8px 0 8px 20px; }
        .prose-content li { margin-bottom: 4px; }
        .prose-content strong { font-weight: 800; }

        /* DATE DIVIDER */
        .date-divider { text-align: center; margin: 20px 0; display: flex; align-items: center; gap: 12px; }
        .date-divider::before, .date-divider::after { content:''; flex:1; height:1px; background: var(--border); }
        .date-chip { font-size: 12px; font-weight: 600; color: var(--text-soft); background: var(--cream); padding: 4px 12px; border-radius: 20px; border: 1px solid var(--border); }
      `}</style>

      <div className="app">
        {/* HEADER */}
        <header className="header">
          <div className="header-brand">
            <div className="w-12 h-12 rounded-xl bg-white shadow-inner flex flex-shrink-0 items-center justify-center overflow-hidden border border-[#c2b2a3]/30">
              {/* Memanggil logo dari folder public */}
              <img src="/LogoPPKO26.png" alt="Logo Desa" className="w-10 h-10 object-contain" />
            </div>
            <div>
              <div className="header-title">SADEWA</div>
              <div className="header-status">
                <span className="status-dot" />
                <span className="status-text">Layanan Aktif 24 Jam</span>
              </div>
            </div>
          </div>
          <div className="header-actions">
            <div className="font-controls">
              <span className="font-label">Huruf</span>
              {(['normal','large','xlarge'] as const).map((s, i) => (
                <button key={s} className={`font-btn ${fontSize === s ? 'active' : ''}`} onClick={() => setFontSize(s)} title={['Kecil','Sedang','Besar'][i]}>
                  <span style={{ fontSize: [13,15,18][i] }}>A</span>
                </button>
              ))}
            </div>
            <button className="clear-btn" onClick={clearChat} title="Mulai percakapan baru">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 .49-3.35"></path></svg>
              Baru
            </button>
          </div>
        </header>

        {/* CHAT */}
        <div className="chat-area" ref={scrollRef} style={{ fontSize: fs.base }}>
          <div className="chat-inner">
            {messages.length <= 1 && (
              <div className="welcome-card">
                <div className="welcome-icon-wrap mx-auto w-32 h-32 relative flex items-center justify-center overflow-hidden rounded-[2.5rem] bg-white shadow-xl border-4 border-[#f8f7f3] mb-6">
  
                  {/* GAMBAR LOGO: Memenuhi wadah (COVER) */}
                  <img
                    src="/LogoPPKO26.png"
                    alt="Logo Desa Sejahtera"
                    // Kuncinya di sini: 'object-cover' dan hapus 'p-4' dari div di atas
                    className="w-full h-full object-cover drop-shadow-sm"
                  />
                </div>
                <h2 className="welcome-title">Selamat Datang di SADEWA!</h2>
                <p className="welcome-subtitle" style={{ fontSize: fs.base }}>
                  Asisten digital Desa Sejahtera siap membantu Bapak/Ibu mendapatkan informasi layanan desa dengan mudah dan cepat.
                </p>
                <div className="welcome-badges">
                  <span className="welcome-badge">🕐 Tersedia 24 Jam</span>
                  <span className="welcome-badge">📱 Mudah Digunakan</span>
                  <span className="welcome-badge">🆓 Gratis</span>
                </div>
              </div>
            )}

            <div className="date-divider">
              <span className="date-chip">
                {new Date().toLocaleDateString('id-ID', { weekday:'long', day:'numeric', month:'long', year:'numeric' })}
              </span>
            </div>

            {messages.map((m, i) => (
              <div key={i} className={`msg-row ${m.role}`}>
                <div className={`msg-avatar ${m.role} overflow-hidden flex items-center justify-center`}>
                  {m.role === 'bot' ? (
                    <img 
                      src="/LogoPPKO26.png" 
                      alt="SADEWA" 
                      className="w-full h-full object-cover" 
                    />
                  ) : (
                    <svg 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-3/4 h-3/4 opacity-90"
                    >
                      <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div className="msg-content">
                  {m.role === 'bot' && <div className="bot-label">SADEWA</div>}
                  <div className={`msg-bubble ${m.role}`} style={{ fontSize: fs.chat }}>
                    <div className="prose-content">
                      <ReactMarkdown components={{
                        ul: ({node, ...props}) => <ul style={{ listStyle:'disc', paddingLeft:'20px', marginTop:'8px' }} {...props} />,
                        ol: ({node, ...props}) => <ol style={{ listStyle:'decimal', paddingLeft:'20px', marginTop:'8px' }} {...props} />,
                        strong: ({node, ...props}) => <strong style={{ fontWeight:800 }} {...props} />
                      }}>
                        {m.text}
                      </ReactMarkdown>
                    </div>
                    {m.role === 'bot' && (m.text.toLowerCase().includes('whatsapp') || m.text.toLowerCase().includes('lapor')) && (
                      <a href="https://wa.me/6282332916586" target="_blank" className="wa-btn" rel="noreferrer">
                        <div className="wa-icon">📲</div>
                        <div>
                          <div className="wa-text-main" style={{ fontSize: fs.base }}>Klik untuk Melapor via WhatsApp</div>
                          <div className="wa-text-sub">Langsung terhubung dengan perangkat desa</div>
                        </div>
                      </a>
                    )}
                  </div>
                  <div className="msg-time">
                    {new Date().toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' })}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="typing-row">
                <div className="msg-avatar bot">SD</div>
                <div>
                  <div className="bot-label">SADEWA</div>
                  <div className="typing-bubble">
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-dot" />
                    <span className="typing-text">Sedang mencarikan jawaban…</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {showScrollBtn && (
            <button className="scroll-btn" onClick={scrollToBottom} title="Gulir ke bawah">↓</button>
          )}
        </div>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="quick-menu">
              <div className="quick-label">Menu Cepat</div>
              <div className="quick-grid">
                {suggestedPrompts.map((p, idx) => (
                  <button key={idx} className="quick-btn" onClick={() => handleSend(p.title)} title={p.desc}>
                    <span className="quick-icon">{p.icon}</span>
                    <span className="quick-name" style={{ fontSize: fs.label }}>{p.title}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="input-row">
              <div className="input-wrap">
                <input
                  ref={inputRef}
                  type="text"
                  className="input-field"
                  style={{ fontSize: fs.chat }}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSend()}
                  placeholder="Ketik pertanyaan Anda di sini…"
                  disabled={isLoading}
                />
              </div>
              <button className="send-btn" onClick={() => handleSend()} disabled={isLoading || !input.trim()} title="Kirim pesan">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}