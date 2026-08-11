import React from 'react';
import { FolderGit2, Mail, Sparkles, ArrowRight, Terminal } from 'lucide-react';
import GithubIcon from './GithubIcon';
import Hero3DCanvas from './Hero3DCanvas';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden" style={{ minHeight: '100vh', paddingTop: '120px', paddingBottom: '80px' }}>
      
      {/* Background Ambient Glow Orbs */}
      <div className="glow-orb glow-orb-cyan" style={{ top: '10%', left: '-5%', width: '450px', height: '450px' }} />
      <div className="glow-orb glow-orb-violet" style={{ bottom: '10%', right: '-5%', width: '450px', height: '450px' }} />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10"
           style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '48px', alignItems: 'center' }}>
        
        {/* Left Column: Text & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Status Badge */}
          <div className="badge flex items-center gap-2" style={{ background: 'rgba(6, 182, 212, 0.1)', border: '1px solid rgba(6, 182, 212, 0.3)', padding: '8px 18px', borderRadius: '9999px' }}>
            <span className="status-dot"></span>
            <span className="text-xs uppercase tracking-wider font-semibold text-cyan-400" style={{ fontSize: '13px', color: '#06b6d4', letterSpacing: '0.05em' }}>
              Available for Opportunities & Building
            </span>
          </div>

          {/* Greeting */}
          <div className="flex items-center gap-2 text-gray-300 font-mono text-lg" style={{ color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace', fontSize: '1.125rem' }}>
            <Sparkles size={20} className="text-cyan-400 animate-pulse" color="#06b6d4" />
            <span>Hi, I'm <strong className="text-white" style={{ color: '#fff' }}>Omraje Matsagar</strong></span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', fontWeight: 900, lineHeight: 1.1, fontFamily: 'Outfit, sans-serif' }}>
            Building the Web. <br />
            <span className="gradient-text">One Project at a Time.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl font-light" style={{ color: '#9ca3af', fontSize: '1.2rem', maxWidth: '640px', lineHeight: 1.6 }}>
            IT Diploma Student • Aspiring Full Stack Web Developer
          </p>

          {/* Professional Tagline Card */}
          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3 border-l-4 border-l-cyan-500 max-w-xl"
               style={{ borderLeft: '4px solid #06b6d4', padding: '14px 20px', borderRadius: '14px', background: 'rgba(18, 24, 38, 0.65)' }}>
            <Terminal size={22} color="#06b6d4" style={{ flexShrink: 0 }} />
            <p className="text-sm font-mono text-gray-200" style={{ fontSize: '0.9rem', color: '#e5e7eb', fontFamily: 'JetBrains Mono, monospace', margin: 0 }}>
              Aspiring Full Stack Developer | IT Diploma Student | Building with Code & AI
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', paddingTop: '8px' }}>
            <a href="#projects" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              <FolderGit2 size={18} />
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </a>

            <a 
              href="https://github.com/omrajematsagar-lang" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ padding: '14px 26px', fontSize: '1rem' }}
            >
              <GithubIcon size={18} />
              <span>GitHub</span>
            </a>

            <a href="#contact" className="btn-secondary" style={{ padding: '14px 26px', fontSize: '1rem' }}>
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full max-w-lg mt-4"
               style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <div>
              <div className="text-2xl font-extrabold text-white font-heading" style={{ fontSize: '1.6rem', color: '#fff' }}>IT Diploma</div>
              <div className="text-xs text-gray-400 font-mono" style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Current Status</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-cyan-400 font-heading" style={{ fontSize: '1.6rem', color: '#06b6d4' }}>3+ Core</div>
              <div className="text-xs text-gray-400 font-mono" style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Featured Projects</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-violet-400 font-heading" style={{ fontSize: '1.6rem', color: '#a78bfa' }}>Code & AI</div>
              <div className="text-xs text-gray-400 font-mono" style={{ fontSize: '0.8rem', color: '#9ca3af' }}>Primary Focus</div>
            </div>
          </div>

        </div>

        {/* Right Column: Interactive 3D Scene Container */}
        <div className="lg:col-span-5 relative flex items-center justify-center min-h-[420px]" style={{ width: '100%', height: '100%', minHeight: '420px' }}>
          <div className="glass-panel rounded-3xl p-4 w-full h-[460px] relative overflow-hidden flex items-center justify-center"
               style={{ border: '1px solid rgba(6, 182, 212, 0.25)', borderRadius: '24px', background: 'rgba(13, 17, 26, 0.6)' }}>
            
            {/* 3D Canvas */}
            <Hero3DCanvas />

            {/* Micro Badge Overlay */}
            <div className="absolute bottom-6 left-6 right-6 glass-panel p-3 rounded-xl flex items-center justify-between pointer-events-none"
                 style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', padding: '10px 16px', background: 'rgba(7, 9, 14, 0.85)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" style={{ width: '8px', height: '8px', background: '#06b6d4', borderRadius: '50%' }} />
                <span className="text-xs font-mono text-gray-300" style={{ fontSize: '12px', color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace' }}>Interactive 3D Tech Scene</span>
              </div>
              <span className="text-[11px] font-mono text-cyan-400" style={{ fontSize: '11px', color: '#06b6d4' }}>Drag / Hover to Rotate</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
