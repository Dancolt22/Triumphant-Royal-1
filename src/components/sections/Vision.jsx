/* 
 * Vision Component:
 * Displays two primary vision statements (Uncompromising Truth and Heaven-Conscious Living)
 * side-by-side using grid cards, followed by a red warning label highlighting holiness.
 */
import { motion } from 'framer-motion';
import { FiEye, FiBookOpen, FiStar } from 'react-icons/fi';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';

/* Vision card metadata list including custom icons and values from global CHURCH object */
const items = [
  { icon: FiBookOpen, title: 'Uncompromising Truth', text: CHURCH.vision[0] },
  { icon: FiStar, title: 'Heaven Conscious Living', text: CHURCH.vision[1] },
];

export default function Vision() {
  return (
    <AnimatedSection id="vision" className="py-24 md:py-28 bg-church-dark relative overflow-hidden">
      {/* Top ambient gold light source gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-gold-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Our Vision" subtitle="What We Stand For" light />

        {/* 2-column split deck of vision details cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {items.map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              /* Delay rendering based on index to trigger left-to-right progression */
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold-500/30 transition-all duration-500"
            >
              {/* Rounded vector icon container block */}
              <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mb-5 group-hover:bg-gold-500/20 transition-colors">
                <Icon className="text-2xl text-gold-400" />
              </div>
              <h3 className="font-display text-xl font-semibold text-white mb-3">{title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{text}</p>
            </motion.div>
          ))}
        </div>

        {/* Important holiness text warning banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-church-red/20 border border-church-red/30">
            <FiEye className="text-church-red" />
            <span className="text-gray-300 text-sm italic">{CHURCH.importantMessage}</span>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}

