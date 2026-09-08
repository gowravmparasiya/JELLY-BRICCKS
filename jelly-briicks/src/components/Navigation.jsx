import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'MATERIAL', path: '/products' },
    { name: 'JOURNEY', path: '/journey' },
    { name: 'FAMILY', path: '/family' },
    { name: 'JOURNAL', path: '/journal' },
    { name: 'CONTACT', path: '/contact' }
  ];

  return (
    <>
      <nav className="fixed w-full z-50 bg-warm-white/90 backdrop-blur-md border-b border-stone/30 transition-all duration-300">
        <div className="w-full px-8 md:px-12 mx-auto h-24 flex items-center justify-between">
          
          <Link to="/" className="flex items-center" onClick={() => setIsMobileMenuOpen(false)}>
            <img src="/src/assets/logo.png" alt="Marutii Rocks" className="h-14 object-contain" />
          </Link>
          
          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-8 text-sm font-semibold tracking-wide">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`transition-colors relative pb-1 ${location.pathname === link.path ? 'text-jelly-rust' : 'hover:text-jelly-red text-charcoal'}`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.div layoutId="underline" className="absolute left-0 right-0 bottom-0 h-[2px] bg-jelly-rust" />
                )}
              </Link>
            ))}
            
            <div className="flex items-center space-x-6 pl-4 border-l border-charcoal/10 ml-4">
              <button className="text-charcoal hover:text-jelly-rust transition-colors" aria-label="Search">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </button>
              <button className="text-charcoal hover:text-jelly-rust transition-colors" aria-label="Quote List">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
              </button>
              <Link to="/contact" className="border border-charcoal/20 px-6 py-2 hover:bg-charcoal hover:text-warm-white transition-colors text-charcoal">
                ENQUIRE
              </Link>
            </div>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button 
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className={`block w-6 h-0.5 bg-charcoal transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-charcoal transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-charcoal transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-warm-white pt-24 px-8 flex flex-col lg:hidden"
          >
            <div className="flex flex-col space-y-8 mt-12 text-2xl font-display uppercase tracking-widest text-center">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`${location.pathname === link.path ? 'text-jelly-rust' : 'text-charcoal'} hover:text-jelly-red transition-colors`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-8 flex justify-center">
                <Link 
                  to="/contact" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="border border-charcoal text-charcoal px-12 py-4 text-sm font-bold hover:bg-charcoal hover:text-warm-white transition-colors w-full"
                >
                  ENQUIRE NOW
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
