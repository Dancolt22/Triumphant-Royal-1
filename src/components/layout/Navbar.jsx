/* 
 * Sticky navigation bar component.
 * Features:
 * - Transparent state at top; transitions to blur/opaque on scroll (> 60px).
 * - React ThemeContext consumption for dark/light mode toggle.
 * - Responsive navigation linking (smooth scroll offsets).
 * - Animated slide-down responsive mobile navigation overlay menu.
 */
import { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FiSun, FiMoon } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../../context/ThemeContext';

/* Navigation options mapping to target ID selectors across page layout */
const links = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Vision', href: '#vision' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Services', href: '#services' },
  { label: 'Departments', href: '#departments' },
  { label: 'Giving', href: '#giving' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  /* State to manage mobile side navigation drawer display toggle status */
  const [open, setOpen] = useState(false);
  
  /* State to track if viewport scroll y-axis has exceeded threshold */
  const [scrolled, setScrolled] = useState(false);
  
  /* Consume dark theme active boolean status and toggler callback */
  const { dark, toggle } = useTheme();

  /* Register window scroll event listener to dynamically toggle background transition */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Smooth scroll implementation handler that closes mobile menu and finds DOM target */
  const handleClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-lg dark:shadow-black/20' : 'bg-transparent'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo container linked to top hero index */}
          <a href="#hero" onClick={() => handleClick('#hero')} className="flex items-center gap-2 group">
            <span className="text-xl md:text-2xl font-display font-bold tracking-tight">
              <span className={scrolled ? 'text-church-red' : 'text-white'}>TRG</span>
              <span className={`${scrolled ? 'text-gold-500' : 'text-gold-400'} ml-1`}>✝</span>
            </span>
          </a>

          {/* Desktop navigation grid menu links */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => handleClick(link.href)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                  scrolled ? 'text-gray-700 dark:text-gray-300 hover:text-gold-600 hover:bg-gold-50 dark:hover:bg-gold-500/10' : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Action grid (Theme toggle button & mobile hamburger toggle) */}
          <div className="flex items-center gap-2">
            {/* Theme switcher toggle button */}
            <button
              onClick={toggle}
              className={`p-2 rounded-lg transition-colors ${
                scrolled
                  ? 'text-gray-600 dark:text-gray-400 hover:text-gold-500 hover:bg-gold-50 dark:hover:bg-gold-500/10'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>

            {/* Mobile menu trigger hamburger/X button */}
            <button
              onClick={() => setOpen(!open)}
              className={`md:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-800 dark:text-gray-200' : 'text-white'}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <HiX size={26} /> : <HiMenu size={26} />}
            </button>
          </div>
        </div>
      </div>

      {/* Slide down transition menu for mobile layouts */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-gray-950 border-t dark:border-gray-800 shadow-xl dark:shadow-black/30"
          >
            <div className="px-4 py-4 space-y-1">
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleClick(link.href)}
                  className="block w-full text-left px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:text-gold-600 hover:bg-gold-50 dark:hover:bg-gold-500/10 font-medium transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

