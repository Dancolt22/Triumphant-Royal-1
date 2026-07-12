/* About section: two column layout with church story and a declaration card.
   Uses the reusable section-bg which provides a subtle gold crosshatch pattern. */
import { motion } from 'framer-motion';
import { FaCross } from 'react-icons/fa';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';

export default function About() {
  return (
    <AnimatedSection id="about" className="py-24 md:py-28 section-bg section-divider">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle title="Our Story" subtitle="About Us" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left column: about text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center mb-6 ring-1 ring-gold-500/20">
                <FaCross className="text-3xl text-gold-500" />
              </div>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg mb-6">{CHURCH.about}</p>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                We believe in the undiluted Word of God and the power of a community united in faith. Whether you are
                new to faith or have walked with Christ for years, you will find a family here.
              </p>
            </div>
          </motion.div>

          {/* Right column: declaration card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-church-dark rounded-2xl p-8 md:p-10 text-center shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-gold-500/10 to-transparent" />
              <FaCross className="text-4xl text-gold-400 mx-auto mb-4 relative z-10" />
              <p className="font-display text-2xl md:text-3xl text-gold-400 font-bold mb-3 relative z-10">{CHURCH.declaration}</p>
              <p className="text-gray-400 italic relative z-10">{CHURCH.themeScripture.book} {CHURCH.themeScripture.chapter}:{CHURCH.themeScripture.verse}</p>
              <p className="text-gray-500 text-sm mt-6 leading-relaxed relative z-10">&ldquo;{CHURCH.themeScripture.text}&rdquo;</p>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
