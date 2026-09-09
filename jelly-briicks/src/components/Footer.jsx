import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06] text-white py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pb-16 border-b border-white/[0.06]">

          {/* Brand */}
          <div>
            <img src="/assets/logo.png" alt="Jelly Briicks" className="h-12 w-auto brightness-0 invert opacity-70 mb-8" />
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Engineered for structural integrity, designed for structures that stay. A premium building material brand.
            </p>
            <a href="mailto:info@marutiirocks.com" className="block mt-6 text-xs tracking-[0.15em] font-bold text-jelly-rust hover:text-white transition-colors">
              INFO@MARUTIIROCKS.COM
            </a>
            <a href="tel:+919876543210" className="block mt-2 text-xs tracking-[0.15em] font-bold text-white/30 hover:text-white transition-colors">
              +91 98765 43210
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/25 uppercase mb-8">Navigation</h4>
            <ul className="space-y-4">
              {[['HOME', '/'], ['MATERIAL CATALOG', '/products'], ['OUR JOURNEY', '/journey'], ['THE FAMILY', '/family'], ['JOURNAL', '/journal']].map(([name, path]) => (
                <li key={name}>
                  <Link to={path} className="text-xs tracking-[0.15em] font-semibold text-white/40 hover:text-jelly-rust transition-colors uppercase">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/25 uppercase mb-8">Resources</h4>
            <ul className="space-y-4">
              {[['CONTACT US', '/contact'], ['TECHNICAL SPECS', '#'], ['SUSTAINABILITY', '#'], ['CAREERS', '#'], ['TERMS OF SERVICE', '#']].map(([name, path]) => (
                <li key={name}>
                  <Link to={path} className="text-xs tracking-[0.15em] font-semibold text-white/40 hover:text-jelly-rust transition-colors uppercase">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] tracking-[0.2em] font-bold text-white/20 uppercase">
            © MARUTII ROCKS. ALL RIGHTS RESERVED.
          </div>
          <div className="flex gap-8">
            {['INSTAGRAM', 'LINKEDIN', 'YOUTUBE'].map((s) => (
              <a key={s} href="#" className="text-[10px] tracking-[0.2em] font-bold text-white/25 hover:text-jelly-rust transition-colors uppercase">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
