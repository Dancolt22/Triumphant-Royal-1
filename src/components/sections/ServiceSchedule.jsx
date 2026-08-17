/* 
 * ServiceSchedule Component:
 * Displays weekly services (Bible Study, Hour of Freedom, Counselling, Sunday School)
 * and monthly special services (Anointing, Welfare, Praise) side-by-side.
 */
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiSun } from 'react-icons/fi';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';

/* Icons associated with weekly services based on index */
const weeklyIcons = [FiCalendar, FiSun, FiClock, FiCalendar];

export default function ServiceSchedule() {
  return (
    <AnimatedSection id="services" className="py-24 md:py-28 bg-church-dark relative overflow-hidden">
      {/* Subtle gold ambient glow at the bottom-to-top transition */}
      <div className="absolute inset-0 bg-gradient-to-t from-gold-500/5 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Service Schedule" subtitle="Join Us" light />

        {/* Responsive grid splitting weekly programs (left) and monthly programs (right) */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          
          {/* Column 1: Weekly Services list (slides in from left) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="font-display text-2xl text-gold-400 font-semibold mb-6 flex items-center gap-3">
              <FiCalendar className="text-gold-500" /> Weekly Services
            </h3>
            
            <div className="space-y-4">
              {CHURCH.services.weekly.map((service, i) => {
                /* Pick the icon by index */
                const Icon = weeklyIcons[i % weeklyIcons.length];
                
                return (
                  <div
                    key={`${service.day}-${service.name}`}
                    className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-gold-500/30 transition-all duration-300 group"
                  >
                    {/* Icon container with hover animation scale */}
                    <div className="w-10 h-10 rounded-lg bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/20 transition-colors">
                      <Icon className="text-gold-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-medium">{service.name}</p>
                      <p className="text-gray-400 text-sm">{service.day}</p>
                    </div>
                    {/* Time indicator badge */}
                    <span className="text-gold-400 text-sm font-medium whitespace-nowrap">{service.time}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2: Monthly Services list (slides in from right) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-display text-2xl text-gold-400 font-semibold mb-6 flex items-center gap-3">
              <FiSun className="text-gold-500" /> Monthly Services
            </h3>
            
            <div className="space-y-4">
              {CHURCH.services.monthly.map((service) => (
                <div
                  key={service.week}
                  className="flex items-center gap-4 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-gold-500/30 transition-all duration-300 group"
                >
                  {/* Circle indicator with 'M' (representing Monthly) */}
                  <div className="w-10 h-10 rounded-lg bg-church-red/10 flex items-center justify-center group-hover:bg-church-red/20 transition-colors">
                    <span className="text-church-red font-bold text-sm">M</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{service.name}</p>
                  </div>
                  {/* Week occurrence badge */}
                  <span className="text-church-red text-sm font-medium whitespace-nowrap">{service.week}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

