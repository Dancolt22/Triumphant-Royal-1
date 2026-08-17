/* 
 * Full screen loading overlay displayed on first visit for ~2 seconds.
 * Shows a floating cross, church name, subtitle, and three animated dots.
 */
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  /* Control visibility of the loading screen overlay */
  const [show, setShow] = useState(true);

  /* Automatically hide loading overlay screen after 2000ms (2 seconds) */
  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2000);
    
    /* Clean up timeout handler on unmount */
    return () => clearTimeout(timer);
  }, []);

  return (
    /* AnimatePresence enables slide-out / fade-out animations when elements leave the React DOM tree */
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-church-dark dark:bg-gray-950 flex flex-col items-center justify-center"
        >
          {/* Main loader content block wrapper with fade-in scale animation */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center"
          >
            {/* Animated cross emblem drifting up and down on a loop */}
            <motion.span
              className="text-6xl md:text-8xl block mb-6"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ✝
            </motion.span>
            
            {/* Title headers */}
            <h1 className="font-display text-2xl md:text-3xl text-gold-500 font-bold">
              {`Triumphant Royal Generation`}
            </h1>
            <p className="text-gray-400 text-sm mt-2 tracking-widest uppercase">Grace and Faith Tabernacle</p>
            
            {/* Three sequentially staggered pulsing loading dots */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <motion.span
                className="w-2 h-2 rounded-full bg-gold-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <motion.span
                className="w-2 h-2 rounded-full bg-gold-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.3 }}
              />
              <motion.span
                className="w-2 h-2 rounded-full bg-gold-500"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.6 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

