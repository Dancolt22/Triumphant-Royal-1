/* Scroll triggered fade in wrapper.
   Every section uses this to animate into view once (viewport margin: 80px). */
import { motion } from 'framer-motion';

export default function AnimatedSection({ children, className = '', delay = 0, id }) {
  return (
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
