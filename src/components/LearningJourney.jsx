import React from 'react';
import { Compass, GraduationCap, Globe, Terminal, Brain, Cpu, GitBranch, Rocket, CheckCircle2 } from 'lucide-react';

export default function LearningJourney() {
  const steps = [
    {
      title: 'IT Diploma',
      icon: <GraduationCap size={22} color="#06b6d4" />,
      status: 'Current Academic Base',
      description: 'Formal Computer Engineering & IT foundation, hardware systems, operating systems, and computer fundamentals.',
      badge: 'Academic Foundation',
      color: '#06b6d4',
      isCurrent: true,
    },
    {
      title: 'HTML + CSS',
      icon: <Globe size={22} color="#38bdf8" />,
      status: 'Web Frontend Essentials',
      description: 'Mastered web document structure, responsive layouts, modern Flexbox/Grid systems, and CSS styling aesthetics.',
      badge: 'Completed',
      color: '#38bdf8',
    },
    {
      title: 'Python',
      icon: <Terminal size={22} color="#f59e0b" />,
      status: 'Scripting & AI Language',
      description: 'Learned core Python programming, data structures, automation scripts, and foundational AI/bot development.',
      badge: 'Core Skill',
      color: '#f59e0b',
    },
    {
      title: 'AI & Machine Learning',
      icon: <Brain size={22} color="#10b981" />,
      status: 'Intelligent Systems',
      description: 'Explored conversational AI, chatbot development, speech processing, and voice assistant logic (JARVIS).',
      badge: 'AI Focus',
      color: '#10b981',
    },
    {
      title: 'C++ + DSA',
      icon: <Cpu size={22} color="#a78bfa" />,
      status: 'Algorithmic Problem Solving',
      description: 'Deep diving into Object Oriented Programming, Data Structures & Algorithms for optimal computational logic.',
      badge: 'Logic & DSA',
      color: '#a78bfa',
    },
    {
      title: 'Git + GitHub',
      icon: <GitBranch size={22} color="#f43f5e" />,
      status: 'Version Control & Workflow',
      description: 'Collaborative development workflow, versioning, remote repository management, and open-source practices.',
      badge: 'Tools',
      color: '#f43f5e',
    },
    {
      title: 'Full Stack Development',
      icon: <Rocket size={22} color="#ec4899" />,
      status: 'Ultimate Destination & Horizon',
      description: 'Synthesizing frontend, backend, databases, APIs, and AI integrations into complete, production-grade applications.',
      badge: 'Active Goal',
      color: '#ec4899',
      isTarget: true,
    },
  ];

  return (
    <section id="journey" className="relative py-24 bg-[#07090e] overflow-hidden">
      
      {/* Glow Orbs */}
      <div className="glow-orb glow-orb-violet" style={{ bottom: '10%', left: '10%', width: '400px', height: '400px' }} />

      <div className="max-w-5xl mx-auto px-6 relative z-10" style={{ maxWidth: '1024px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20" style={{ textAlign: 'center', marginBottom: '80px' }}>
          <div className="badge mb-4" style={{ marginBottom: '16px' }}>
            <Compass size={14} />
            <span>MY ROADMAP</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            Learning <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
            Step-by-step roadmap from IT Diploma student to Full Stack Engineer
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-0" style={{ position: 'relative' }}>
          
          {/* Vertical Central Line */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-cyan-500 via-violet-500 to-pink-500 opacity-30"
               style={{ position: 'absolute', left: '50%', top: '16px', bottom: '16px', width: '3px', transform: 'translateX(-50%)', background: 'linear-gradient(180deg, #06b6d4 0%, #8b5cf6 50%, #ec4899 100%)', opacity: 0.35 }} />

          {/* Timeline Step Items */}
          <div className="space-y-12" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {steps.map((step, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={step.title}
                  className={`relative flex flex-col md:flex-row items-center ${isEven ? 'md:flex-row-reverse' : ''}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  {/* Content Card */}
                  <div className={`w-full md:w-[45%] ${isEven ? 'md:text-right' : 'md:text-left'}`}
                       style={{ width: '45%', textAlign: isEven ? 'right' : 'left' }}>
                    <div className="glass-panel p-6 rounded-2xl relative group hover:border-cyan-500/40 transition-all duration-300"
                         style={{ borderRadius: '18px', padding: '24px', background: 'rgba(13, 17, 26, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
                      
                      <div className={`flex items-center gap-3 mb-2 ${isEven ? 'md:justify-end' : 'md:justify-start'}`}
                           style={{ display: 'flex', alignItems: 'center', gap: '10px', justifyContent: isEven ? 'flex-end' : 'flex-start', marginBottom: '8px' }}>
                        <span className="badge" style={{ background: `${step.color}15`, color: step.color, borderColor: `${step.color}35`, fontSize: '11px' }}>
                          {step.badge}
                        </span>
                        {step.isCurrent && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 animate-pulse"
                                style={{ fontSize: '10px', color: '#06b6d4', background: 'rgba(6,182,212,0.2)', padding: '2px 8px', borderRadius: '9999px' }}>
                            Currently Here
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                        {step.title}
                      </h3>

                      <p className="text-xs font-mono text-gray-400 mb-3" style={{ fontSize: '0.8rem', color: step.color, fontFamily: 'JetBrains Mono, monospace' }}>
                        {step.status}
                      </p>

                      <p className="text-xs text-gray-300 leading-relaxed" style={{ fontSize: '0.875rem', color: '#d1d5db', lineHeight: 1.6 }}>
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Node Circle */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full glass-panel border-2 flex items-center justify-center shadow-lg z-10 hidden md:flex"
                       style={{ 
                         position: 'absolute', 
                         left: '50%', 
                         transform: 'translateX(-50%)', 
                         width: '48px', 
                         height: '48px', 
                         borderRadius: '50%', 
                         background: '#0d111a', 
                         border: `2px solid ${step.color}`, 
                         display: 'flex', 
                         alignItems: 'center', 
                         justifyContent: 'center',
                         boxShadow: `0 0 20px ${step.color}50`
                       }}>
                    {step.icon}
                  </div>

                  {/* Spacer for opposite column */}
                  <div className="hidden md:block w-[45%]" style={{ width: '45%' }} />
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
