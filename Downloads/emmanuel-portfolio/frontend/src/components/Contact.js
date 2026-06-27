import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await axios.post('/api/contact', form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.response?.data?.error || 'Something went wrong. Please try again.');
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1.2rem',
    background: 'rgba(20,20,30,0.6)',
    border: '1px solid rgba(139,163,184,0.15)',
    borderRadius: '8px',
    color: 'var(--grey-100)',
    fontSize: '0.95rem',
    fontFamily: 'var(--font-body)',
    outline: 'none',
    transition: 'border-color 0.3s, box-shadow 0.3s',
    backdropFilter: 'blur(8px)',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontSize: '0.7rem',
    letterSpacing: '0.2em',
    textTransform: 'uppercase',
    color: 'var(--grey-400)',
    fontFamily: 'var(--font-display)',
  };

  return (
    <section id="contact" className="section" style={{ position: 'relative', zIndex: 1 }}>
      <div className="container">
        <span className="section-label">// get in touch</span>
        <h2 className="section-title">Contact Me</h2>
        <div className="divider" />
        <p className="section-subtitle">
          Have a project in mind or just want to connect? My inbox is always open.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Contact info */}
          <div>
            {[
              { icon: '📧', label: 'Email', value: 'ruttoemmanuel62@gmail.com', href: 'mailto:ruttoemmanuel62@gmail.com' },
              { icon: '💬', label: 'WhatsApp', value: '+254 110 633 066', href: 'https://wa.me/254110633066' },
              { icon: '💼', label: 'GitHub', value: 'github.com/emmanuekiprop', href: 'https://github.com/emmanuekiprop' },
              { icon: '📍', label: 'Location', value: 'Kenya', href: null },
              { icon: '⏰', label: 'Response Time', value: 'Within 24 hours', href: null },
            ].map(({ icon, label, value, href }) => (
              <div key={label} className="glass-card" style={{
                padding: '1.25rem 1.5rem',
                marginBottom: '1rem',
                display: 'flex', alignItems: 'center', gap: '1rem',
              }}>
                <span style={{ fontSize: '1.4rem' }}>{icon}</span>
                <div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--grey-500)', letterSpacing: '0.2em', textTransform: 'uppercase', fontFamily: 'var(--font-display)', marginBottom: '0.2rem' }}>{label}</div>
                  {href
                    ? <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', fontSize: '0.95rem' }}>{value}</a>
                    : <span style={{ color: 'var(--grey-100)', fontSize: '0.95rem' }}>{value}</span>
                  }
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✓</div>
                <h3 style={{ color: 'var(--accent-bright)', marginBottom: '0.75rem' }}>Message Sent!</h3>
                <p style={{ color: 'var(--grey-300)' }}>Thank you for reaching out. I'll get back to you soon.</p>
                <button className="btn btn-outline" style={{ marginTop: '1.5rem' }} onClick={() => setStatus('idle')}>
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={labelStyle}>Name *</label>
                    <input name="name" value={form.name} onChange={onChange} required
                      placeholder="Emmanuel Kiprop" style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 16px var(--accent-glow)'; }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(139,163,184,0.15)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={onChange} required
                      placeholder="you@example.com" style={inputStyle}
                      onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 16px var(--accent-glow)'; }}
                      onBlur={e => { e.target.style.borderColor = 'rgba(139,163,184,0.15)'; e.target.style.boxShadow = 'none'; }}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Subject</label>
                  <input name="subject" value={form.subject} onChange={onChange}
                    placeholder="Project collaboration, job opportunity..." style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 16px var(--accent-glow)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(139,163,184,0.15)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Message *</label>
                  <textarea name="message" value={form.message} onChange={onChange} required
                    rows={6} placeholder="Tell me about your project or idea..."
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '140px' }}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 16px var(--accent-glow)'; }}
                    onBlur={e => { e.target.style.borderColor = 'rgba(139,163,184,0.15)'; e.target.style.boxShadow = 'none'; }}
                  />
                </div>

                {status === 'error' && (
                  <p style={{ color: '#e08080', fontSize: '0.85rem' }}>{errorMsg}</p>
                )}

                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}
                  style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}>
                  {status === 'sending' ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
