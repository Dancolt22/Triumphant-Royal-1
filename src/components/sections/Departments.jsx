/* 
 * Departments Component:
 * Displays active ministries and divisions where members can volunteer and serve.
 * Maps names, descriptions, and vector graphics to responsive cards using CSS grid.
 */
import { motion } from 'framer-motion';
import { FiHeart, FiDroplet, FiCamera, FiMusic, FiShield } from 'react-icons/fi';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';

/* Icon assets mapped sequentially corresponding to CHURCH.departments elements */
const icons = [FiHeart, FiDroplet, FiCamera, FiMusic, FiShield];

/* Content maps containing summaries describing what each department performs */
const descriptions = {
  Prayer: 'Standing in the gap through intercessory prayer and spiritual warfare.',
  Sanitation: 'Maintaining a clean and welcoming environment for worship.',
  Media: 'Capturing and broadcasting the gospel to the ends of the earth.',
  Choir: 'Leading the congregation in spirit filled, soul stirring worship.',
  Ushering: 'Serving with love and order to ensure every guest feels welcome.',
};

export default function Departments() {
  return (
    <AnimatedSection id="departments" className="py-24 md:py-28 section-bg section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Departments" subtitle="Ways to Serve" />

        {/* 3-column responsive card container */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {CHURCH.departments.map((dept, i) => {
            /* Select sequential icon according to index */
            const Icon = icons[i];
            
            return (
              <motion.div
                key={dept}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:border-gold-500/30 hover:shadow-xl transition-all duration-500"
              >
                {/* Rounded Icon container with custom golden theme styling */}
                <div className="w-12 h-12 rounded-xl bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center mb-4 group-hover:bg-gold-500 group-hover:text-white transition-all duration-500">
                  <Icon className="text-xl text-gold-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-white mb-2">{dept}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{descriptions[dept]}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}

