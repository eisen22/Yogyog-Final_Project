import React from 'react';

const AboutMe = () => {
  return (
    <section
      id="about"
      style={{ background: 'var(--cream)', borderTop: '0.5px solid var(--border)', borderBottom: '0.5px solid var(--border)', padding: '4rem 0' }}
    >
      <div className="container fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.5rem' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)', fontWeight: 500, marginBottom: '0.4rem' }}>
          Who I am
        </p>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '2.5rem' }}>
          About me
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'start' }}>
          {/* Left: avatar + meta */}
          <div>
            <div style={{
              width: '120px', height: '120px', borderRadius: '50%',
              background: 'var(--sage-pale)', border: '2px solid var(--sage-light)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--sage)',
            }}>
              ADY
            </div>
            <div style={{ marginTop: '1.5rem' }}>
              {[
                { label: 'Full name', value: 'Ariel Dontogan Yogyog Jr.' },
                { label: 'Major', value: 'Network Security' },
                { label: 'Based in', value: 'Philippines' },
                { label: 'Status', value: 'Open to opportunities' },
              ].map(({ label, value }) => (
                <div key={label} style={{ display: 'flex', flexDirection: 'column', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: description */}
          <div>
            {[
              "I'm an Information Technology student specializing in Network Security, driven by a curiosity for how systems communicate and a determination to keep them safe.",
              "My academic journey has introduced me to a wide range of topics from network protocols and ethical hacking to web development and system administration. I enjoy building projects that solve real problems and apply security-first thinking.",
              "Outside of coursework, I'm constantly exploring new tools, reading about cybersecurity trends, and honing both my technical and analytical skills.",
            ].map((text, i) => (
              <p key={i} style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>{text}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
