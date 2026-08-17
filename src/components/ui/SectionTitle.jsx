/* 
 * SectionTitle Component:
 * Standard heading element with options for animated entry triggers,
 * supporting a dynamic subtitle context, bold primary display heading, and gold divider accents.
 */
import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, light = false }) {
  return (
    /* Animated section wrapper fading in and moving up on scroll */
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      {/* Render optional uppercase track heading if subtitle context is provided */}
      {subtitle && (
        <span className={`inline-block text-sm tracking-[0.3em] uppercase font-medium mb-3 ${light ? 'text-gold-300' : 'text-gold-500'}`}>
          {subtitle}
        </span>
      )}
      
      {/* Primary Display Title Header (utilizes Outfit/Inter font-display) */}
      <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold ${light ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        {title}
      </h2>
      
      {/* Gold aesthetic line dividers flanking a central solid circle ornament */}
      <div className="flex items-center justify-center gap-3 mt-6">
        <span className="block h-px w-12 bg-gold-500" />
        <span className="block w-2 h-2 rounded-full bg-gold-500" />
        <span className="block h-px w-12 bg-gold-500" />
      </div>
    </motion.div>
  );
}

