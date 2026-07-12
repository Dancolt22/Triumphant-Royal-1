/* Hero section: full viewport dark gradient background with floating cross,
   church name, tagline, and a call to action. Gold and red glow orbs pulse
   subtly behind the text. */
import { motion } from 'framer-motion';
import { CHURCH } from '../../constants/data';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Dark gradient background with subtle red tint */}
      <div className="absolute inset-0 bg-gradient-to-br from-church-dark via-church-dark/95 to-church-red/90" />
      {/* Bottom fade overlay for smooth transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-church-dark/60 to-transparent z-10" />
      {/* Pulsing gold and red glow orbs */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-gold-500 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-church-red blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-24 md:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {/* Animated cross */}
          <motion.span
            className="text-5xl md:text-7xl block mb-6"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            ✝
          </motion.span>

          <span className="inline-block text-gold-400 text-sm md:text-base tracking-[0.3em] uppercase font-medium mb-4">
            {CHURCH.subtitle}
          </span>

          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-4">
            {CHURCH.name.split('Christian Centre')[0]}
            <span className="block text-gold-400 mt-2">Christian Centre</span>
          </h1>

          <p className="text-xl md:text-2xl text-gold-300 font-display italic mb-2">{CHURCH.tagline}</p>
          <p className="text-gray-300 text-sm md:text-base max-w-2xl mx-auto mb-10 leading-relaxed">{CHURCH.about}</p>
        </motion.div>
      </div>
    </section>
  );
}
