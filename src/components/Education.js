import React from 'react';

const educationData = [
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Major in Network Security',
    period: '2023 – Present · Philippines',
    desc: 'Studying core IT disciplines including networking, cybersecurity, systems administration, and software development. Coursework includes Web Development, Data Structures, Network Security, and Operating Systems.',
  },
  {
    degree: 'Senior High School — ICT Track',
    school: 'Technical-Vocational-Livelihood (TVL)',
    period: '2020 – 2022',
    desc: 'Completed technical strand with a focus on computer hardware servicing and basic programming. Developed early interest in networking and information systems.',
  },
];

const Education = () => {
  return (
    <section id="education" style={{ background: 'var(--bg)', padding: '4rem 0' }}>
      <div className="container fade-in" style={{ maxWidth: '760px', margin: '0 auto', padding: '0 1.5rem' }}>
        <p style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sage)', fontWeight: 500, marginBottom: '0.4rem' }}>
          Academic background
        </p>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '2rem', color: 'var(--text-primary)', marginBottom: '2.5rem' }}>
          Education
        </h2>

        {educationData.map((item, i) => (
          <div
            key={i}
            style={{
              background: 'var(--card-bg)', border: '0.5px solid var(--border)',
              borderRadius: '12px', padding: '1.5rem', marginBottom: '1rem',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--sage-light)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
          >
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.05rem', color: 'var(--text-primary)' }}>{item.degree}</div>
            <div style={{ fontSize: '13px', color: 'var(--sage)', marginTop: '4px', fontWeight: 500 }}>{item.school}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px', letterSpacing: '0.02em' }}>{item.period}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '0.75rem' }}>{item.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
