import React from 'react';

const skillsData = [
  { group: 'Networking', tags: ['TCP/IP', 'VLAN', 'Routing', 'Cisco Packet Tracer', 'Subnetting'] },
  { group: 'Security', tags: ['Network Security', 'Firewalls', 'Ethical Hacking', 'Cryptography'] },
  { group: 'Web Development', tags: ['HTML & CSS', 'JavaScript', 'React', 'Tailwind CSS'] },
  { group: 'Tools & Systems', tags: ['Linux', 'Windows Server', 'Git & GitHub', 'VS Code'] },
  { group: 'Programming', tags: ['Python', 'Java (basics)', 'SQL', 'Bash'] },
  { group: 'Soft Skills', tags: ['Analytical thinking', 'Problem-solving', 'Team collaboration'] },
];

const Skills = () => {
  return (
    <section id="skills" style={{ background: 'var(--bg)', padding: '4rem 0' }}>
      <div className="container fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.5rem' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)', fontWeight: 500, marginBottom: '0.4rem' }}>
          What I know
        </p>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '2.5rem' }}>
          Skills
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
          {skillsData.map(({ group, tags }) => (
            <div
              key={group}
              style={{
                background: 'var(--card-bg)', border: '0.5px solid var(--border)',
                borderRadius: '12px', padding: '1.25rem',
              }}
            >
              <div style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--sage)', fontWeight: 500, marginBottom: '0.75rem' }}>
                {group}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      background: 'var(--tag-bg)', color: 'var(--tag-text)',
                      fontSize: '12px', padding: '4px 10px', borderRadius: '20px',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
