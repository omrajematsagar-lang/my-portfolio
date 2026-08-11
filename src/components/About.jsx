import React from 'react';
import { User, GraduationCap, Code, Cpu, Target, CheckCircle2 } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: <GraduationCap size={24} className="text-cyan-400" color="#06b6d4" />,
      title: 'IT Diploma Student',
      description: 'Building a strong foundation in computer engineering, system fundamentals, and software development.',
    },
    {
      icon: <Code size={24} className="text-violet-400" color="#8b5cf6" />,
      title: 'Full Stack Web Focus',
      description: 'Driven to craft modern, high-performance web applications with clean code and high aesthetic standard.',
    },
    {
      icon: <Cpu size={24} className="text-emerald-400" color="#10b981" />,
      title: 'AI & Automation',
      description: 'Hands-on experimentation with conversational chatbots, voice assistants (JARVIS), and smart tools.',
    },
    {
      icon: <Target size={24} className="text-amber-400" color="#f59e0b" />,
      title: 'Continuous Learner',
      description: 'Dedicated to constant problem solving, DSA practice, and building impactful real-world projects.',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#090d16]">
      <div className="max-w-7xl mx-auto px-6" style={{ maxWidth: '1280px', margin: '0 auto', padding: '96px 24px' }}>
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge mb-4" style={{ marginBottom: '16px' }}>
            <User size={14} />
            <span>GET TO KNOW ME</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            About <span className="gradient-text">Omraje Matsagar</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
            Passionate IT Student, Developer & Problem Solver
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
          
          {/* Bio Quote Card */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden"
               style={{ borderRadius: '24px', padding: '36px', background: 'rgba(13, 17, 26, 0.8)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            
            <div className="glow-orb glow-orb-cyan" style={{ top: '-20%', right: '-20%', width: '250px', height: '250px' }} />

            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mb-6"
                   style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', display: 'flex', alignItems: 'center', justifyCenter: 'center', marginBottom: '24px' }}>
                <User size={26} color="#06b6d4" />
              </div>

              <blockquote className="text-xl md:text-2xl font-light text-gray-200 leading-relaxed mb-8"
                          style={{ fontSize: '1.25rem', color: '#e5e7eb', lineHeight: 1.7, fontStyle: 'normal' }}>
                "I'm <strong className="text-white font-semibold">Omraje Matsagar</strong>, an IT diploma student passionate about software development, web technologies, artificial intelligence, and problem solving. My goal is to become a highly skilled full stack web developer by continuously learning, experimenting, and building real-world projects."
              </blockquote>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4"
                 style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '20px' }}>
              <div className="flex items-center gap-3">
                <CheckCircle2 size={18} color="#10b981" />
                <span className="text-sm font-mono text-gray-300" style={{ fontSize: '0.9rem', color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace' }}>
                  Driven by Curiosity & Code
                </span>
              </div>
              <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20"
                    style={{ fontSize: '0.8rem', color: '#06b6d4', background: 'rgba(6, 182, 212, 0.1)', padding: '4px 12px', borderRadius: '9999px' }}>
                Diploma Candidate 🎓
              </span>
            </div>
          </div>

          {/* 4 Feature Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            {highlights.map((item, index) => (
              <div 
                key={index} 
                className="glass-panel p-6 rounded-2xl flex flex-col gap-4 hover:-translate-y-1 transition-all"
                style={{ borderRadius: '18px', padding: '24px', background: 'rgba(18, 24, 38, 0.7)', transition: 'all 0.3s ease' }}
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
                     style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-400 leading-relaxed" style={{ fontSize: '0.875rem', color: '#9ca3af', lineHeight: 1.6 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
