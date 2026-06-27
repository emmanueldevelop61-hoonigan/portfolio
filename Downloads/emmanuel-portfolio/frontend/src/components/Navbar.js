import React, { useState, useEffect } from 'react';

const navLinks = [
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);
  const [active, setActive]     = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setActive(href);
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: '1.25rem 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(5,5,10,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(139,163,184,0.1)' : 'none',
      transition: 'all 0.4s ease',
    }}>
      {/* Logo */}
      <a href="#hero" onClick={() => scrollTo('#hero')} style={{
        fontFamily: 'var(--font-display)',
        fontSize: '1.1rem',
        letterSpacing: '0.15em',
        color: 'var(--accent-bright)',
        fontWeight: 700,
      }}>
        EK<span style={{ color: 'var(--grey-400)', fontWeight: 300 }}>.dev</span>
      </a>

      {/* Desktop links */}
      <ul style={{
        display: 'flex', gap: '2.5rem', listStyle: 'none',
        alignItems: 'center',
      }} className="nav-desktop">
        {navLinks.map(({ label, href }) => (
          <li key={href}>
            <button onClick={() => scrollTo(href)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem', letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: active === href ? 'var(--accent-bright)' : 'var(--grey-300)',
              transition: 'color 0.3s',
              padding: '0.25rem 0',
              borderBottom: active === href ? '1px solid var(--accent)' : '1px solid transparent',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--accent-bright)'}
            onMouseLeave={e => e.target.style.color = active === href ? 'var(--accent-bright)' : 'var(--grey-300)'}
            >
              {label}
            </button>
          </li>
        ))}
        <li>
          <a href="#contact" onClick={() => scrollTo('#contact')} className="btn btn-outline"
            style={{ fontSize: '0.65rem', padding: '0.5rem 1.25rem' }}>
            Hire Me
          </a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          display: 'none', background: 'none', border: 'none',
          cursor: 'pointer', flexDirection: 'column', gap: '5px',
        }}
        className="hamburger"
        aria-label="Menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '24px', height: '1.5px',
            background: 'var(--grey-200)',
            transform: open && i === 0 ? 'rotate(45deg) translate(4px,4px)'
                      : open && i === 2 ? 'rotate(-45deg) translate(4px,-4px)'
                      : 'none',
            opacity: open && i === 1 ? 0 : 1,
            transition: 'all 0.3s',
          }} />
        ))}
      </button>

      {/* Mobile menu */}
      {open && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'rgba(5,5,10,0.97)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(139,163,184,0.1)',
          padding: '1.5rem 2rem',
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
        }}>
          {navLinks.map(({ label, href }) => (
            <button key={href} onClick={() => scrollTo(href)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-display)', fontSize: '0.8rem',
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--grey-200)', textAlign: 'left',
            }}>
              {label}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
