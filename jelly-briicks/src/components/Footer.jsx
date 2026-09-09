import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-white/[0.06] text-white py-20 px-10 md:px-20">
      <div className="max-w-[1600px] mx-auto">

        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/[0.06]">

          {/* Brand */}
          <div>
            <img src="/assets/logo.png" alt="Jelly Briicks" className="h-12 w-auto opacity-80 mb-8" />
            <p className="text-sm text-white/40 leading-relaxed max-w-xs">
              Engineered for structural integrity, designed for structures that stay. A premium building material brand.
            </p>
            <a href="mailto:jellybriicks@gmail.com" className="block mt-6 text-xs tracking-[0.15em] font-bold text-jelly-rust hover:text-white transition-colors">
              JELLYBRIICKS@GMAIL.COM
            </a>
            <a href="tel:+919513001155" className="block mt-2 text-xs tracking-[0.15em] font-bold text-white/30 hover:text-white transition-colors">
              +91 95130 01155
            </a>
            <a
              href="https://wa.me/917892881650"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-xs tracking-[0.15em] font-bold text-white/30 hover:text-green-400 transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WHATSAPP
            </a>
            <a
              href="https://www.instagram.com/jellybriicks?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-5 text-[10px] tracking-[0.2em] font-bold text-white/25 hover:text-jelly-rust transition-colors uppercase"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
              INSTAGRAM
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

          {/* Map */}
          <div>
            <h4 className="text-[10px] tracking-[0.25em] font-bold text-white/25 uppercase mb-8">Find Us</h4>
            <a
              href="https://maps.app.goo.gl/qWEMxWeKxUnFuATQ6"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              {/* Map Preview iframe */}
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.06] group-hover:border-jelly-rust/40 transition-colors mb-3">
                <iframe
                  title="Jelly Briicks Location"
                  src="https://maps.google.com/maps?q=Nelamangala,Bengaluru&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  className="opacity-60 group-hover:opacity-90 transition-opacity grayscale"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                  loading="lazy"
                  allowFullScreen
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 text-[9px] tracking-[0.2em] font-bold text-white/60 uppercase">Open in Maps ↗</div>
              </div>
            </a>
            <p className="text-xs text-white/25 font-light leading-relaxed">
              Nelamangala, Bengaluru Rural<br />Karnataka, India
            </p>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[10px] tracking-[0.2em] font-bold text-white/20 uppercase">
            © MARUTII ROCKS. ALL RIGHTS RESERVED.
          </div>
          <a
            href="https://www.instagram.com/jellybriicks?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] tracking-[0.2em] font-bold text-white/25 hover:text-jelly-rust transition-colors uppercase"
          >
            INSTAGRAM
          </a>
        </div>
      </div>
    </footer>
  );
}
