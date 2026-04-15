import React, { useState, useEffect } from 'react';
import './index.css';

import Navbar from './components/Navbar';
import AboutMe from './components/AboutMe';
import Education from './components/Education';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
  const [dark, setDark] = useState(false);

  // Apply dark class to <html> for Tailwind dark mode
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    // Also set data-theme for CSS variables
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }, [dark]);

  // Intersection observer for fade-in animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text-primary)', minHeight: '100vh', transition: 'background 0.3s, color 0.3s' }}>
      <Navbar dark={dark} onToggle={() => setDark(d => !d)} />

      <main style={{ paddingTop: '56px' }}>
        {/* ── Hero ── */}
        <section
          id="hero"
          style={{
            minHeight: 'calc(100vh - 56px)',
            display: 'flex', alignItems: 'center',
            background: 'var(--bg)',
            borderBottom: '0.5px solid var(--border)',
            position: 'relative', overflow: 'hidden',
          }}
        >
          {/* Decorative circle */}
          <div style={{
            position: 'absolute', top: '-80px', right: '-80px',
            width: '400px', height: '400px', borderRadius: '50%',
            background: 'var(--sage-pale)', zIndex: 0, pointerEvents: 'none',
          }} />

          <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.5rem', position: 'relative', zIndex: 1 }}>
            <p style={{ fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--sage)', fontWeight: 500, marginBottom: '1rem' }}>
              IT Student · Network Security
            </p>
            <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2.8rem, 6vw, 4.2rem)', lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Ariel<br />
              <em style={{ color: 'var(--sage)', fontStyle: 'italic' }}>Yogyog</em> Jr.
            </h1>
            <p style={{ fontSize: '16px', color: 'var(--text-secondary)', fontWeight: 300, marginBottom: '2rem', letterSpacing: '0.01em' }}>
              Bachelor of Science in Information Technology
            </p>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '520px', marginBottom: '2.5rem', fontSize: '15px' }}>
              Passionate about securing digital infrastructure and building reliable network systems. Curious about how things connect, and how to protect them.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="#contact"
                style={{ padding: '0.65rem 1.5rem', borderRadius: '40px', fontSize: '13px', fontWeight: 500, textDecoration: 'none', background: 'var(--sage)', color: '#fff', border: '1.5px solid var(--sage)', transition: 'background 0.2s, border-color 0.2s', letterSpacing: '0.03em' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--sage-dark)'; e.currentTarget.style.borderColor = 'var(--sage-dark)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--sage)'; e.currentTarget.style.borderColor = 'var(--sage)'; }}
              >
                Get in touch
              </a>
              <a
                href="#skills"
                style={{ padding: '0.65rem 1.5rem', borderRadius: '40px', fontSize: '13px', fontWeight: 500, textDecoration: 'none', background: 'transparent', color: 'var(--sage)', border: '1.5px solid var(--sage)', transition: 'background 0.2s', letterSpacing: '0.03em' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--sage-pale)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >
                View skills
              </a>
            </div>
          </div>
        </section>

        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem 1.5rem', fontSize: '12px', color: 'var(--text-muted)', letterSpacing: '0.04em', borderTop: '0.5px solid var(--border)' }}>
        © 2025 Ariel Dontogan Yogyog Jr. · Built with React &amp; Tailwind CSS
      </footer>
    </div>
  );
}

export default App;
