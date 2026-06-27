import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const StarCanvas = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    const W = window.innerWidth;
    const H = window.innerHeight;

    // Scene
    const scene    = new THREE.Scene();
    const camera   = new THREE.PerspectiveCamera(75, W / H, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    renderer.setSize(W, H);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    camera.position.z = 3;

    // ── Stars ────────────────────────────────────────────────────────────────
    const starCount = 6000;
    const positions = new Float32Array(starCount * 3);
    const colors    = new Float32Array(starCount * 3);
    const sizes     = new Float32Array(starCount);

    const palette = [
      new THREE.Color(0xffffff),   // white
      new THREE.Color(0xb0c8e0),   // ice blue-grey
      new THREE.Color(0x8ba3b8),   // steel grey
      new THREE.Color(0xd0d8e8),   // silver
      new THREE.Color(0xa090c0),   // faint purple
    ];

    for (let i = 0; i < starCount; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 200;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 200;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3]     = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      sizes[i] = Math.random() * 2 + 0.3;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    starGeo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
    starGeo.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

    const starMat = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      sizeAttenuation: true,
    });

    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // ── Nebula (large soft spheres) ───────────────────────────────────────
    const makeNebula = (color, x, y, z, r) => {
      const geo = new THREE.SphereGeometry(r, 16, 16);
      const mat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.04,
        side: THREE.BackSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      scene.add(mesh);
      return mesh;
    };

    makeNebula(0x3a2a5c, -20, 10, -50, 40);   // purple
    makeNebula(0x1a3a5c, 20, -10, -60, 35);   // deep blue
    makeNebula(0x2a2a3c, 0,  0,  -40, 30);    // dark grey

    // ── Shooting star ────────────────────────────────────────────────────
    let shootTimer = 0;
    const shootGeo = new THREE.BufferGeometry();
    const shootPos = new Float32Array(6);
    shootGeo.setAttribute('position', new THREE.BufferAttribute(shootPos, 3));
    const shootMat = new THREE.LineBasicMaterial({ color: 0xd0e0f0, transparent: true, opacity: 0 });
    const shoot = new THREE.Line(shootGeo, shootMat);
    scene.add(shoot);

    let sx = 0, sy = 0, sz = 0, sdx = 0, sdy = 0;
    let shooting = false, shootProgress = 0;

    const startShoot = () => {
      sx = (Math.random() - 0.5) * 100;
      sy = (Math.random() * 40) + 20;
      sz = (Math.random() - 0.5) * 30 - 20;
      sdx = (Math.random() - 0.5) * 0.3;
      sdy = -(Math.random() * 0.15 + 0.08);
      shooting = true;
      shootProgress = 0;
      shootMat.opacity = 0.9;
    };

    // Mouse parallax
    let mouseX = 0, mouseY = 0;
    const onMouse = (e) => {
      mouseX = (e.clientX / window.innerWidth  - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    // Scroll-based warp
    let scrollY = 0;
    const onScroll = () => { scrollY = window.scrollY; };
    window.addEventListener('scroll', onScroll);

    // Resize
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    // ── Animation loop ────────────────────────────────────────────────────
    let frame;
    const clock = new THREE.Clock();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Slow rotation of star field
      stars.rotation.y = t * 0.015;
      stars.rotation.x = t * 0.005;

      // Parallax from mouse
      camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 1.0 - camera.position.y) * 0.02;

      // Scroll warp — camera moves forward into the stars
      camera.position.z = 3 - scrollY * 0.005;

      // Shooting star
      shootTimer += clock.getDelta();
      if (!shooting && Math.random() < 0.003) startShoot();

      if (shooting) {
        shootProgress += 0.6;
        const len = 8;
        shootPos[0] = sx + sdx * shootProgress;
        shootPos[1] = sy + sdy * shootProgress;
        shootPos[2] = sz;
        shootPos[3] = sx + sdx * (shootProgress - len);
        shootPos[4] = sy + sdy * (shootProgress - len);
        shootPos[5] = sz;
        shootGeo.attributes.position.needsUpdate = true;
        shootMat.opacity = Math.max(0, 0.9 - shootProgress / 60);
        if (shootProgress > 70) shooting = false;
      }

      // Subtle size pulse on stars
      starMat.size = 0.12 + Math.sin(t * 0.5) * 0.01;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
};

export default StarCanvas;
