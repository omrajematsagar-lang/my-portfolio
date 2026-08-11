import React from 'react';
import { ArrowUp, Mail, Heart, Code2 } from 'lucide-react';
import GithubIcon from './GithubIcon';
import LinkedinIcon from './LinkedinIcon';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#07090e] border-t border-white/10 py-12" style={{ background: '#07090e', borderTop: '1px solid rgba(255, 255, 255, 0.08)', padding: '48px 0' }}>
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6"
           style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '24px' }}>
        
        {/* Brand & Copyright */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold"
                 style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Code2 size={16} color="#06b6d4" />
            </div>
            <span className="font-heading font-extrabold text-white text-base tracking-wide" style={{ fontFamily: 'Outfit, sans-serif', color: '#fff', fontWeight: 800 }}>
              Omraje Matsagar
            </span>
          </div>
          <p className="text-xs text-gray-400 font-mono" style={{ fontSize: '0.85rem', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
            © 2026 Omraje Matsagar • Built with curiosity, code, and continuous learning.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4" style={{ display: 'flex', gap: '16px' }}>
          <a
            href="https://github.com/omrajematsagar-lang"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="GitHub"
            aria-label="GitHub Profile"
          >
            <GithubIcon size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/omraje-matsagar-6906a5391/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="LinkedIn"
            aria-label="LinkedIn Profile"
          >
            <LinkedinIcon size={18} />
          </a>

          <a
            href="mailto:omrajematsagar@gmail.com"
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-cyan-400 transition-colors"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            title="Email"
            aria-label="Email Address"
          >
            <Mail size={18} />
          </a>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 hover:bg-cyan-500 hover:text-white transition-all ml-2"
            style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(6, 182, 212, 0.2)', border: '1px solid rgba(6, 182, 212, 0.4)', color: '#06b6d4', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
            title="Back to Top"
            aria-label="Back to top"
          >
            <ArrowUp size={18} />
          </button>
        </div>

      </div>
    </footer>
  );
}
