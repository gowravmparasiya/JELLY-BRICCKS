import { Link } from 'react-router-dom';
import Magnetic from './Magnetic';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06] text-white py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/[0.06]">
          {/* Brand */}
          <div>
            <img src="/assets/logo.png" alt="Jelly Briicks" className="h-12 w-auto opacity-85 mb-6" />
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
            <div className="mt-2">
              <Magnetic>
                <a
                  href="tel:+919513001155"
                  className="text-xs tracking-[0.15em] font-bold text-white/60 hover:text-white transition-colors inline-block"
                >
                  +91 95130 01155
                </a>
              </Magnetic>
            </div>
            <a
              href="https://www.instagram.com/jellybriicks?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-[10px] tracking-[0.2em] font-bold text-white/45 hover:text-jelly-rust transition-colors uppercase"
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
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
              INSTAGRAM
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/45 uppercase mb-8">
              Navigation
            </h4>
            <ul className="space-y-4">
              {[
                ['HOME', '/'],
                ['PRODUCTS', '/products'],
                ['PROJECTS', '/projects'],
                ['MANUFACTURING', '/manufacturing'],
                ['ESTIMATOR', '/estimator'],
                ['ABOUT US', '/about'],
                ['JOURNAL', '/journal'],
              ].map(([name, path]) => (
                <li key={name}>
                  <Link
                    to={path}
                    className="text-xs tracking-[0.15em] font-semibold text-white/65 hover:text-jelly-rust transition-colors uppercase"
                  >
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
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
                        className="text-xs tracking-[0.15em] font-semibold text-white/65 hover:text-jelly-rust transition-colors uppercase inline-block"
                      >
                        {name}
                      </Link>
                    </Magnetic>
                  ) : (
                    <Link
                      to={path}
                      className="text-xs tracking-[0.15em] font-semibold text-white/65 hover:text-jelly-rust transition-colors uppercase"
                    >
                      {name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Map */}
          <div>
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
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.06] group-hover:border-jelly-rust/40 transition-colors mb-3">
                <iframe
                  title="Marutii Rocks (Jelly Briicks) Google Business Location"
                  src="https://maps.google.com/maps?q=MARUTII+ROCKS+(JELLY+BRIICKS),+Nelamangala,+Karnataka&ll=13.0994004,77.3849762&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  className="pointer-events-none opacity-65 group-hover:opacity-95 transition-opacity grayscale"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 text-[9px] tracking-[0.2em] font-bold text-white/85 group-hover:text-jelly-rust transition-colors uppercase">
                  Open in Maps ↗
                </div>
              </div>
            </a>
            <p className="text-xs text-white/55 font-light leading-relaxed">
              Marutii Rocks (Jelly Briicks)
              <br />
              Nelamangala, Bengaluru Rural, India
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] tracking-[0.2em] font-bold text-white/40 uppercase">
            © 2026 MARUTII ROCKS · JELLY BRIICKS. ALL RIGHTS RESERVED.
          </div>
          <a
            href="https://www.instagram.com/jellybriicks?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.2em] font-bold text-white/45 hover:text-jelly-rust transition-colors uppercase"
          >
            INSTAGRAM
          </a>
        </div>
      </div>
    </footer>
  );
}
