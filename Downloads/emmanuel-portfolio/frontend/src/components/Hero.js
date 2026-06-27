import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const titleRef   = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef     = useRef(null);
  const scanRef    = useRef(null);

  useEffect(() => {
    // Staggered entrance animation
    const els = [titleRef.current, subtitleRef.current, ctaRef.current];
    els.forEach((el, i) => {
      if (!el) return;
      el.style.opacity = '0';
      el.style.transform = 'translateY(40px)';
      setTimeout(() => {
        el.style.transition = 'opacity 1s cubic-bezier(0.16,1,0.3,1), transform 1s cubic-bezier(0.16,1,0.3,1)';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 1900 + i * 200);
    });

    // Scanline animation
    if (scanRef.current) {
      let pos = -100;
      const scan = setInterval(() => {
        pos += 0.5;
        if (pos > 100) pos = -100;
        if (scanRef.current) scanRef.current.style.top = pos + '%';
      }, 16);
      return () => clearInterval(scan);
    }
  }, []);

  const scrollToAbout = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      zIndex: 1,
      textAlign: 'center',
      padding: '0 2rem',
      overflow: 'hidden',
    }}>
      {/* Scan line effect */}
      <div ref={scanRef} style={{
        position: 'absolute',
        left: 0, right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(139,163,184,0.15), transparent)',
        pointerEvents: 'none',
        zIndex: 2,
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(139,163,184,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(139,163,184,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Corner brackets */}
      {['top-left','top-right','bottom-left','bottom-right'].map(pos => {
        const [v, h] = pos.split('-');
        return (
          <div key={pos} style={{
            position: 'absolute',
            [v]: '2rem', [h]: '2rem',
            width: '30px', height: '30px',
            borderTop: v === 'top' ? '1px solid var(--accent)' : 'none',
            borderBottom: v === 'bottom' ? '1px solid var(--accent)' : 'none',
            borderLeft: h === 'left' ? '1px solid var(--accent)' : 'none',
            borderRight: h === 'right' ? '1px solid var(--accent)' : 'none',
            opacity: 0.4,
          }} />
        );
      })}

      {/* Label */}
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.65rem',
        letterSpacing: '0.4em',
        color: 'var(--accent)',
        textTransform: 'uppercase',
        marginBottom: '1.5rem',
        opacity: 0,
        animation: 'fadeIn 1s ease 2.1s both',
      }}>
        Full-Stack Developer
      </span>

      {/* Main title */}
      <h1 ref={titleRef} style={{
        background: 'linear-gradient(135deg, #f8f8f8 0%, var(--grey-200) 50%, var(--accent) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '0.25rem',
        lineHeight: 1.05,
      }}>
        Emmanuel
      </h1>
      <h1 ref={subtitleRef} style={{
        background: 'linear-gradient(135deg, var(--accent-bright) 0%, var(--grey-300) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        marginBottom: '2rem',
        lineHeight: 1.05,
      }}>
        Kiprop
      </h1>

      {/* Description */}
      <p style={{
        color: 'var(--grey-300)',
        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
        maxWidth: '540px',
        lineHeight: 1.8,
        marginBottom: '3rem',
        opacity: 0,
        animation: 'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 2.3s both',
      }}>
        Crafting immersive digital experiences at the intersection of
        design and engineering. React · Node.js · MySQL.
      </p>

      {/* CTAs */}
      <div ref={ctaRef} style={{
        display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center',
      }}>
        <button className="btn btn-primary" onClick={scrollToProjects}>
          View Projects
          <span>→</span>
        </button>
        <button className="btn btn-outline" onClick={scrollToAbout}>
          About Me
        </button>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem',
        opacity: 0,
        animation: 'fadeIn 1s ease 3s both',
      }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.55rem',
          letterSpacing: '0.3em',
          color: 'var(--grey-500)',
          textTransform: 'uppercase',
        }}>Scroll</span>
        <div style={{
          width: '1px',
          height: '50px',
          background: 'linear-gradient(to bottom, var(--accent), transparent)',
          animation: 'pulse-glow 2s ease infinite',
        }} />
      </div>
    </section>
  );
};

export default Hero;
