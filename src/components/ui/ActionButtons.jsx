/* 
 * ActionButtons Component:
 * Renders a row of call-to-action buttons for direct communication channels.
 * Links to native dialers, mail clients, Telegram/WhatsApp apps, and Google Maps.
 */
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';
import { CHURCH } from '../../constants/data';

/* Array defining communication details, target paths, and color theme boundaries */
const actions = [
  { icon: FiPhone, label: 'Call', href: `tel:${CHURCH.phone[0]}`, color: 'hover:bg-gold-500 hover:text-white border-gold-500 text-gold-500' },
  { icon: FiMail, label: 'Email', href: `mailto:${CHURCH.email}`, color: 'hover:bg-gold-500 hover:text-white border-gold-500 text-gold-500' },
  { icon: FaTelegramPlane, label: 'Telegram', href: 'https://t.me/', color: 'hover:bg-[#0088CC] hover:text-white border-[#0088CC] text-[#0088CC]' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: 'https://wa.me/2348033128532', color: 'hover:bg-[#25D366] hover:text-white border-[#25D366] text-[#25D366]' },
  { icon: FiMapPin, label: 'Directions', href: `https://www.google.com/maps/search/${encodeURIComponent(CHURCH.address)}`, color: 'hover:bg-church-red hover:text-white border-church-red text-church-red' },
];

export default function ActionButtons() {
  return (
    /* Flex container wrapping the responsive outline buttons grid */
    <div className="flex flex-wrap justify-center gap-3 md:gap-4">
      {actions.map(({ icon: Icon, label, href, color }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          /* Statically maps customized action colors for border, background, text, and hovers */
          className={`inline-flex items-center gap-2 px-5 py-3 rounded-full border-2 font-medium text-sm transition-all duration-300 ${color} bg-white/10 dark:bg-white/5 backdrop-blur-sm hover:shadow-lg`}
          aria-label={`${label} - ${CHURCH.name}`}
        >
          {/* Dynamically instantiate action-specific icon */}
          <Icon className="text-lg" />
          <span className="hidden sm:inline">{label}</span>
        </a>
      ))}
    </div>
  );
}

