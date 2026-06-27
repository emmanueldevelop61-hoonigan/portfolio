import React from 'react';

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Built' },
  { value: '10+', label: 'Technologies' },
  { value: '100%', label: 'Passion for Code' },
];

const About = () => {
  return (
    <section id="about" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <span className="section-label">// who i am</span>
        <h2 className="section-title">About Me</h2>
        <div className="divider" />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Text */}
          <div>
            <p style={{ color: 'var(--grey-200)', lineHeight: 1.9, marginBottom: '1.5rem', fontSize: '1.05rem' }}>
              Hi, I'm <strong style={{ color: 'var(--accent-bright)' }}>Emmanuel Kiprop</strong> — a passionate
              Full-Stack Developer based in Kenya with a strong drive to build clean,
              performant, and visually compelling web applications.
            </p>
            <p style={{ color: 'var(--grey-300)', lineHeight: 1.9, marginBottom: '1.5rem' }}>
              I specialize in the JavaScript ecosystem — crafting interactive frontends
              with <strong style={{ color: 'var(--grey-100)' }}>React</strong> and powering them with
              scalable <strong style={{ color: 'var(--grey-100)' }}>Node.js / Express</strong> backends,
              backed by <strong style={{ color: 'var(--grey-100)' }}>MySQL</strong> databases.
            </p>
            <p style={{ color: 'var(--grey-300)', lineHeight: 1.9, marginBottom: '2.5rem' }}>
              I'm drawn to problems where thoughtful architecture meets bold design.
              Whether it's a real-time dashboard or a cinematic landing page,
              I bring both engineering rigour and creative vision to the table.
            </p>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a
                href="mailto:emmanuelmkiprop@gmail.com"
                className="btn btn-primary"
              >
                Get in Touch
              </a>
              <a
                href="/emmanuel-kiprop-cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Stats grid */}
          <div>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '1.5rem',
            }}>
              {stats.map(({ value, label }) => (
                <div key={label} className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.2rem',
                    fontWeight: 900,
                    color: 'var(--accent-bright)',
                    marginBottom: '0.4rem',
                    lineHeight: 1,
                  }}>
                    {value}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    color: 'var(--grey-400)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-display)',
                  }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick facts */}
            <div className="glass-card" style={{ marginTop: '1.5rem', padding: '1.75rem' }}>
              {[
                ['📍', 'Location', 'Kenya'],
                ['🎓', 'Degree',   'Computer Science'],
                ['💼', 'Status',   'Open to Work'],
                ['🌐', 'Languages','JavaScript, Python, SQL'],
              ].map(([icon, key, val]) => (
                <div key={key} style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.6rem 0',
                  borderBottom: '1px solid rgba(139,163,184,0.08)',
                  fontSize: '0.9rem',
                }}>
                  <span style={{ color: 'var(--grey-400)' }}>{icon} {key}</span>
                  <span style={{ color: 'var(--grey-100)', fontWeight: 500 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
