import { motion } from 'framer-motion';
import { FiCreditCard, FiUser, FiCopy } from 'react-icons/fi';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';

export default function Giving() {
  const { bank, accountNumber, accountName } = CHURCH.giving;

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <AnimatedSection id="giving" className="py-24 md:py-28 section-bg section-divider">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-church-red to-transparent z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Online Giving" subtitle="Give" />

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-800/50 rounded-2xl p-8 border border-gray-100 dark:border-gray-700"
          >
            <p className="text-center text-gray-600 dark:text-gray-300 font-display text-lg mb-8">
              You can give online via bank transfer using the details below.
            </p>

            <div className="space-y-4">
              {/* Bank Name */}
              <div className="flex items-center gap-4 bg-white dark:bg-gray-900/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                <div className="w-12 h-12 rounded-full bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center shrink-0">
                  <FiCreditCard className="text-xl text-gold-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider">Bank</p>
                  <p className="font-display font-semibold text-gray-900 dark:text-white">{bank}</p>
                </div>
              </div>

              {/* Account Number */}
              <div className="flex items-center gap-4 bg-white dark:bg-gray-900/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                <div className="w-12 h-12 rounded-full bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center shrink-0">
                  <FiUser className="text-xl text-gold-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider">Account Number</p>
                  <p className="font-display font-semibold text-gray-900 dark:text-white text-xl tracking-wider">{accountNumber}</p>
                </div>
                <button
                  onClick={() => handleCopy(accountNumber)}
                  className="p-2 rounded-lg text-gray-400 hover:text-gold-500 hover:bg-gold-50 dark:hover:bg-gold-500/10 transition-colors"
                  title="Copy account number"
                >
                  <FiCopy className="text-lg" />
                </button>
              </div>

              {/* Account Name */}
              <div className="flex items-center gap-4 bg-white dark:bg-gray-900/50 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
                <div className="w-12 h-12 rounded-full bg-gold-100 dark:bg-gold-500/10 flex items-center justify-center shrink-0">
                  <FiUser className="text-xl text-gold-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 dark:text-gray-500 uppercase tracking-wider">Account Name</p>
                  <p className="font-display font-semibold text-gray-900 dark:text-white">{accountName}</p>
                </div>
              </div>
            </div>

            <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-8">
              Kindly indicate the purpose of your giving as the transfer narration.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
