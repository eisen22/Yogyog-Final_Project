import React, { useState } from 'react';

const initialForm = { name: '', email: '', message: '' };
const initialErrors = { name: '', email: '', message: '' };

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState(initialErrors);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const newErrors = { name: '', email: '', message: '' };
    let valid = true;
    if (!form.name.trim()) { newErrors.name = 'Please enter your name.'; valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { newErrors.email = 'Please enter a valid email.'; valid = false; }
    if (!form.message.trim()) { newErrors.message = 'Please enter a message.'; valid = false; }
    setErrors(newErrors);
    return valid;
  };

  const handleChange = e => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
      setTimeout(() => setSubmitted(false), 4000);
    }, 800);
  };

  const inputStyle = {
    width: '100%', background: 'var(--card-bg)',
    border: '0.5px solid var(--border)', borderRadius: '8px',
    padding: '0.65rem 0.85rem', fontSize: '14px', color: 'var(--text-primary)',
    fontFamily: "'DM Sans', sans-serif", outline: 'none', transition: 'border-color 0.2s',
  };

  const links = [
    {
      label: 'ariel.yogyog@email.com', href: 'mailto:ariel.yogyog@email.com',
      icon: <svg width="14" height="14" fill="none" stroke="var(--sage)" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>,
    },
    {
      label: 'github.com/ariel-yogyog', href: '#',
      icon: <svg width="14" height="14" fill="none" stroke="var(--sage)" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>,
    },
    {
      label: 'linkedin.com/in/ariel-yogyog', href: '#',
      icon: <svg width="14" height="14" fill="none" stroke="var(--sage)" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
    },
  ];

  return (
    <section
      id="contact"
      style={{ background: 'var(--cream)', borderTop: '0.5px solid var(--border)', padding: '4rem 0' }}
    >
      <div className="container fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.5rem' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)', fontWeight: 500, marginBottom: '0.4rem' }}>
          Get in touch
        </p>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '2.5rem' }}>
          Contact
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
          {/* Left: info & links */}
          <div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontSize: '14px' }}>
              Whether you have a question, an opportunity, or just want to say hi — I'd love to hear from you.
            </p>
            {links.map(({ label, href, icon }) => (
              <a
                key={label} href={href}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '13px', marginBottom: '0.9rem', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--sage)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-secondary)')}
              >
                <div style={{ width: '32px', height: '32px', background: 'var(--sage-pale)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {icon}
                </div>
                {label}
              </a>
            ))}
          </div>

          {/* Right: form */}
          <div>
            {[
              { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
              { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id} style={{ marginBottom: '1rem' }}>
                <label style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                  {label}
                </label>
                <input
                  type={type} name={id} value={form[id]}
                  onChange={handleChange} placeholder={placeholder}
                  style={{ ...inputStyle, borderColor: errors[id] ? '#C0553A' : 'var(--border)' }}
                  onFocus={e => (e.target.style.borderColor = 'var(--sage)')}
                  onBlur={e => (e.target.style.borderColor = errors[id] ? '#C0553A' : 'var(--border)')}
                />
                {errors[id] && <span style={{ fontSize: '11px', color: '#C0553A', marginTop: '4px', display: 'block' }}>{errors[id]}</span>}
              </div>
            ))}
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Message
              </label>
              <textarea
                name="message" rows={4} value={form.message}
                onChange={handleChange} placeholder="Your message..."
                style={{ ...inputStyle, resize: 'none', borderColor: errors.message ? '#C0553A' : 'var(--border)' }}
                onFocus={e => (e.target.style.borderColor = 'var(--sage)')}
                onBlur={e => (e.target.style.borderColor = errors.message ? '#C0553A' : 'var(--border)')}
              />
              {errors.message && <span style={{ fontSize: '11px', color: '#C0553A', marginTop: '4px', display: 'block' }}>{errors.message}</span>}
            </div>
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                width: '100%', padding: '0.7rem',
                background: loading ? 'var(--sage-light)' : 'var(--sage)',
                color: '#fff', border: 'none', borderRadius: '8px',
                fontSize: '14px', fontWeight: 500, cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s', fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {loading ? 'Sending...' : 'Send message'}
            </button>
            {submitted && (
              <p style={{ fontSize: '13px', color: 'var(--sage)', marginTop: '0.5rem', textAlign: 'center' }}>
                Message sent! I'll get back to you soon.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
