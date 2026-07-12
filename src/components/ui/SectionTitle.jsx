/* Reusable section heading with gold accent divider line and dot.
   The `light` prop switches to white text for dark-background sections. */
import { motion } from 'framer-motion';

export default function SectionTitle({ title, subtitle, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center mb-16"
    >
      {subtitle && (
        <span className={`inline-block text-sm tracking-[0.3em] uppercase font-medium mb-3 ${light ? 'text-gold-300' : 'text-gold-500'}`}>
          {subtitle}
        </span>
      )}
      <h2 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold ${light ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        {title}
      </h2>
      <div className="flex items-center justify-center gap-3 mt-6">
        <span className="block h-px w-12 bg-gold-500" />
        <span className="block w-2 h-2 rounded-full bg-gold-500" />
        <span className="block h-px w-12 bg-gold-500" />
      </div>
    </motion.div>
  );
}
