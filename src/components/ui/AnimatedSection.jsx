/* 
 * AnimatedSection Component:
 * Reusable scroll-reveal wrapper that triggers an entry fade-in/slide-up animation
 * when the viewport crosses an offset margin of -80px.
 */
import { motion } from 'framer-motion';

export default function AnimatedSection({ children, className = '', delay = 0, id }) {
  return (
    /* 
          * motion.section wrapper:
     * - initial: Starting style coordinate metrics (low opacity, lowered y offset)
     * - whileInView: Animated target styles when segment gets inside screen bounds
     * - viewport: config to trigger animation only once and offsets threshold
     */
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

