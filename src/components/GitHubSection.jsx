import React from 'react';
import { Star, GitFork, ExternalLink, Code2, FolderGit2 } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function GitHubSection() {
  const profileUrl = 'https://github.com/omrajematsagar-lang';

  const repos = [
    {
      name: 'APK-Hub',
      desc: 'Android application discovery and package management platform.',
      lang: 'Kotlin / Java',
      color: '#10b981',
    },
    {
      name: 'Conversational-Chatbot',
      desc: 'Interactive AI chatbot exploring conversational AI concepts & web interface.',
      lang: 'Python / Web',
      color: '#06b6d4',
    },
    {
      name: 'JARVIS-AI-Assistant',
      desc: 'Personal AI assistant project with voice interaction and automation.',
      lang: 'Python',
      color: '#8b5cf6',
    },
  ];

  return (
    <section id="github" className="relative py-24 bg-[#07090e]">
      
      <div className="max-w-7xl mx-auto px-6" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge mb-4" style={{ marginBottom: '16px' }}>
            <GithubIcon size={14} />
            <span>OPEN SOURCE & CODE</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            GitHub <span className="gradient-text">Repositories</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
            Explore my public code repositories, projects, and active development on GitHub
          </p>
        </div>

        {/* Profile Card & Repos Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          
          {/* Profile Card */}
          <div className="lg:col-span-4 glass-panel p-8 rounded-3xl flex flex-col justify-between"
               style={{ borderRadius: '24px', padding: '32px', background: 'rgba(13, 17, 26, 0.85)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-white"
                     style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <GithubIcon size={36} color="#ffffff" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                    Omraje Matsagar
                  </h3>
                  <p className="text-xs font-mono text-cyan-400" style={{ fontSize: '0.85rem', color: '#06b6d4', fontFamily: 'JetBrains Mono, monospace' }}>
                    @omrajematsagar-lang
                  </p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-6" style={{ fontSize: '0.9rem', color: '#d1d5db', lineHeight: 1.6 }}>
                Building and sharing projects in Python, C++, Android, and Full Stack Web Technologies. Check out code commits and repositories!
              </p>

              {/* Activity Indicator Box */}
              <div className="glass-panel p-4 rounded-xl mb-6 bg-white/5"
                   style={{ padding: '16px', borderRadius: '14px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-2" style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
                  <span>Public Activity</span>
                  <span className="text-emerald-400 font-bold">Active</span>
                </div>
                <div className="grid grid-cols-12 gap-1.5" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4px' }}>
                  {Array.from({ length: 24 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="h-3 rounded-sm" 
                      style={{ 
                        height: '12px', 
                        borderRadius: '3px',
                        background: i % 5 === 0 ? '#10b981' : i % 3 === 0 ? '#06b6d4' : 'rgba(255,255,255,0.1)'
                      }} 
                    />
                  ))}
                </div>
              </div>
            </div>

            <a 
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center text-sm py-3"
              style={{ width: '100%', justifyContent: 'center', padding: '12px 24px', fontSize: '0.9rem' }}
            >
              <GithubIcon size={18} />
              <span>Explore GitHub Profile</span>
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Repos Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '24px' }}>
            {repos.map((repo) => (
              <a
                key={repo.name}
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between group hover:-translate-y-1 transition-all text-decoration-none"
                style={{ borderRadius: '18px', padding: '24px', background: 'rgba(18, 24, 38, 0.75)', textDecoration: 'none' }}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <FolderGit2 size={24} color={repo.color} />
                    <ExternalLink size={16} className="text-gray-400 group-hover:text-white transition-colors" color="#9ca3af" />
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors" style={{ fontSize: '1.1rem', color: '#fff', fontWeight: 700 }}>
                    {repo.name}
                  </h4>

                  <p className="text-xs text-gray-400 leading-relaxed mb-6" style={{ fontSize: '0.85rem', color: '#9ca3af', lineHeight: 1.5 }}>
                    {repo.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono"
                     style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '14px', fontSize: '0.8rem', fontFamily: 'JetBrains Mono, monospace' }}>
                  <span className="flex items-center gap-1.5 text-gray-300">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ width: '10px', height: '10px', borderRadius: '50%', background: repo.color }} />
                    {repo.lang}
                  </span>
                  <span className="text-cyan-400">Public</span>
                </div>
              </a>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
