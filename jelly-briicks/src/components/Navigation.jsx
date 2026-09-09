import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import Magnetic from './Magnetic';

const navLinks = [
  { name: 'CATALOG', path: '/products' },
  { name: 'JOURNEY', path: '/journey' },
  { name: 'THE FAMILY', path: '/family' },
  { name: 'PROJECTS', path: '/projects' },
  { name: 'JOURNAL', path: '/journal' },
];

export default function Navigation() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const { scrollY } = useScroll();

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

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <motion.nav 
        variants={{ visible: { y: 0 }, hidden: { y: "-100%" } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 h-24 flex items-center px-8 md:px-16 transition-colors duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'}`}
      >
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src="/assets/logo.png" alt="Jelly Briicks" className="h-12 w-auto" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10 ml-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative text-[11px] tracking-[0.2em] font-semibold transition-colors duration-300 ${location.pathname === link.path ? 'text-jelly-rust' : 'text-white/50 hover:text-white'}`}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-px bg-jelly-rust" />
              )}
            </Link>
          ))}

          <Magnetic>
            <Link to="/contact" className="ml-8 px-6 py-2 text-[10px] tracking-[0.2em] font-bold border border-white/15 text-white/70 hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300 inline-block">
              START A CONVERSATION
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
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col justify-center px-10"
          >
            <div className="flex flex-col gap-8">
              {[{ name: 'HOME', path: '/' }, ...navLinks].map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="font-display text-5xl text-white/80 hover:text-jelly-rust transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <Link to="/contact" className="font-display text-5xl text-jelly-rust">ENQUIRE</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
