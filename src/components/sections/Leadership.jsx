/* 
 * Leadership Component:
 * Displays profile cards presenting details about the General Overseer and Co-Pastor.
 * Features a dynamic grid matching image and details text with rich gold/red glows.
 */
import { motion } from 'framer-motion';
import { FiUser, FiHeart } from 'react-icons/fi';
import { CHURCH } from '../../constants/data';
import SectionTitle from '../ui/SectionTitle';
import AnimatedSection from '../ui/AnimatedSection';

export default function Leadership() {
  /* Destructure leadership metrics from global metadata */
  const { name, title, quote, description, image } = CHURCH.leadership;

  return (
    <AnimatedSection id="leadership" className="py-24 md:py-28 section-bg section-divider">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle title="Our Leadership" subtitle="Shepherds of the Flock" />

        <div className="max-w-5xl mx-auto">
          {/* Main container with dark gradient backing and glowing accents */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="bg-gradient-to-br from-church-dark via-church-dark to-church-dark/95 rounded-3xl overflow-hidden shadow-2xl border border-gold-500/10 hover:border-gold-500/20 transition-all duration-500 relative group"
          >
            {/* Ambient decorative glowing backdrop spheres (Gold & Red) */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl group-hover:bg-gold-500/10 transition-all duration-500 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-church-red/5 rounded-full blur-3xl group-hover:bg-church-red/10 transition-all duration-500 pointer-events-none" />

            {/* Split layout grid: Photo Left, Content Right */}
            <div className="grid md:grid-cols-12 gap-0 items-stretch">
              
              {/* Photo Column (Col span 5 on medium and above) */}
              <div className="md:col-span-5 relative min-h-[450px] md:min-h-[550px] overflow-hidden bg-black flex items-center justify-center">
                {/* Overlay gradient to smooth edges and corners */}
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-black/80 md:to-transparent z-10 pointer-events-none" />
                
                {/* Pastoral team photo with transition scale effect on hover */}
                <img
                  src={image}
                  alt={name}
                  className="absolute inset-0 w-full h-full object-cover object-top transform group-hover:scale-103 transition-transform duration-1000 ease-out"
                />
                
                {/* Glowing border accent splitting image column and description */}
                <div className="absolute bottom-0 left-0 right-0 h-1 md:h-full md:w-[2px] bg-gradient-to-r md:bg-gradient-to-b from-gold-500/40 via-gold-500/20 to-church-red/40 z-20" />
              </div>

              {/* Info Column (Col span 7 on medium and above) */}
              <div className="md:col-span-7 p-8 md:p-12 lg:p-16 flex flex-col justify-center relative z-20">
                {/* Shepherds label badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 font-semibold text-xs tracking-widest uppercase mb-6 self-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
                  Our Shepherds
                </div>

                {/* Primary leadership names */}
                <h3 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2 leading-tight tracking-wide">
                  Pastor Christian C. &<br className="hidden sm:inline" />
                  Pastor Mrs. Josephine Nwachukwu
                </h3>
                
                {/* Pastoral title split tag (General Overseer & Co-Pastor) */}
                <p className="text-church-red dark:text-red-400 font-medium text-sm tracking-wider uppercase mb-6 flex items-center gap-2">
                  <span>{title.split(' & ')[0]}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  <span>{title.split(' & ')[1]}</span>
                </p>

                {/* Gold-to-Red decorative linear line divider */}
                <div className="w-16 h-0.5 bg-gradient-to-r from-gold-500 to-church-red mb-6" />

                {/* Pastoral quote text */}
                <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-6 italic font-light font-display">
                  &ldquo;{quote}&rdquo;
                </p>
                
                {/* Secondary profile details */}
                <p className="text-gray-400 text-sm md:text-base leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}

