import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import Magnetic from './Magnetic';

const navLinks = [
  { name: 'HOME', path: '/' },
  { name: 'PRODUCTS', path: '/products' },
  { name: 'PROJECTS', path: '/projects' },
  { name: 'MANUFACTURING', path: '/manufacturing' },
  { name: 'ESTIMATOR', path: '/estimator' },
  { name: 'ABOUT US', path: '/about' },
  { name: 'JOURNAL', path: '/journal' },
];

export default function Navigation() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > 100) setScrolled(true);
    else setScrolled(false);
    
    if (latest > 150 && latest > previous) {
      setHidden(true); // scrolling down
    } else {
      setHidden(false); // scrolling up
    }
  });

  return (
    <>
      <motion.nav 
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 h-20 md:h-24 flex items-center px-5 sm:px-8 md:px-16 transition-colors duration-500 ${scrolled ? 'bg-black/75 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}
      >
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src="/assets/logo.png" alt="Jelly Briicks" className="w-32 sm:w-40 md:w-auto md:h-14 h-auto object-contain rounded-[3px]" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center h-full gap-5 xl:gap-7 ml-auto">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group h-full flex items-center">
              <Link
                to={link.path}
                className={`relative text-[11px] tracking-[0.2em] font-semibold transition-colors duration-300 ${location.pathname === link.path ? 'text-jelly-rust' : 'text-white/50 hover:text-white'}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-px bg-jelly-rust" />
                )}
              </Link>

              {/* Dropdown for Desktop */}
              {link.sub && (
                <div className="absolute top-full -left-6 w-56 bg-[#080808]/95 backdrop-blur-xl border border-white/[0.06] rounded-b-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col py-3 shadow-2xl z-50 transform origin-top -translate-y-2 group-hover:translate-y-0">
                  {link.sub.map(sub => (
                    <Link
                      key={sub.name}
                      to={sub.path}
                      className={`px-6 py-3 text-[10px] tracking-[0.2em] font-semibold transition-colors hover:bg-white/5 ${location.pathname === sub.path ? 'text-jelly-rust' : 'text-white/50 hover:text-white'}`}
                    >
                      {sub.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <Magnetic>
            <Link to="/contact" className="ml-8 px-6 py-2 text-[10px] tracking-[0.2em] font-bold border border-white/15 text-white/70 hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300 inline-block">
              REQUEST QUOTE
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden ml-auto text-white/60 hover:text-white transition-colors p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>

        {/* Razor-thin scroll progress hairline */}
        <motion.div
          style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-jelly-rust/80 pointer-events-none"
        />
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-black/98 backdrop-blur-2xl flex flex-col"
          >
            {/* Close Button */}
            <div className="h-20 md:h-24 flex items-center justify-end px-5 sm:px-8">
              <button
                onClick={() => setMenuOpen(false)}
                className="text-white/60 hover:text-white transition-colors p-2"
                aria-label="Close menu"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="4" y1="4" x2="20" y2="20" />
                  <line x1="20" y1="4" x2="4" y2="20" />
                </svg>
              </button>
            </div>

            {/* Menu Links */}
            <div className="flex-1 flex flex-col justify-center px-10 -mt-12 overflow-y-auto">
              <div className="flex flex-col gap-6 py-10">

                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: i * 0.035, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-3"
                  >
                    <Link
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`font-display text-4xl sm:text-5xl transition-colors ${location.pathname === link.path ? 'text-jelly-rust' : 'text-white/80 hover:text-jelly-rust'}`}
                    >
                      {link.name}
                    </Link>
                    
                    {/* Inline submenu for mobile */}
                    {link.sub && (
                      <div className="flex flex-col gap-3 pl-4 border-l border-white/10 mt-1 mb-2">
                        {link.sub.map(sub => (
                          <Link
                            key={sub.name}
                            to={sub.path}
                            className={`font-body text-[11px] tracking-[0.2em] uppercase font-bold transition-colors ${location.pathname === sub.path ? 'text-jelly-rust' : 'text-white/60 hover:text-white'}`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.35 }}
                >
                  <Link to="/contact" onClick={() => setMenuOpen(false)} className="font-display text-4xl sm:text-5xl text-jelly-rust">ENQUIRE</Link>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
