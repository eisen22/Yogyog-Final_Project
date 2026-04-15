import React from 'react';

const experienceData = [
  {
    role: 'Web Development Project — Portfolio & Lab Exercises',
    org: 'IT Coursework · Academic Project',
    period: '2024 – Present',
    desc: 'Built and maintained various academic web projects using HTML, CSS, JavaScript, and React. Applied responsive design principles and version control through GitHub.',
  },
  {
    role: 'Network Configuration & Simulation Labs',
    org: 'Cisco Packet Tracer · Academic',
    period: '2023 – Present',
    desc: 'Designed and simulated network topologies using Cisco Packet Tracer. Configured routers, switches, VLANs, and basic firewall rules in lab environments.',
  },
  {
    role: 'On-the-Job Training (OJT)',
    org: 'IT Department · Local Organization',
    period: '2027',
    desc: 'Assisted the IT team with hardware maintenance, network troubleshooting, and basic system administration tasks. Gained hands-on experience in a professional IT environment.',
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      style={{ background: 'var(--cream)', borderTop: '0.5px solid var(--border)', borderBottom: '0.5px solid var(--border)', padding: '4rem 0' }}
    >
      <div className="container fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.5rem' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)', fontWeight: 500, marginBottom: '0.4rem' }}>
          What I've done
        </p>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '2.5rem' }}>
          Experience
        </h2>

        <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
          {/* Vertical timeline line */}
          <div style={{
            position: 'absolute', left: 0, top: '8px', bottom: '8px',
            width: '0.5px', background: 'var(--border)',
          }} />

          {experienceData.map((item, i) => (
            <div key={i} style={{ position: 'relative', marginBottom: '2rem' }}>
              {/* Dot */}
              <div style={{
                position: 'absolute', left: '-1.5rem', top: '6px',
                width: '8px', height: '8px', borderRadius: '50%',
                background: 'var(--sage-light)', border: '2px solid var(--sage)',
                transform: 'translateX(-3.75px)',
              }} />
              <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem', color: 'var(--text-primary)' }}>{item.role}</div>
              <div style={{ fontSize: '13px', color: 'var(--sage)', marginTop: '3px', fontWeight: 500 }}>{item.org}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{item.period}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '0.6rem' }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
