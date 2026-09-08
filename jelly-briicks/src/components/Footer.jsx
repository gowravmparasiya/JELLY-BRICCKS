import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-charcoal text-warm-white py-24 px-12 md:px-24">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 border-b border-warm-white/10 pb-16">
        
        {/* Brand Column */}
        <div className="flex flex-col items-start">
          <img src="/src/assets/logo.png" alt="Jelly Briicks" className="h-16 w-auto object-contain mb-8 rounded-sm" />
          <p className="text-warm-white/60 text-sm leading-relaxed mb-8 max-w-sm">
            Engineered for structural integrity, designed for structures that stay. A premium building material brand delivering consistency and strength.
          </p>
          <a href="mailto:info@marutiirocks.com" className="text-jelly-rust hover:text-white transition-colors font-bold text-sm tracking-[0.1em] mb-2">
            INFO@MARUTIIROCKS.COM
          </a>
          <a href="tel:+919876543210" className="text-warm-white hover:text-jelly-rust transition-colors font-bold text-sm tracking-[0.1em]">
            +91 98765 43210
          </a>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-warm-white/40 mb-8">Navigation</h4>
          <ul className="space-y-4">
            <li><Link to="/" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">HOME</Link></li>
            <li><Link to="/products" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">MATERIAL CATALOG</Link></li>
            <li><Link to="/journey" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">OUR JOURNEY</Link></li>
            <li><Link to="/family" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">THE FAMILY</Link></li>
            <li><Link to="/journal" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">JOURNAL</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-warm-white/40 mb-8">Resources</h4>
          <ul className="space-y-4">
            <li><Link to="/contact" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">CONTACT US</Link></li>
            <li><Link to="#" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">TECHNICAL SPECS</Link></li>
            <li><Link to="#" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">SUSTAINABILITY</Link></li>
            <li><Link to="#" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">CAREERS</Link></li>
            <li><Link to="#" className="text-sm font-semibold tracking-wide hover:text-jelly-rust transition-colors">TERMS OF SERVICE</Link></li>
          </ul>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-[1600px] mx-auto pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-xs font-bold tracking-[0.2em] uppercase text-warm-white/30">
          © MARUTII ROCKS. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-xs font-bold tracking-[0.2em] uppercase text-warm-white/30 hover:text-white transition-colors">INSTAGRAM</a>
          <a href="#" className="text-xs font-bold tracking-[0.2em] uppercase text-warm-white/30 hover:text-white transition-colors">LINKEDIN</a>
          <a href="#" className="text-xs font-bold tracking-[0.2em] uppercase text-warm-white/30 hover:text-white transition-colors">FACEBOOK</a>
        </div>
      </div>
    </footer>
  );
}
