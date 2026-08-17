/* 
 * ScrollToTop Component:
 * Renders a floating scroll-to-top button at the bottom-right corner when
 * scroll-y threshold exceeds 400px (evaluated by useScrollToTop hook).
 * Uses Framer Motion for entering/exiting scale animations.
 */
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowUp } from 'react-icons/fi';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export default function ScrollToTop() {
  /* Destructure trigger callback and display status boolean from the custom tracking hook */
  const { visible, scrollToTop } = useScrollToTop();

  return (
    /* Stagger button entrance / exit scaling using AnimatePresence container */
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          onClick={scrollToTop}
          /* Styled to transition smoothly with gold glow accents on dark themes */
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-gold-500 text-white shadow-xl dark:shadow-gold-500/20 flex items-center justify-center hover:bg-gold-600 transition-colors duration-300"
          aria-label="Scroll to top"
        >
          <FiArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

