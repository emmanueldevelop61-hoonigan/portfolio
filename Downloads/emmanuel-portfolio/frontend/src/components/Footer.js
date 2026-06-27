import React from 'react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      position: 'relative', zIndex: 1,
      borderTop: '1px solid rgba(139,163,184,0.1)',
      padding: '2.5rem 2rem',
      textAlign: 'center',
    }}>
      <div className="container">
        <div style={{ marginBottom: '1.25rem' }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.1rem',
            color: 'var(--accent-bright)',
            letterSpacing: '0.15em',
            fontWeight: 700,
          }}>
            EK<span style={{ color: 'var(--grey-500)', fontWeight: 300 }}>.dev</span>
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {[
            { label: 'GitHub', href: 'https://github.com/emmanuekiprop' },
            { label: 'Email',  href: 'mailto:emmanuelmkiprop@gmail.com' },
          ].map(({ label, href }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.65rem', letterSpacing: '0.2em',
                textTransform: 'uppercase', color: 'var(--grey-400)',
                transition: 'color 0.3s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent-bright)'}
              onMouseLeave={e => e.target.style.color = 'var(--grey-400)'}
            >
              {label}
            </a>
          ))}
        </div>

        <p style={{ color: 'var(--grey-600)', fontSize: '0.8rem' }}>
          © {year} Emmanuel Kiprop. Built with React · Node.js · MySQL.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
