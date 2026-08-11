import React, { useState } from 'react';
import { Cpu, Code, Layers, GitBranch, Brain, FileCode, Terminal, Sparkles } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function TechStack() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const skills = [
    {
      name: 'HTML',
      category: 'Web Core',
      icon: <FileCode size={32} color="#e34f26" />,
      color: '#e34f26',
      level: 'Proficient',
      description: 'Semantic markup, accessible structure, SEO best practices, modern HTML5 standard.',
    },
    {
      name: 'CSS',
      category: 'Web Core',
      icon: <Code size={32} color="#1572b6" />,
      color: '#1572b6',
      level: 'Proficient',
      description: 'Responsive design, Flexbox, Grid, custom animations, dark themes, modern CSS3.',
    },
    {
      name: 'Python',
      category: 'Programming & AI',
      icon: <Terminal size={32} color="#3776ab" />,
      color: '#3776ab',
      level: 'Core Skills',
      description: 'Automation scripts, AI chatbot logic, voice assistance (JARVIS), data manipulation.',
    },
    {
      name: 'C++',
      category: 'Programming & Systems',
      icon: <Cpu size={32} color="#00599c" />,
      color: '#00599c',
      level: 'Core Skills',
      description: 'High-performance programming, object-oriented concepts, memory management fundamentals.',
    },
    {
      name: 'Data Structures & Algorithms',
      category: 'Computer Science',
      icon: <Layers size={32} color="#8b5cf6" />,
      color: '#8b5cf6',
      level: 'Problem Solving',
      description: 'Arrays, Linked Lists, Trees, Sorting, Searching, Algorithmic efficiency & logic.',
    },
    {
      name: 'AI & Machine Learning',
      category: 'AI & Future Tech',
      icon: <Brain size={32} color="#10b981" />,
      color: '#10b981',
      level: 'Exploring',
      description: 'Conversational AI concepts, NLP fundamentals, prompt engineering, speech processing.',
    },
    {
      name: 'Git',
      category: 'Developer Tools',
      icon: <GitBranch size={32} color="#f05032" />,
      color: '#f05032',
      level: 'Version Control',
      description: 'Branching strategies, commit workflows, code versioning, repository management.',
    },
    {
      name: 'GitHub',
      category: 'Developer Tools',
      icon: <GithubIcon size={32} color="#ffffff" />,
      color: '#ffffff',
      level: 'Collaboration',
      description: 'Open-source contributions, project hosting, issue tracking, remote repositories.',
    },
  ];

  return (
    <section id="skills" className="relative py-24 bg-[#07090e] overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="glow-orb glow-orb-violet" style={{ top: '30%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge mb-4" style={{ marginBottom: '16px' }}>
            <Sparkles size={14} />
            <span>MY SKILLSET</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            Tech Stack & <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
            Interactive overview of core languages, tools, and computer science concepts
          </p>
        </div>

        {/* 3D Interactive Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
          {skills.map((skill, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={skill.name}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="glass-panel p-6 rounded-2xl relative overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between"
                style={{
                  borderRadius: '20px',
                  padding: '24px',
                  background: isHovered ? 'rgba(24, 32, 50, 0.9)' : 'rgba(13, 17, 26, 0.75)',
                  border: isHovered ? `1px solid ${skill.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                  transform: isHovered ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: isHovered ? `0 16px 40px -10px ${skill.color}33` : '0 8px 24px rgba(0, 0, 0, 0.2)',
                  transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  minHeight: '230px'
                }}
              >
                {/* Top Row: Icon & Category */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform"
                         style={{ 
                           width: '56px', 
                           height: '56px', 
                           borderRadius: '16px', 
                           background: `${skill.color}15`, 
                           border: `1px solid ${skill.color}40`,
                           display: 'flex',
                           alignItems: 'center',
                           justifyContent: 'center',
                           transform: isHovered ? 'scale(1.1) rotate(4deg)' : 'scale(1)'
                         }}>
                      {skill.icon}
                    </div>

                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full text-gray-300 bg-white/5 border border-white/10"
                          style={{ fontSize: '11px', color: '#d1d5db', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 10px', borderRadius: '9999px' }}>
                      {skill.category}
                    </span>
                  </div>

                  {/* Title & Level */}
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', margin: '4px 0' }}>
                    {skill.name}
                  </h3>
                  <p className="text-xs font-mono text-cyan-400 mb-3" style={{ fontSize: '0.8rem', color: skill.color, fontFamily: 'JetBrains Mono, monospace' }}>
                    ● {skill.level}
                  </p>

                  {/* Description */}
                  <p className="text-xs text-gray-400 leading-relaxed" style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.5 }}>
                    {skill.description}
                  </p>
                </div>

                {/* Bottom Card Glow Accent */}
                <div className="w-full h-1 rounded-full mt-4"
                     style={{ 
                       background: `linear-gradient(90deg, ${skill.color}, transparent)`,
                       height: '3px',
                       borderRadius: '9999px',
                       marginTop: '16px',
                       opacity: isHovered ? 1 : 0.4
                     }} />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
