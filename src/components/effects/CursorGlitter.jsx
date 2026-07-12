/* Golden sparkle particles that follow the cursor.
   Lightweight DOM based animation using requestAnimationFrame.
   Particles drift upward, shrink, and fade out. */
import { useEffect, useRef } from 'react';

const MAX_PARTICLES = 18;
const COLORS = ['#D4AF37', '#FFD700', '#FFF8DC', '#FFDF00', '#C5A028'];

export default function CursorGlitter() {
  const particles = useRef([]);
  const frameId = useRef(null);
  const mouse = useRef({ x: -100, y: -100 });

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      spawn();
    };
    const onLeave = () => {
      mouse.current.x = -100;
      mouse.current.y = -100;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frameId.current);
      particles.current.forEach((p) => p.el.remove());
    };
  }, []);

  function spawn() {
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    const size = 3 + Math.random() * 5;
    const el = document.createElement('div');
    el.style.cssText = `
      position:fixed;pointer-events:none;z-index:9999;
      width:${size}px;height:${size}px;
      background:${color};
      border-radius:50%;
      left:${mouse.current.x}px;top:${mouse.current.y}px;
      box-shadow:0 0 ${size * 2}px ${color};
      opacity:1;
      transition:opacity 0.8s ease, transform 0.8s ease;
      will-change:transform,opacity;
    `;
    document.body.appendChild(el);

    const p = {
      el,
      vx: (Math.random() - 0.5) * 3,
      vy: -(Math.random() * 2 + 1),
      life: 1,
      decay: 0.012 + Math.random() * 0.015,
    };
    particles.current.push(p);
    if (particles.current.length > MAX_PARTICLES) {
      const old = particles.current.shift();
      old.el.remove();
    }
    if (!frameId.current) frameId.current = requestAnimationFrame(tick);
  }

  function tick() {
    const active = [];
    for (const p of particles.current) {
      p.el.style.transform = `translate(${p.vx * 8}px, ${p.vy * 8}px) scale(${p.life})`;
      p.vy += 0.04;
      p.life -= p.decay;
      p.el.style.opacity = Math.max(0, p.life);
      if (p.life > 0) active.push(p);
      else p.el.remove();
    }
    particles.current = active;
    if (active.length) {
      frameId.current = requestAnimationFrame(tick);
    } else {
      frameId.current = null;
    }
  }

  return null;
}
