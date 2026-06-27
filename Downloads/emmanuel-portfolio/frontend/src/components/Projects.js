import React, { useEffect, useState } from 'react';
import axios from 'axios';

const fallback = [
  {
    id: 1, title: 'E-Commerce Platform',
    description: 'Full-stack online store with cart, auth, and Stripe payments. Built with React and Node.js.',
    tech_stack: ['React','Node.js','MySQL','Express','Stripe'],
    github_url: 'https://github.com/emmanuekiprop',
    live_url: null, featured: true,
  },
  {
    id: 2, title: 'Task Manager App',
    description: 'Collaborative task management system with real-time updates, role-based access, and deadline tracking.',
    tech_stack: ['React','Express','MySQL','Socket.io'],
    github_url: 'https://github.com/emmanuekiprop',
    live_url: null, featured: true,
  },
  {
    id: 3, title: 'Portfolio API',
    description: 'RESTful API powering this portfolio with dynamic project and message management.',
    tech_stack: ['Node.js','Express','MySQL'],
    github_url: 'https://github.com/emmanuekiprop',
    live_url: null, featured: false,
  },
];

const ProjectCard = ({ project, index }) => {
  const stack = Array.isArray(project.tech_stack)
    ? project.tech_stack
    : JSON.parse(project.tech_stack || '[]');

  return (
    <div
      className="glass-card"
      style={{
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        animationDelay: `${index * 0.1}s`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Featured badge */}
      {project.featured && (
        <span style={{
          position: 'absolute', top: '1rem', right: '1rem',
          fontFamily: 'var(--font-display)',
          fontSize: '0.55rem', letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--accent)', padding: '0.25rem 0.6rem',
          border: '1px solid var(--accent-dim)',
          borderRadius: '100px',
        }}>Featured</span>
      )}

      {/* Project number */}
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.65rem',
        color: 'var(--grey-600)',
        letterSpacing: '0.2em',
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <h3 style={{ color: 'var(--grey-50)', fontSize: '1.2rem' }}>{project.title}</h3>

      <p style={{ color: 'var(--grey-300)', lineHeight: 1.7, fontSize: '0.9rem', flex: 1 }}>
        {project.description}
      </p>

      {/* Tech stack */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {stack.map(tech => (
          <span key={tech} style={{
            fontSize: '0.7rem',
            padding: '0.25rem 0.6rem',
            background: 'rgba(139,163,184,0.08)',
            border: '1px solid rgba(139,163,184,0.15)',
            borderRadius: '4px',
            color: 'var(--accent)',
            fontFamily: 'var(--font-display)',
            letterSpacing: '0.05em',
          }}>{tech}</span>
        ))}
      </div>

      {/* Links */}
      <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
        {project.github_url && (
          <a href={project.github_url} target="_blank" rel="noopener noreferrer"
            style={{
              fontSize: '0.75rem', color: 'var(--grey-300)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.1em',
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-bright)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--grey-300)'}
          >
            ⌥ GitHub
          </a>
        )}
        {project.live_url && (
          <a href={project.live_url} target="_blank" rel="noopener noreferrer"
            style={{
              fontSize: '0.75rem', color: 'var(--grey-300)',
              fontFamily: 'var(--font-display)',
              letterSpacing: '0.1em',
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              transition: 'color 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-bright)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--grey-300)'}
          >
            ↗ Live Demo
          </a>
        )}
      </div>
    </div>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading]   = useState(true);

  useEffect(() => {
    axios.get('/api/projects')
      .then(res => { setProjects(res.data); setLoading(false); })
      .catch(() => { setProjects(fallback); setLoading(false); });
  }, []);

  return (
    <section id="projects" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <span className="section-label">// what i've built</span>
        <h2 className="section-title">Projects</h2>
        <div className="divider" />
        <p className="section-subtitle">
          A selection of work I'm proud of — real problems solved with clean, maintainable code.
        </p>

        {loading ? (
          <div style={{ textAlign: 'center', color: 'var(--grey-500)', padding: '4rem' }}>
            Loading projects...
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <a
            href="https://github.com/emmanuekiprop"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            View All on GitHub →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
