/* 
 * LivingScripture Component:
 * Rotates randomly selected Bible verses corresponding to mental/spiritual needs on a timer.
 * Renders an animated quote board framed with corner vector flourishes, displaying text
 * using word-by-word delay animation sequences and a dynamic navigation dot range index bar.
 */
import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LIVING_SCRIPTURE_VERSES } from '../../constants/data';

/* 
 * Fisher-Yates Shuffle Algorithm:
 * Randomly shuffles the array elements copy in-place for a unique rotation on reload.
 */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* Number of navigation dot circles to render concurrently to avoid wrapping */
const DOTS_TO_SHOW = 15;

/* Reusable Vector Corner Ornament drawing component */
function CornerFlourish({ className }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer flourish arc line */}
      <path d="M2 38L2 24C2 11.85 11.85 2 24 2L38 2" stroke="url(#goldGrad)" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      {/* Inner accent flourish arc line */}
      <path d="M14 22C14 17.58 17.58 14 22 14" stroke="url(#goldGrad)" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="40" y2="40">
          <stop stopColor="#D4AF37" />
          <stop offset="1" stopColor="#FFD700" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function LivingScripture() {
  /* Store shuffled scripture array copy in single state initialization */
  const [shuffled] = useState(() => shuffle(LIVING_SCRIPTURE_VERSES));
  
  /* State pointer representing currently displayed index value */
  const [index, setIndex] = useState(0);
  
  /* Select current active verse details corresponding to the index pointer */
  const verse = shuffled[index];
  
  /* Splits quote text string into individual word strings for individual staggered reveals */
  const words = useMemo(() => verse.text.split(' '), [verse.text]);
  const total = shuffled.length;

  /* Callback trigger to increment the active quote index */
  const next = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  /* Set up slide interval timer to call next slide callback trigger every 17 seconds */
  useEffect(() => {
    const t = setInterval(next, 17000);
    return () => clearInterval(t);
  }, [next]);

  /* 
   * Calculates a slice array of pagination indices surrounding the active position index.
   * Keeps active dots within the specified DOTS_TO_SHOW cap and appends ellipses on overflows.
   */
  const dotRange = useMemo(() => {
    const half = Math.floor(DOTS_TO_SHOW / 2);
    let start = Math.max(0, index - half);
    let end = Math.min(total, start + DOTS_TO_SHOW);
    if (end - start < DOTS_TO_SHOW) start = Math.max(0, end - DOTS_TO_SHOW);
    return Array.from({ length: end - start }, (_, i) => start + i);
  }, [index, total]);

  return (
    <section className="relative overflow-hidden bg-church-dark py-24 md:py-32" aria-label="Living Scripture">
      
      {/* Decorative background vectors & grids (Shimmer patterns & vertical lines) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full bg-gradient-radial from-gold-500/10 via-gold-500/5 to-transparent animate-shimmer" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-radial from-gold-400/8 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold-500/15 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gold-500/15 to-transparent" />
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/10 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatePresence mode="wait">
          {/* Framer motion wrapper to handle opacity cross-fade when swapping quotes */}
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Header category label (e.g. When You Feel Worried) */}
            <div className="text-center mb-10">
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-4"
              >
                <span className="hidden md:block w-12 h-px bg-gradient-to-r from-transparent to-gold-500/40" />
                <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-gold-300 font-semibold px-6 py-2 rounded-full border border-gold-500/30 bg-gradient-to-r from-gold-500/10 via-gold-500/5 to-gold-500/10 shadow-[0_0_30px_rgba(212,175,55,0.08)]">
                  {verse.category}
                </span>
                <span className="hidden md:block w-12 h-px bg-gradient-to-r from-gold-500/40 to-transparent" />
              </motion.div>
            </div>

            {/* Framed Quote container */}
            <div className="relative px-4 md:px-8">
              {/* Corner SVG flourishes placed at the 4 bounds */}
              <CornerFlourish className="absolute top-0 left-0 w-10 h-10 md:w-14 md:h-14" />
              <CornerFlourish className="absolute top-0 right-0 w-10 h-10 md:w-14 md:h-14 scale-x-[-1]" />
              <CornerFlourish className="absolute bottom-0 left-0 w-10 h-10 md:w-14 md:h-14 scale-y-[-1]" />
              <CornerFlourish className="absolute bottom-0 right-0 w-10 h-10 md:w-14 md:h-14 scale-[-1]" />

              <div className="border-t border-b border-gold-500/15 py-8 md:py-12 px-2 md:px-6">
                <div className="max-w-3xl mx-auto">
                  <div className="text-center sm:text-left">
                    <div className="flex gap-2 md:gap-3">
                      <span className="text-gold-400/60 text-2xl md:text-4xl leading-none select-none font-serif flex-shrink-0" aria-hidden="true">&ldquo;</span>
                      
                      {/* Loops and animates each word string sequentially using delay index offset multiplier */}
                      <p className="font-display text-xl md:text-3xl lg:text-4xl leading-relaxed text-white/95 font-medium">
                        {words.map((word, i) => (
                          <motion.span
                            key={`${index}-${i}`}
                            initial={{ opacity: 0, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, filter: 'blur(0px)' }}
                            transition={{ duration: 0.5, delay: i * 0.06 }}
                            className="inline-block mr-1.5"
                            style={{ textShadow: '0 0 12px rgba(212,175,55,0.12)' }}
                          >
                            {word}
                          </motion.span>
                        ))}
                      </p>
                      
                      <span className="text-gold-400/60 text-2xl md:text-4xl leading-none select-none font-serif self-end flex-shrink-0" aria-hidden="true">&rdquo;</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reference info text container */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              /* Wait until word animations finish before resolving reference fade-in */
              transition={{ duration: 0.6, delay: words.length * 0.06 + 0.3 }}
              className="text-center mt-8"
            >
              <div className="inline-flex items-center gap-4">
                <span className="w-8 h-px bg-gradient-to-r from-transparent to-gold-500/30" />
                <span className="font-display text-base md:text-xl text-gold-400/90 italic tracking-wide">
                  &mdash; {verse.ref}
                </span>
                <span className="w-8 h-px bg-gradient-to-l from-transparent to-gold-500/30" />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic Dot indicator slide switcher bar layout */}
        <div className="flex items-center justify-center gap-1.5 mt-12">
          {dotRange[0] > 0 && (
            <span className="text-gold-400/40 text-xs px-1">&hellip;</span>
          )}
          {dotRange.map((i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`rounded-full transition-all duration-500 ${
                i === index
                  ? 'bg-gold-500 w-6 h-2 shadow-[0_0_8px_rgba(212,175,55,0.4)]'
                  : 'bg-white/20 hover:bg-white/40 w-2 h-2'
              }`}
              aria-label={`Go to verse ${i + 1}`}
            />
          ))}
          {dotRange[dotRange.length - 1] < total - 1 && (
            <span className="text-gold-400/40 text-xs px-1">&hellip;</span>
          )}
        </div>

        {/* Static counter tracking indicator text */}
        <p className="text-gold-400/30 text-xs mt-4 tracking-wider text-center">
          {index + 1} / {total}
        </p>
      </div>
    </section>
  );
}

