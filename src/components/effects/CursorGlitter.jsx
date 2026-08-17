/* Golden sparkle particles that follow the cursor.
   Lightweight DOM based animation using requestAnimationFrame.
   Particles drift upward, shrink, and fade out. */
/* 
 * Golden sparkle particles that follow the cursor.
 * Lightweight DOM-based animation using requestAnimationFrame.
 * Particles drift upward, shrink, and fade out.
 */
import { useEffect, useRef } from 'react';

/* Max threshold count of concurrent active particles to prevent performance hit */
const MAX_PARTICLES = 18;

/* Array of gold-themed HSL/HEX color shades for diversity */
const COLORS = ['#D4AF37', '#FFD700', '#FFF8DC', '#FFDF00', '#C5A028'];

export default function CursorGlitter() {
  /* Stores array of currently active particle objects */
  const particles = useRef([]);
  
  /* Stores animation frame ID to trigger/cancel frame ticks */
  const frameId = useRef(null);
  
  /* Tracks mouse X and Y coordinates inside document viewport */
  const mouse = useRef({ x: -100, y: -100 });

  /* Register mouse event listeners and handle cleanups */
  useEffect(() => {
    /* Event listener on pointer coordinates movement */
    const onMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
      spawn();
    };

    /* Reset coordinates when mouse pointer leaves the viewport */
    const onLeave = () => {
      mouse.current.x = -100;
      mouse.current.y = -100;
    };

    /* Attach mouse interaction event listeners with passive parameters */
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseleave', onLeave, { passive: true });

    /* Tear down logic: detach events, cancel frames, and purge left-over elements */
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frameId.current);
      particles.current.forEach((p) => p.el.remove());
    };
  }, []);

  /* Instantiates a single gold particle element at the current mouse position */
  function spawn() {
    /* Pick a random gold hue from the color spectrum */
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    
    /* Dynamic width size between 3px and 8px */
    const size = 3 + Math.random() * 5;
    
    /* Dynamically build inline-style particle div element */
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

    /* Construct particle metrics configuration */
    const p = {
      el,
      /* Horizontal drift velocity (left or right) */
      vx: (Math.random() - 0.5) * 3,
      /* Vertical rise velocity (moves upward) */
      vy: -(Math.random() * 2 + 1),
      /* Lifespan normalized index starting at 1 (100% opacity) */
      life: 1,
      /* Decay velocity rate per frame index */
      decay: 0.012 + Math.random() * 0.015,
    };
    particles.current.push(p);

    /* Purge oldest particle if MAX_PARTICLES threshold is exceeded */
    if (particles.current.length > MAX_PARTICLES) {
      const old = particles.current.shift();
      old.el.remove();
    }

    /* Trigger animation rendering loop if not already running */
    if (!frameId.current) frameId.current = requestAnimationFrame(tick);
  }

  /* Calculations loop for velocities, coordinates, size, and opacity */
  function tick() {
    const active = [];
    
    for (const p of particles.current) {
      /* Update transform position offset & scaling corresponding to particle life index */
      p.el.style.transform = `translate(${p.vx * 8}px, ${p.vy * 8}px) scale(${p.life})`;
      
      /* Apply minor gravity deceleration */
      p.vy += 0.04;
      
      /* Deduct particle life decay index */
      p.life -= p.decay;
      
      /* Update DOM node visibility */
      p.el.style.opacity = Math.max(0, p.life);
      
      /* Accumulate active elements or garbage collect expired DOM elements */
      if (p.life > 0) active.push(p);
      else p.el.remove();
    }

    particles.current = active;

    /* Recurse drawing loop if active elements are left, otherwise halt loops */
    if (active.length) {
      frameId.current = requestAnimationFrame(tick);
    } else {
      frameId.current = null;
    }
  }

  return null;
}

