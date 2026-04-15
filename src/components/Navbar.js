import React from 'react';

const Navbar = ({ dark, onToggle }) => {
  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'var(--nav-bg)', backdropFilter: 'blur(12px)',
        borderBottom: '0.5px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2rem', height: '56px',
        transition: 'background 0.3s',
      }}
    >
      <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '18px', color: 'var(--sage)' }}>
        AY
      </span>

      <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }}>
        {['About', 'Education', 'Experience', 'Skills', 'Contact'].map(link => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontSize: '13px', fontWeight: 400, color: 'var(--text-secondary)',
              textDecoration: 'none', letterSpacing: '0.04em', textTransform: 'uppercase',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => (e.target.style.color = 'var(--sage)')}
            onMouseLeave={e => (e.target.style.color = 'var(--text-secondary)')}
          >
            {link}
          </a>
        ))}

        {/* Dark mode toggle */}
        <button
          onClick={onToggle}
          aria-label="Toggle dark mode"
          style={{
            width: '38px', height: '22px', borderRadius: '11px',
            background: 'var(--sage-light)', border: 'none', cursor: 'pointer',
            position: 'relative', transition: 'background 0.3s', flexShrink: 0,
          }}
        >
          <span
            style={{
              position: 'absolute', top: '3px',
              left: dark ? '19px' : '3px',
              width: '16px', height: '16px', borderRadius: '50%',
              background: '#fff', transition: 'left 0.3s',
              display: 'block',
            }}
          />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
