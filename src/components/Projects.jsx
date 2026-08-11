import React, { useState } from 'react';
import { FolderGit2, ExternalLink, Sparkles, Smartphone, Bot, Mic } from 'lucide-react';
import GithubIcon from './GithubIcon';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 'apk-hub',
      name: 'APK Hub',
      icon: <Smartphone size={28} color="#10b981" />,
      tagline: 'Android App Discovery & Management System',
      description: 'A project focused on discovering and managing Android applications cleanly, exploring mobile UI workflows and package handling.',
      tags: ['Android', 'Kotlin', 'Java', 'APK Management', 'UI Design'],
      githubUrl: 'https://github.com/omrajematsagar-lang',
      accentColor: '#10b981',
      badgeText: 'Mobile / Android',
    },
    {
      id: 'chatbot',
      name: 'Chatbot',
      icon: <Bot size={28} color="#06b6d4" />,
      tagline: 'Conversational AI & Interactive Bot',
      description: 'An interactive chatbot project demonstrating conversational AI concepts, pattern processing, and modern web interface design.',
      tags: ['Python', 'Conversational AI', 'NLP Concepts', 'Web Interface'],
      githubUrl: 'https://github.com/omrajematsagar-lang',
      accentColor: '#06b6d4',
      badgeText: 'AI / NLP',
    },
    {
      id: 'jarvis',
      name: 'JARVIS',
      icon: <Mic size={28} color="#8b5cf6" />,
      tagline: 'Personal AI Assistant & Speech Automation',
      description: 'A personal AI assistant project exploring voice interaction, system automation, prompt processing, and intelligent computer control.',
      tags: ['Python', 'Voice Assistant', 'Automation', 'Speech Recognition', 'AI'],
      githubUrl: 'https://github.com/omrajematsagar-lang',
      accentColor: '#8b5cf6',
      badgeText: 'Voice AI',
    },
  ];

  return (
    <section id="projects" className="relative py-24 bg-[#090d16]">
      
      {/* Glow Ambient Orbs */}
      <div className="glow-orb glow-orb-cyan" style={{ top: '20%', right: '0', width: '500px', height: '500px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge mb-4" style={{ marginBottom: '16px' }}>
            <FolderGit2 size={14} />
            <span>FEATURED WORK</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            Highlighted <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
            Real-world applications exploring full stack web, Android apps, and artificial intelligence
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '32px' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-3xl p-8 flex flex-col justify-between group hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              style={{
                borderRadius: '24px',
                padding: '32px',
                background: 'rgba(13, 17, 26, 0.85)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'between',
                transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {/* Top Accent Stripe */}
              <div 
                className="absolute top-0 left-0 right-0 h-1.5"
                style={{ background: `linear-gradient(90deg, ${project.accentColor}, transparent)`, height: '4px' }} 
              />

              <div>
                {/* Header: Icon & Category */}
                <div className="flex items-center justify-between mb-6" style={{ display: 'flex', alignItems: 'center', justifyBetween: 'space-between', marginBottom: '24px' }}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                       style={{ 
                         width: '56px', 
                         height: '56px', 
                         borderRadius: '16px', 
                         background: `${project.accentColor}18`, 
                         border: `1px solid ${project.accentColor}35`,
                         display: 'flex',
                         alignItems: 'center',
                         justifyContent: 'center'
                       }}>
                    {project.icon}
                  </div>

                  <span className="badge" style={{ background: `${project.accentColor}15`, color: project.accentColor, borderColor: `${project.accentColor}30`, fontSize: '11px' }}>
                    {project.badgeText}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors"
                    style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff' }}>
                  {project.name}
                </h3>
                
                <p className="text-xs font-mono text-cyan-400 mb-4" style={{ fontSize: '0.8rem', color: project.accentColor, fontFamily: 'JetBrains Mono, monospace' }}>
                  {project.tagline}
                </p>

                {/* Description */}
                <p className="text-sm text-gray-300 leading-relaxed mb-6" style={{ fontSize: '0.9rem', color: '#d1d5db', lineHeight: 1.6, marginBottom: '24px' }}>
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-8" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
                  {project.tags.map((t) => (
                    <span 
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-full text-gray-300 bg-white/5 border border-white/10"
                      style={{ fontSize: '0.78rem', color: '#d1d5db', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '4px 12px', borderRadius: '9999px' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-3"
                   style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '20px', display: 'flex', gap: '12px' }}>
                
                <button
                  onClick={() => setSelectedProject(project)}
                  className="btn-primary text-xs py-2 px-4 flex-1 justify-center"
                  style={{ flex: 1, padding: '10px 16px', fontSize: '0.85rem', justifyContent: 'center' }}
                >
                  <Sparkles size={15} />
                  <span>Live Preview</span>
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs p-2.5 rounded-full"
                  style={{ padding: '10px', borderRadius: '50%' }}
                  title="View on GitHub"
                  aria-label="View on GitHub"
                >
                  <GithubIcon size={16} />
                </a>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Popup */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  );
}
