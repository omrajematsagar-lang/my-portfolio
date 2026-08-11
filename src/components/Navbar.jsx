import React, { useState, useEffect } from 'react';
import { Code2, Menu, X, Terminal, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'skills', 'projects', 'journey', 'goal', 'github', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Tech Stack', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Journey', href: '#journey', id: 'journey' },
    { name: 'Goal', href: '#goal', id: 'goal' },
    { name: 'GitHub', href: '#github', id: 'github' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'py-5 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-3 group text-decoration-none" style={{ textDecoration: 'none' }}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-violet-600 p-[1px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform"
               style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', padding: '2px', borderRadius: '12px' }}>
            <div className="w-full h-full bg-[#0d111a] rounded-[10px] flex items-center justify-center text-cyan-400 font-bold"
                 style={{ background: '#0d111a', borderRadius: '10px', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Code2 size={20} color="#06b6d4" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-extrabold text-lg text-white tracking-wide" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, color: '#fff' }}>
              OMRAJE<span style={{ color: '#06b6d4' }}>.DEV</span>
            </span>
            <span className="text-[10px] font-mono text-gray-400 flex items-center gap-1.5" style={{ fontSize: '11px', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
              <span className="status-dot" style={{ display: 'inline-block', width: '7px', height: '7px' }}></span> IT Diploma Student
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/5 border border-white/10 backdrop-blur-md px-4 py-1.5 rounded-full"
             style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '9999px', padding: '6px 16px', display: 'flex', gap: '8px' }}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeSection === link.id 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                  : 'text-gray-300 hover:text-white hover:bg-white/5'
              }`}
              style={{
                textDecoration: 'none',
                padding: '6px 14px',
                borderRadius: '9999px',
                fontSize: '0.875rem',
                color: activeSection === link.id ? '#06b6d4' : '#d1d5db',
                background: activeSection === link.id ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
                border: activeSection === link.id ? '1px solid rgba(6, 182, 212, 0.3)' : '1px solid transparent',
                transition: 'all 0.2s ease'
              }}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <a href="#contact" className="btn-primary text-sm py-2 px-5" style={{ padding: '8px 20px', fontSize: '0.875rem' }}>
            <span>Let's Connect</span>
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '8px', borderRadius: '10px', color: '#fff', cursor: 'pointer' }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden glass-panel mt-3 mx-4 p-6 rounded-2xl flex flex-col gap-4 shadow-2xl"
             style={{ background: 'rgba(13, 17, 26, 0.95)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', padding: '20px', margin: '12px 16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-4 rounded-xl text-base font-medium transition-colors"
              style={{
                textDecoration: 'none',
                color: activeSection === link.id ? '#06b6d4' : '#e5e7eb',
                background: activeSection === link.id ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
                borderRadius: '10px',
                padding: '10px 16px'
              }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn-primary text-center justify-center mt-2"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Contact Me
          </a>
        </div>
      )}
    </header>
  );
}
