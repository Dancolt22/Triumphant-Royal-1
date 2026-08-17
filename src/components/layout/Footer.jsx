/* 
 * Footer Component:
 * Provides quick access to weekly/monthly service schedules, core site menu links,
 * official contact vectors (email, physical location map, telephone numbers), and
 * social networks integration widgets. Supports conditional styling for inactive/coming-soon platforms.
 */
import { FiHeart, FiClock, FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaFacebook, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa';
import { CHURCH, SOCIAL_LINKS } from '../../constants/data';

/* Social links items configuration matching icons and hover themes */
const socials = [
  { icon: FaFacebook, label: 'Facebook', link: SOCIAL_LINKS.facebook, hoverColor: 'hover:text-[#1877F2]' },
  { icon: FaInstagram, label: 'Instagram', link: SOCIAL_LINKS.instagram, hoverColor: 'hover:text-[#E4405F]' },
  { icon: FaYoutube, label: 'YouTube', link: SOCIAL_LINKS.youtube, hoverColor: 'hover:text-[#FF0000]' },
  { icon: FaTiktok, label: 'TikTok', link: SOCIAL_LINKS.tiktok, hoverColor: 'hover:text-[#000000]' },
];

/* Normalise weekly & monthly schedules from config into single list for unified display */
const allServices = [
  ...CHURCH.services.weekly.map((s) => ({ key: `${s.day}-${s.name}`, day: `${s.day}s`, name: s.name, detail: s.time })),
  ...CHURCH.services.monthly.map((s) => ({ key: `monthly-${s.week}`, day: s.week, name: s.name, detail: '' })),
];

export default function Footer() {
  return (
    <footer className="bg-church-dark text-white relative overflow-hidden" role="contentinfo">
      
      {/* Decorative vertical gold guidelines for aesthetic layout grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gold-500" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gold-500" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 relative z-10">
        <div className="grid md:grid-cols-3 gap-12">
          
          {/* Column 1: Brand title and formatted service times checklist */}
          <div>
            <h3 className="font-display text-2xl font-bold mb-6">
              <span className="text-church-red">TRG</span> <span className="text-gold-500">✝</span>
            </h3>
            <ul className="space-y-4">
              {allServices.map((s) => (
                <li key={s.key} className="flex items-start gap-3">
                  <FiClock className="text-gold-400 mt-0.5 flex-shrink-0" size={14} />
                  <div>
                    <p className="text-sm font-medium text-white">{s.day}</p>
                    <p className="text-xs text-gray-400">{s.name}{s.detail ? ` \u2014 ${s.detail}` : ''}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Quick local anchor links navigation block */}
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-400 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {['Home', 'About', 'Vision', 'Leadership', 'Services', 'Departments', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-gold-400 transition-colors duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact coordinates (Map, Phone, Email) & Social buttons */}
          <div>
            <h4 className="font-display text-lg font-semibold text-gold-400 mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              {/* Address detail with icon */}
              <li className="flex items-start gap-3">
                <FiMapPin className="text-gold-400 mt-0.5 flex-shrink-0" size={14} />
                <span className="text-gray-400">{CHURCH.address}</span>
              </li>
              {/* Phone contact lines */}
              <li className="flex items-start gap-3">
                <FiPhone className="text-gold-400 mt-0.5 flex-shrink-0" size={14} />
                <div>
                  {CHURCH.phone.map((p) => (
                    <a key={p} href={`tel:${p}`} className="text-gray-400 hover:text-gold-400 block transition-colors">{p}</a>
                  ))}
                </div>
              </li>
              {/* Email address link */}
              <li className="flex items-start gap-3">
                <FiMail className="text-gold-400 mt-0.5 flex-shrink-0" size={14} />
                <a href={`mailto:${CHURCH.email}`} className="text-gray-400 hover:text-gold-400 transition-colors">{CHURCH.email}</a>
              </li>
            </ul>

            {/* Social channels display */}
            <h4 className="font-display text-lg font-semibold text-gold-400 mb-4 mt-8">Connect With Us</h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, link, hoverColor }) => (
                <a
                  key={label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  /* Apply low opacity if platform link is placeholder/inactive */
                  className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${link.active ? hoverColor + ' bg-white/20' : 'opacity-40 cursor-not-allowed'}`}
                  aria-label={label}
                  title={!link.active ? `${label} (coming soon)` : label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright and signature bottom divider bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} {CHURCH.name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <FiHeart className="text-church-red" /> for His glory
          </p>
        </div>
      </div>
    </footer>
  );
}

