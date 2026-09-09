import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 h-24 flex items-center px-8 md:px-16 transition-all duration-500 ${scrolled ? 'bg-black/60 backdrop-blur-xl border-b border-white/[0.06]' : 'bg-transparent'}`}>
        
        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src="/assets/logo.png" alt="Jelly Briicks" className="h-10 w-auto brightness-0 invert opacity-90 hover:opacity-100 transition-opacity" />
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

          {/* Icons */}
          <div className="flex items-center gap-5 ml-6 pl-6 border-l border-white/10">
            <button className="text-white/40 hover:text-white transition-colors" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </button>
            <button className="text-white/40 hover:text-white transition-colors" aria-label="Quote">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 0 1-8 0"/>
              </svg>
            </button>
            <Link to="/contact" className="px-5 py-2 text-[10px] tracking-[0.2em] font-bold border border-white/15 text-white/70 hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300">
              ENQUIRE
            </Link>
          </div>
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
      </nav>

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
