import React from 'react';
import { Target, RefreshCw, BookOpen, Hammer, AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';

export default function GoalSection() {
  const mottoSteps = [
    { name: 'Learn', icon: <BookOpen size={20} color="#06b6d4" />, color: '#06b6d4', desc: 'Acquire new concepts & tech' },
    { name: 'Build', icon: <Hammer size={20} color="#10b981" />, color: '#10b981', desc: 'Turn knowledge into real code' },
    { name: 'Fail', icon: <AlertTriangle size={20} color="#f59e0b" />, color: '#f59e0b', desc: 'Embrace errors & bugs' },
    { name: 'Improve', icon: <TrendingUp size={20} color="#8b5cf6" />, color: '#8b5cf6', desc: 'Refactor, optimize & polish' },
    { name: 'Repeat', icon: <RefreshCw size={20} color="#ec4899" />, color: '#ec4899', desc: 'Continuous lifelong growth' },
  ];

  return (
    <section id="goal" className="relative py-28 bg-[#090d16] overflow-hidden">
      
      {/* Background Animated Particle Glow */}
      <div className="glow-orb glow-orb-cyan" style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '700px', height: '700px' }} />

      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center" style={{ maxWidth: '1152px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
        
        {/* Badge */}
        <div className="badge mb-6" style={{ marginBottom: '24px' }}>
          <Target size={14} />
          <span>PERSONAL MISSION & PHILOSOPHY</span>
        </div>

        {/* Large Statement Headline */}
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-8 leading-tight font-heading"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', fontWeight: 900, color: '#fff', lineHeight: 1.15, fontFamily: 'Outfit, sans-serif' }}>
          “Become the <span className="gradient-text">best developer</span> I can be.”
        </h2>

        {/* Sub-description */}
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-16 font-light" style={{ color: '#d1d5db', fontSize: '1.2rem', maxWidth: '680px', margin: '0 auto 64px' }}>
          Driven by relentless curiosity, continuous experimentation, problem-solving, and a dedication to software engineering excellence.
        </p>

        {/* Interactive Loop Flow Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-center justify-center max-w-5xl mx-auto"
             style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px' }}>
          {mottoSteps.map((step, idx) => (
            <React.Fragment key={step.name}>
              <div className="glass-panel p-6 rounded-2xl flex flex-col items-center gap-3 group hover:-translate-y-2 transition-all"
                   style={{
                     borderRadius: '20px',
                     padding: '24px 16px',
                     background: 'rgba(13, 17, 26, 0.85)',
                     border: `1px solid ${step.color}35`,
                     display: 'flex',
                     flexDirection: 'column',
                     alignItems: 'center',
                     transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                   }}>
                
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-1 group-hover:scale-110 transition-transform"
                     style={{ width: '48px', height: '48px', borderRadius: '14px', background: `${step.color}18`, border: `1px solid ${step.color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {step.icon}
                </div>

                <div className="text-xl font-extrabold text-white" style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>
                  {step.name}
                </div>

                <div className="text-[11px] font-mono text-gray-400" style={{ fontSize: '11px', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
                  {step.desc}
                </div>

              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Motto Arrow Chain Text */}
        <div className="mt-12 inline-flex items-center gap-3 glass-panel px-6 py-3 rounded-full border border-cyan-500/30"
             style={{ marginTop: '48px', display: 'inline-flex', alignItems: 'center', gap: '12px', background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.3)', padding: '10px 24px', borderRadius: '9999px' }}>
          <Sparkles size={16} color="#06b6d4" />
          <span className="font-mono text-sm font-bold text-cyan-400 tracking-wide" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.9rem', color: '#06b6d4' }}>
            Learn → Build → Fail → Improve → Repeat
          </span>
        </div>

      </div>
    </section>
  );
}
