import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

const footerEase = [0.22, 1, 0.36, 1];

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const columnVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: footerEase },
  },
};

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06] text-white py-20 px-10 md:px-20 overflow-x-clip">
      <div className="max-w-[1600px] mx-auto">
        {/* Top row */}
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 'some' }}
          className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/[0.06]"
        >
          {/* Brand */}
          <motion.div variants={columnVariants}>
            <img src="/assets/logo.png" alt="Jelly Briicks" className="w-44 sm:w-52 h-auto rounded-md opacity-95 mb-6" />
            <div className="text-[10px] tracking-[0.28em] font-bold text-jelly-rust uppercase mb-3">
              WE BUILT THE BASE.
            </div>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              Manufacturers and suppliers of hydro-pressed solid cement blocks, AAC blocks, aggregates, and construction sands.
            </p>
            <div className="mt-6">
              <Magnetic>
                <a
                  href="mailto:office.jellybriicks@gmail.com"
                  className="text-xs tracking-[0.15em] font-bold text-jelly-rust hover:text-white transition-colors inline-block"
                >
                  OFFICE.JELLYBRIICKS@GMAIL.COM
                </a>
              </Magnetic>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href="tel:+919513001155"
                  aria-label="Call +91 95130 01155"
                  className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] font-bold text-white/70 hover:text-white transition-colors"
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>CALL · +91 95130 01155</span>
                </a>
              </Magnetic>
              <a
                href="https://wa.me/919513001155"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp +91 95130 01155"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[10px] tracking-[0.16em] font-bold text-emerald-300 hover:bg-emerald-500/25 hover:text-white transition-colors uppercase"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.48 0 .14 5.34.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.28-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.58 0 11.92-5.34 11.92-11.92a11.86 11.86 0 0 0-3.46-8.42zM12.06 21.8a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.73.98 1-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.9 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z" />
                </svg>
                <span>WHATSAPP</span>
              </a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href="https://www.instagram.com/jellybriicks?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold text-white/45 hover:text-jelly-rust transition-colors uppercase"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
                INSTAGRAM
              </a>
              <a
                href="https://www.facebook.com/p/Bricks-Unlimited-100083357641492/?locale=fy_NL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold text-white/45 hover:text-jelly-rust transition-colors uppercase"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                FACEBOOK
              </a>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={columnVariants}>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/45 uppercase mb-8">
              Navigation
            </h4>
            <ul className="space-y-4">
              {[
                ['HOME', '/'],
                ['ABOUT US', '/about'],
                ['PRODUCTS', '/products'],
                ['MANUFACTURING', '/manufacturing'],
                ['PROJECTS', '/projects'],
                ['ESTIMATOR', '/estimator'],
                ['JOURNAL', '/journal'],
              ].map(([name, path]) => (
                <li key={name}>
                  <Link
                    to={path}
                    className="inline-block text-xs tracking-[0.15em] font-semibold text-white/65 hover:text-jelly-rust hover:translate-x-1 transition-all duration-300 uppercase"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div variants={columnVariants}>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/45 uppercase mb-8">
              Resources
            </h4>
            <ul className="space-y-4">
              {[
                ['REQUEST A QUOTE', '/contact'],
                ['TECHNICAL SPECS', '/technical-specs'],
                ['APPLICATIONS', '/applications'],
                ['PRIVACY POLICY', '/privacy-policy'],
                ['TERMS & CONDITIONS', '/terms'],
              ].map(([name, path]) => (
                <li key={name}>
                  {name === 'REQUEST A QUOTE' ? (
                    <Magnetic>
                      <Link
                        to={path}
                        className="inline-block text-xs tracking-[0.15em] font-semibold text-white/65 hover:text-jelly-rust hover:translate-x-1 transition-all duration-300 uppercase"
                      >
                        {name}
                      </Link>
                    </Magnetic>
                  ) : (
                    <Link
                      to={path}
                      className="inline-block text-xs tracking-[0.15em] font-semibold text-white/65 hover:text-jelly-rust hover:translate-x-1 transition-all duration-300 uppercase"
                    >
                      {name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Map */}
          <motion.div variants={columnVariants}>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/45 uppercase mb-8">
              Find Us
            </h4>
            <a
              href="https://www.google.com/maps/place/MARUTII+ROCKS+(JELLY+BRIICKS)/@13.0994004,77.3849762,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae254a52de1757:0xe72593655ed1fb2b!8m2!3d13.0994004!4d77.3849762!16s%2Fg%2F11t27zjt3q"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Marutii Rocks (Jelly Briicks) Google Business Profile in Google Maps"
              className="block group"
            >
              {/* Map Preview iframe */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.06] group-hover:border-jelly-rust/40 transition-colors duration-300 mb-3">
                <iframe
                  title="Marutii Rocks (Jelly Briicks) Google Business Location"
                  src="https://www.google.com/maps?cid=16655880860491447083&output=embed"
                  width="100%"
                  height="100%"
                  className="pointer-events-none opacity-65 group-hover:opacity-95 transition-opacity duration-500 grayscale"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 text-[9px] tracking-[0.2em] font-bold text-white/85 group-hover:text-jelly-rust group-hover:translate-x-0.5 transition-all duration-300 uppercase">
                  Open in Maps ↗
                </div>
              </div>
            </a>
            <p className="text-xs text-white/55 font-light leading-relaxed">
              Marutii Rocks (Jelly Briicks · jellybriicks.com)
              <br />
              Kunigal Bypass Rd, Visveswarapura
              <br />
              Nelamangala, Bengaluru 562123
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.12, ease: footerEase }}
          className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <div className="text-[10px] tracking-[0.2em] font-bold text-white/40 uppercase text-center md:text-left">
            © JELLY BRIICKS · MARUTII ROCKS · ALL RIGHTS RESERVED.
          </div>

          <a
            href="https://naavsochstudios.in"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Behind the pixels. NAAVSOCH"
            className="group relative inline-flex items-baseline gap-2 text-[11px] leading-none py-1"
          >
            <span className="text-[#9CA3AF] group-hover:text-white/75 tracking-[0.06em] font-normal transition-colors duration-300">
              Behind the pixels.
            </span>
            <span
              className="text-xs font-bold uppercase tracking-[0.28em] text-[#FFFFFF] group-hover:text-[#F59E0B] group-hover:tracking-[0.34em] transition-all duration-300"
              style={{ fontFamily: "'Cinzel', 'Cormorant Garamond', serif" }}
            >
              NAAVSOCH
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F59E0B]/70 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center"
            />
          </a>
        </motion.div>
      </div>
    </footer>
  );
}
