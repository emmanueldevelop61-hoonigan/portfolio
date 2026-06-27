import React, { useEffect, useState } from 'react';
import axios from 'axios';

const fallbackSkills = {
  frontend: [
    { name: 'React', proficiency: 90 },
    { name: 'JavaScript', proficiency: 88 },
    { name: 'HTML & CSS', proficiency: 95 },
    { name: 'Three.js', proficiency: 70 },
  ],
  backend: [
    { name: 'Node.js', proficiency: 85 },
    { name: 'Express.js', proficiency: 83 },
    { name: 'REST APIs', proficiency: 87 },
    { name: 'Python', proficiency: 75 },
  ],
  database: [
    { name: 'MySQL', proficiency: 82 },
  ],
  tools: [
    { name: 'Git & GitHub', proficiency: 88 },
    { name: 'VS Code', proficiency: 95 },
    { name: 'Docker', proficiency: 65 },
  ],
};

const categoryColors = {
  frontend: 'var(--accent-bright)',
  backend:  'var(--accent)',
  database: '#9090c8',
  tools:    'var(--grey-300)',
};

const SkillBar = ({ name, proficiency, color }) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(proficiency), 300);
    return () => clearTimeout(t);
  }, [proficiency]);

  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
        <span style={{ fontSize: '0.9rem', color: 'var(--grey-100)' }}>{name}</span>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '0.7rem',
          color,
          letterSpacing: '0.05em',
        }}>{proficiency}%</span>
      </div>
      <div style={{
        width: '100%', height: '3px',
        background: 'var(--grey-700)',
        borderRadius: '2px', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, var(--grey-500))`,
          borderRadius: '2px',
          transition: 'width 1.2s cubic-bezier(0.16,1,0.3,1)',
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
    </div>
  );
};

const Skills = () => {
  const [skills, setSkills] = useState(null);
  const [activeTab, setActiveTab] = useState('frontend');

  useEffect(() => {
    axios.get('/api/skills')
      .then(res => setSkills(res.data))
      .catch(() => setSkills(fallbackSkills));
  }, []);

  const data = skills || fallbackSkills;
  const tabs = Object.keys(data);

  return (
    <section id="skills" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <span className="section-label">// what i wield</span>
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="divider" />
        <p className="section-subtitle">
          A curated toolkit built through real projects, continuous learning, and a love for clean code.
        </p>

        {/* Tab buttons */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2.5rem', flexWrap: 'wrap' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: activeTab === tab ? 'var(--accent)' : 'transparent',
                border: `1px solid ${activeTab === tab ? 'var(--accent)' : 'rgba(139,163,184,0.2)'}`,
                color: activeTab === tab ? 'var(--grey-950)' : 'var(--grey-300)',
                padding: '0.5rem 1.25rem',
                borderRadius: '4px',
                cursor: 'pointer',
                fontFamily: 'var(--font-display)',
                fontSize: '0.65rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                fontWeight: activeTab === tab ? 700 : 400,
                transition: 'all 0.3s',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Skills for active tab */}
        <div className="glass-card" style={{ padding: '2.5rem' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '0 3rem',
          }}>
            {(data[activeTab] || []).map(skill => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                proficiency={skill.proficiency}
                color={categoryColors[activeTab]}
              />
            ))}
          </div>
        </div>

        {/* Tech logos row */}
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: '1rem',
          justifyContent: 'center', marginTop: '3rem',
        }}>
          {['React', 'Node.js', 'Express', 'MySQL', 'JavaScript', 'Python', 'Git', 'VS Code', 'Three.js'].map(t => (
            <span key={t} style={{
              padding: '0.4rem 1rem',
              background: 'rgba(139,163,184,0.06)',
              border: '1px solid rgba(139,163,184,0.12)',
              borderRadius: '100px',
              fontSize: '0.78rem',
              color: 'var(--grey-300)',
              letterSpacing: '0.05em',
            }}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
