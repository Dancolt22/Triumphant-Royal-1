/* 
 * Custom Hook: useScrollToTop
 * Tracks the page scroll coordinate and yields status if a floating scroll-to-top button
 * should be visible (scrollY exceeds 400 pixels). Also exports a trigger callback to scroll up.
 */
import { useState, useEffect } from 'react';

export function useScrollToTop() {
  /* State variable representing visibility of the scroll-to-top button */
  const [visible, setVisible] = useState(false);

  /* Set up scroll event listener to track window scroll movements */
  useEffect(() => {
    /* Toggle visibility true if scrolled past 400px, otherwise false */
    const toggle = () => setVisible(window.scrollY > 400);
    
    /* Attach scroll event listener. Use passive: true to optimize page scroll performance */
    window.addEventListener('scroll', toggle, { passive: true });
    
    /* Cleanup listener on component unmount to prevent memory leaks */
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  /* Smoothly scrolls the window viewport back to the top position (0, 0) */
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return { visible, scrollToTop };
}

