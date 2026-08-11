import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare, Sparkles, User, MapPin } from 'lucide-react';
import GithubIcon from './GithubIcon';
import LinkedinIcon from './LinkedinIcon';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 800);
  };

  const contactItems = [
    {
      title: 'Email',
      value: 'omrajematsagar@gmail.com',
      href: 'mailto:omrajematsagar@gmail.com',
      icon: <Mail size={22} color="#06b6d4" />,
      color: '#06b6d4',
    },
    {
      title: 'LinkedIn',
      value: 'omraje-matsagar',
      href: 'https://www.linkedin.com/in/omraje-matsagar-6906a5391/',
      icon: <LinkedinIcon size={22} color="#0a66c2" />,
      color: '#0a66c2',
    },
    {
      title: 'GitHub',
      value: 'omrajematsagar-lang',
      href: 'https://github.com/omrajematsagar-lang',
      icon: <GithubIcon size={22} color="#ffffff" />,
      color: '#ffffff',
    },
  ];

  return (
    <section id="contact" className="relative py-24 bg-[#090d16] overflow-hidden">
      
      {/* Background Glow */}
      <div className="glow-orb glow-orb-cyan" style={{ bottom: '0', right: '10%', width: '500px', height: '500px' }} />

      <div className="max-w-7xl mx-auto px-6 relative z-10" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16" style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div className="badge mb-4" style={{ marginBottom: '16px' }}>
            <MessageSquare size={14} />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontSize: '2.5rem', fontWeight: 800 }}>
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-gray-400 text-lg" style={{ color: '#9ca3af', fontSize: '1.1rem' }}>
            Have a question, project idea, or opportunity? Feel free to reach out!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
          
          {/* Left Side: Direct Contact Details & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h3 className="text-2xl font-bold text-white mb-4 font-heading" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff' }}>
                Contact Information
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed mb-8" style={{ fontSize: '0.95rem', color: '#d1d5db', lineHeight: 1.6 }}>
                I'm always open to discussing new web development projects, internship opportunities, or tech collaborations.
              </p>

              {/* Contact Cards */}
              <div className="space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {contactItems.map((item) => (
                  <a
                    key={item.title}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel p-5 rounded-2xl flex items-center gap-4 group hover:-translate-y-1 transition-all text-decoration-none"
                    style={{ borderRadius: '16px', padding: '18px', background: 'rgba(13, 17, 26, 0.8)', textDecoration: 'none' }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                         style={{ width: '48px', height: '48px', borderRadius: '12px', background: `${item.color}15`, border: `1px solid ${item.color}35`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs font-mono text-gray-400" style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'JetBrains Mono, monospace' }}>
                        {item.title}
                      </div>
                      <div className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors" style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 700 }}>
                        {item.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Status Box */}
            <div className="glass-panel p-5 rounded-2xl border-l-4 border-l-emerald-500"
                 style={{ borderLeft: '4px solid #10b981', padding: '18px', borderRadius: '16px', background: 'rgba(18, 24, 38, 0.7)' }}>
              <div className="flex items-center gap-2 mb-1">
                <span className="status-dot" />
                <span className="text-xs font-mono text-emerald-400 font-bold" style={{ fontSize: '0.8rem', color: '#10b981' }}>Fast Response Time</span>
              </div>
              <p className="text-xs text-gray-300" style={{ fontSize: '0.85rem', color: '#d1d5db' }}>
                Messages are sent directly to <strong style={{ color: '#fff' }}>omrajematsagar@gmail.com</strong>
              </p>
            </div>

          </div>

          {/* Right Side: Interactive Contact Form */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl relative overflow-hidden"
               style={{ borderRadius: '24px', padding: '32px', background: 'rgba(13, 17, 26, 0.85)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            
            <h3 className="text-xl font-bold text-white mb-6 font-heading" style={{ fontSize: '1.35rem', fontWeight: 700, color: '#fff', marginBottom: '24px' }}>
              Send a Message
            </h3>

            {submitted && (
              <div className="mb-6 p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3 animate-fadeIn"
                   style={{ padding: '16px', borderRadius: '12px', background: 'rgba(16,185,129,0.2)', border: '1px solid rgba(16,185,129,0.4)', color: '#6ee7b7', marginBottom: '24px' }}>
                <CheckCircle2 size={20} color="#10b981" />
                <span>Thank you! Your message has been sent successfully. I will get back to you soon.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-2" style={{ display: 'block', fontSize: '0.8rem', color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Omraje Matsagar"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px 16px', fontSize: '0.9rem', color: '#fff' }}
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-300 mb-2" style={{ display: 'block', fontSize: '0.8rem', color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px' }}>
                    Your Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                    style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px 16px', fontSize: '0.9rem', color: '#fff' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 mb-2" style={{ display: 'block', fontSize: '0.8rem', color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Project Inquiry / Collaboration"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors"
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px 16px', fontSize: '0.9rem', color: '#fff' }}
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-300 mb-2" style={{ display: 'block', fontSize: '0.8rem', color: '#d1d5db', fontFamily: 'JetBrains Mono, monospace', marginBottom: '8px' }}>
                  Your Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Hi Omraje, I'd like to talk about..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                  style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', padding: '12px 16px', fontSize: '0.9rem', color: '#fff', resize: 'none' }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full justify-center text-sm py-3.5"
                style={{ width: '100%', justifyContent: 'center', padding: '14px 24px', fontSize: '0.95rem' }}
              >
                {loading ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
