/* 
 * Contact Component:
 * Renders contact coordinate details (phone lines, email support, maps address pointer)
 * in a responsive 3-column deck, accompanied by secondary direct app launch widgets.
 */
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';
import ActionButtons from '../ui/ActionButtons';

export default function Contact() {
  return (
    <AnimatedSection id="contact" className="py-24 md:py-28 section-bg section-divider">
      {/* Top red header accent decoration boundary line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-church-red to-transparent z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Get In Touch" subtitle="Contact Us" />

        <div className="max-w-5xl mx-auto">
          {/* Contact detailed information grid cards (Tel, Email, Maps Pin) */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              { icon: FiPhone, label: 'Phone', value: CHURCH.phone[0], value2: CHURCH.phone[1], href: `tel:${CHURCH.phone[0]}` },
              { icon: FiMail, label: 'Email', value: CHURCH.email, href: `mailto:${CHURCH.email}` },
              /* Dynamically encodes URL safe physical address query parameter targeting Google Maps search */
              { icon: FiMapPin, label: 'Address', value: CHURCH.address, href: `https://www.google.com/maps/search/${encodeURIComponent(CHURCH.address)}` },
            ].map(({ icon: Icon, label, value, value2, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                /* Sequentially delay card appearances for staggered reveal aesthetic */
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 hover:border-gold-500/30 hover:shadow-xl transition-all duration-500 text-center"
              >
                {/* Rounded Icon badge wrapper container */}
                <div className="w-14 h-14 rounded-full bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-500 transition-all duration-500">
                  <Icon className="text-2xl text-gold-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-lg font-semibold text-gray-900 dark:text-white mb-1">{label}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{value}</p>
                {value2 && <p className="text-gray-500 text-sm">{value2}</p>}
              </motion.a>
            ))}
          </div>

          {/* Action buttons (WhatsApp, Telegram links) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center"
          >
            <p className="text-gray-600 dark:text-gray-300 font-display text-lg mb-6">Reach out to us through any of these channels</p>
            <ActionButtons />
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

