import React, { useState } from 'react';
import { X, ExternalLink, Sparkles, Send, Bot, Mic, ShieldCheck, Smartphone } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // Simulator states for interactive modals
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: `Hello! I'm ${project.name} simulator. How can I assist you today?` }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [jarvisActive, setJarvisActive] = useState(false);
  const [jarvisLog, setJarvisLog] = useState([
    'System initialization...',
    'Voice synthesis online.',
    'Ready for user voice or text input.'
  ]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal;
    setChatMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputVal('');

    setTimeout(() => {
      let reply = `[${project.name} AI]: Thank you for asking about "${userText}". I am processing conversational queries!`;
      if (userText.toLowerCase().includes('hello') || userText.toLowerCase().includes('hi')) {
        reply = `Greetings! Welcome to ${project.name}. Exploring AI & automation step by step.`;
      } else if (userText.toLowerCase().includes('author') || userText.toLowerCase().includes('creator')) {
        reply = `Created by Omraje Matsagar — IT Diploma Student & Aspiring Full Stack Web Developer!`;
      }
      setChatMessages(prev => [...prev, { sender: 'bot', text: reply }]);
    }, 600);
  };

  const toggleJarvis = () => {
    setJarvisActive(!jarvisActive);
    const newLog = !jarvisActive 
      ? '⚡ JARVIS Core Activated: Listening to voice commands...' 
      : '💤 JARVIS Core Standby.';
    setJarvisLog(prev => [...prev, newLog]);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
         style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px', background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(12px)' }}>
      
      <div className="glass-panel w-full max-w-3xl rounded-3xl overflow-hidden relative border border-cyan-500/30 shadow-2xl flex flex-col max-h-[90vh]"
           style={{ background: '#0d111a', border: '1px solid rgba(6, 182, 212, 0.3)', borderRadius: '24px', maxWidth: '780px', width: '100%', maxHeight: '90vh', overflow: 'hidden' }}>
        
        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5"
             style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'between' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400"
                 style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(6,182,212,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Sparkles size={20} color="#06b6d4" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white font-heading" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                {project.name}
              </h3>
              <span className="text-xs font-mono text-cyan-400" style={{ fontSize: '0.8rem', color: '#06b6d4', fontFamily: 'JetBrains Mono, monospace' }}>
                Project Overview & Live Preview
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6" style={{ padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Project Screenshot / Visual Sandbox */}
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#07090e] p-6 relative"
               style={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', background: '#07090e', padding: '24px' }}>
            
            {project.name === 'Chatbot' ? (
              /* Chatbot Live Simulator */
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
                  <div className="flex items-center gap-2">
                    <Bot size={18} color="#06b6d4" />
                    <span className="text-sm font-mono text-white" style={{ fontSize: '0.875rem', fontFamily: 'JetBrains Mono, monospace', color: '#fff' }}>Interactive Conversational AI Sandbox</span>
                  </div>
                  <span className="badge" style={{ fontSize: '10px' }}>Simulated AI</span>
                </div>

                <div className="space-y-3 max-h-48 overflow-y-auto pr-2" style={{ maxHeight: '180px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`} style={{ display: 'flex', justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start' }}>
                      <div className={`p-3 rounded-xl text-xs max-w-[80%] ${msg.sender === 'user' ? 'bg-cyan-600 text-white' : 'bg-white/10 text-gray-200'}`}
                           style={{ padding: '10px 14px', borderRadius: '12px', fontSize: '0.8rem', background: msg.sender === 'user' ? '#0891b2' : 'rgba(255,255,255,0.1)', color: '#fff' }}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleSendMessage} className="flex gap-2 pt-2" style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Type a test prompt..."
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
                    style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '10px', padding: '8px 14px', fontSize: '0.8rem', color: '#fff' }}
                  />
                  <button type="submit" className="btn-primary py-2 px-4 text-xs" style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                    <Send size={14} />
                  </button>
                </form>
              </div>
            ) : project.name === 'JARVIS' ? (
              /* JARVIS Voice Assistant Simulator */
              <div className="space-y-4 text-center py-2" style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'center' }}>
                <div className="flex items-center justify-between border-b border-white/10 pb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
                  <span className="text-sm font-mono text-white" style={{ fontSize: '0.875rem', fontFamily: 'JetBrains Mono, monospace', color: '#fff' }}>JARVIS Core Console</span>
                  <span className={`badge ${jarvisActive ? 'bg-emerald-500/20 text-emerald-400' : ''}`}>
                    {jarvisActive ? 'Active' : 'Standby'}
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center my-4">
                  <button 
                    onClick={toggleJarvis}
                    className={`w-20 h-20 rounded-full flex items-center justify-center border-2 transition-all shadow-xl ${
                      jarvisActive 
                        ? 'bg-cyan-500/20 border-cyan-400 shadow-cyan-500/50 animate-pulse' 
                        : 'bg-white/5 border-white/20 hover:border-cyan-400'
                    }`}
                    style={{ width: '80px', height: '80px', borderRadius: '50%', border: jarvisActive ? '2px solid #06b6d4' : '2px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyCenter: 'center', cursor: 'pointer', background: jarvisActive ? 'rgba(6,182,212,0.2)' : 'rgba(255,255,255,0.05)' }}
                  >
                    <Mic size={32} color={jarvisActive ? '#06b6d4' : '#9ca3af'} />
                  </button>
                  <p className="text-xs font-mono text-gray-400 mt-3" style={{ fontSize: '0.8rem', color: '#9ca3af', marginTop: '10px' }}>
                    Click mic button to trigger JARVIS simulation
                  </p>
                </div>

                <div className="bg-black/60 p-3 rounded-xl text-left font-mono text-[11px] text-cyan-400 max-h-28 overflow-y-auto"
                     style={{ background: 'rgba(0,0,0,0.6)', padding: '12px', borderRadius: '10px', textAlign: 'left', fontFamily: 'JetBrains Mono, monospace', fontSize: '11px', color: '#06b6d4', maxHeight: '110px', overflowY: 'auto' }}>
                  {jarvisLog.map((line, idx) => (
                    <div key={idx}>&gt; {line}</div>
                  ))}
                </div>
              </div>
            ) : (
              /* APK Hub App Showcase */
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px' }}>
                  <div className="flex items-center gap-2">
                    <Smartphone size={18} color="#10b981" />
                    <span className="text-sm font-mono text-white" style={{ fontSize: '0.875rem', fontFamily: 'JetBrains Mono, monospace', color: '#fff' }}>APK Hub Android Management UI</span>
                  </div>
                  <span className="badge" style={{ fontSize: '10px', color: '#10b981', borderColor: 'rgba(16,185,129,0.3)' }}>Android App</span>
                </div>

                <div className="grid grid-cols-3 gap-3 my-2 text-center" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  <div className="glass-panel p-3 rounded-xl" style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-cyan-400 font-bold text-base" style={{ color: '#06b6d4', fontWeight: 700 }}>Discover</div>
                    <div className="text-[11px] text-gray-400" style={{ fontSize: '11px', color: '#9ca3af' }}>Curated APKs</div>
                  </div>
                  <div className="glass-panel p-3 rounded-xl" style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-violet-400 font-bold text-base" style={{ color: '#a78bfa', fontWeight: 700 }}>Manage</div>
                    <div className="text-[11px] text-gray-400" style={{ fontSize: '11px', color: '#9ca3af' }}>Updates & Installs</div>
                  </div>
                  <div className="glass-panel p-3 rounded-xl" style={{ padding: '12px', borderRadius: '12px', background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-emerald-400 font-bold text-base" style={{ color: '#10b981', fontWeight: 700 }}>Secure</div>
                    <div className="text-[11px] text-gray-400" style={{ fontSize: '11px', color: '#9ca3af' }}>Verified Packages</div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Description */}
          <div>
            <h4 className="text-sm font-mono text-gray-400 mb-2 uppercase tracking-wider" style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
              Project Description
            </h4>
            <p className="text-gray-300 leading-relaxed text-sm" style={{ color: '#d1d5db', fontSize: '0.95rem', lineHeight: 1.6 }}>
              {project.description}
            </p>
          </div>

          {/* Tech Badges */}
          <div>
            <h4 className="text-sm font-mono text-gray-400 mb-3 uppercase tracking-wider" style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {project.tags.map((t) => (
                <span key={t} className="badge" style={{ background: 'rgba(6,182,212,0.1)', color: '#06b6d4', padding: '6px 14px', borderRadius: '9999px', fontSize: '0.8rem' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-6 border-t border-white/10 bg-white/5 flex items-center justify-between gap-4"
             style={{ borderTop: '1px solid rgba(255,255,255,0.1)', padding: '20px 24px', display: 'flex', alignItems: 'center', justifyContent: 'between' }}>
          
          <a 
            href={project.githubUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-secondary text-sm py-2 px-4"
            style={{ padding: '8px 18px', fontSize: '0.875rem' }}
          >
            <GithubIcon size={16} />
            <span>View Source on GitHub</span>
          </a>

          <button 
            onClick={onClose}
            className="btn-primary text-sm py-2 px-5"
            style={{ padding: '8px 20px', fontSize: '0.875rem' }}
          >
            Close Preview
          </button>
        </div>

      </div>
    </div>
  );
}
