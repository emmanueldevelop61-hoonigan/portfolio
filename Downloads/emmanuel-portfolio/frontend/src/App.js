import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/global.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import StarCanvas from './components/StarCanvas';

function App() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // Custom cursor tracking
  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px';
        cursorRef.current.style.top  = e.clientY + 'px';
      }
      setTimeout(() => {
        if (followerRef.current) {
          followerRef.current.style.left = e.clientX + 'px';
          followerRef.current.style.top  = e.clientY + 'px';
        }
      }, 80);
    };

    const addHover = () => cursorRef.current?.classList.add('hover');
    const removeHover = () => cursorRef.current?.classList.remove('hover');

    window.addEventListener('mousemove', move);
    document.querySelectorAll('a,button').forEach(el => {
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });

    return () => window.removeEventListener('mousemove', move);
  }, []);

  // Loading screen
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <Router>
      {/* Loading Screen */}
      <div className={`loader ${loaded ? 'hidden' : ''}`}>
        <div className="loader-ring" />
        <p style={{ marginTop: '1.5rem', color: 'var(--grey-400)', fontFamily: 'var(--font-display)', fontSize: '0.7rem', letterSpacing: '0.3em' }}>
          INITIALIZING...
        </p>
      </div>

      {/* Custom cursor */}
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-follower" ref={followerRef} />

      {/* 3D Star Background — renders on every page */}
      <StarCanvas />

      <Navbar />

      <Routes>
        <Route path="/" element={
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
        } />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
