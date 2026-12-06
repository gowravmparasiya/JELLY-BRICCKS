import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MARUTII_SERVICES = [
  {
    code: '01 · QUARRY & CRUSHING',
    title: 'Granite Quarry & Aggregate Crushing',
    desc: 'Direct stone extraction and calibrated crushing producing 6mm, 12mm, 20mm, and 40mm aggregates alongside graded stone dust.',
  },
  {
    code: '02 · WALLING SYSTEMS',
    title: 'Hydro-Pressed Solid & AAC Blocks',
    desc: 'Automatic hydraulic-pressed Solid Cement Blocks cured naturally with open water (15–21 days) plus lightweight precision AAC Blocks in 4", 6", and 8" sizes.',
  },
  {
    code: '03 · SAND & BATCH SUPPLY',
    title: 'Engineered Crushed Sands & Dispatch',
    desc: 'Consistent M-Sand, P-Sand, and C-Sand graded for concrete mixes and wall plastering, coordinated from plant to Bengaluru project sites.',
  },
];

const OWNED_BRANDS = [
  {
    name: 'Jelly Briicks',
    category: 'Hydro-Pressed Blocks · AAC · Aggregates · Sands',
    description:
      'Flagship structural walling and aggregate brand delivering hydro-pressed Solid Cement Blocks (~6 N/mm² approx.), AAC Blocks, graded stone, and construction sands across Bengaluru.',
    logoType: 'image-dark',
    logoSrc: '/assets/logo.png',
    ctaLabel: 'Explore Materials',
    ctaHref: '/products',
  },
  {
    name: 'Naavsoch',
    category: 'Building Solutions · Marutii Rocks Group',
    description:
      'Dedicated vertical within the Marutii Rocks group extending the family commitment to dependable site materials, trade supply, and modern construction support.',
    logoType: 'monogram',
    ctaLabel: 'Connect With Us',
    ctaHref: '/contact',
  },
  {
    name: 'Antarr',
    category: 'UPVC Windows & Doors',
    description:
      'Architectural UPVC window and door systems engineered for acoustic insulation, weather sealing, and clean contemporary framing across residential and commercial builds.',
    logoType: 'image-light',
    logoSrc: '/assets/antarr-logo.png',
    ctaLabel: 'Enquire via Group',
    ctaHref: '/contact?notes=Antarr%20UPVC%20Windows%20%26%20Doors',
  },
];

export default function MarutiiGroup() {
  return (
    <section className="bg-[#080808] text-white border-t border-white/[0.06] py-20 md:py-28 px-6 md:px-12 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* About Marutii Rocks — Products & Services */}
        <div className="mb-16 md:mb-24">
          <div className="text-xs tracking-[0.2em] text-white/60 font-bold uppercase mb-8">
            04 &mdash; MARUTII ROCKS · PARENT ENTERPRISE
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white leading-[1.08]">
                Marutii Rocks<span className="text-jelly-rust">:</span>
                <br />
                <span className="italic text-white/65">Source to Structure.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-white/65 font-light text-base md:text-lg leading-relaxed">
                Headquartered in Nelamangala, Bengaluru, Marutii Rocks integrates hard-rock quarrying, multi-stage crushing, construction sands, hydro-pressed solid cement blocks, AAC blocks, and allied building lines under one accountable group.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MARUTII_SERVICES.map((srv, idx) => (
              <motion.div
                key={srv.code}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass rounded-2xl p-7 md:p-8 flex flex-col justify-between border border-white/[0.08]"
              >
                <div>
                  <div className="text-[10px] tracking-[0.22em] text-jelly-rust font-bold uppercase mb-4">
                    {srv.code}
                  </div>
                  <h3 className="font-display text-2xl text-white mb-3">{srv.title}</h3>
                  <p className="text-sm text-white/60 font-light leading-relaxed">{srv.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Brands Owned by Marutii Rocks */}
        <div className="pt-14 md:pt-20 border-t border-white/[0.06]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="text-[10px] tracking-[0.28em] text-jelly-rust font-bold uppercase mb-3">
                GROUP PORTFOLIO
              </div>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl text-white">
                Brands Owned by Marutii Rocks
              </h3>
            </div>
            <p className="text-xs md:text-sm text-white/50 font-light max-w-md">
              Specialized construction and architectural product lines operating under the Marutii Rocks banner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {OWNED_BRANDS.map((brand, idx) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass glass-hover rounded-2xl p-7 md:p-8 flex flex-col justify-between border border-white/[0.08]"
              >
                <div>
                  {/* Brand Logo Container */}
                  <div className="h-28 rounded-xl mb-6 flex items-center justify-center overflow-hidden border border-white/[0.08] bg-white/[0.02] px-6">
                    {brand.logoType === 'image-dark' && (
                      <img
                        src={brand.logoSrc}
                        alt={brand.name}
                        loading="lazy"
                        decoding="async"
                        className="max-h-14 w-auto object-contain"
                      />
                    )}
                    {brand.logoType === 'image-light' && (
                      <div className="bg-[#f8f7f4] rounded-lg px-5 py-2.5 flex items-center justify-center shadow-sm">
                        <img
                          src={brand.logoSrc}
                          alt={`${brand.name} — UPVC Windows & Doors`}
                          loading="lazy"
                          decoding="async"
                          className="h-14 w-auto object-contain"
                        />
                      </div>
                    )}
                    {brand.logoType === 'monogram' && (
                      <div className="flex items-center gap-3.5">
                        <div className="w-11 h-11 rounded-lg border border-jelly-rust/40 bg-jelly-rust/10 flex items-center justify-center">
                          <span className="font-display text-2xl text-jelly-rust leading-none">N</span>
                        </div>
                        <div className="text-left">
                          <div className="font-display text-2xl tracking-[0.14em] text-white uppercase leading-none">
                            Naavsoch
                          </div>
                          <div className="text-[9px] tracking-[0.26em] text-white/45 font-bold uppercase mt-1.5">
                            By Marutii Rocks
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="text-[10px] tracking-[0.22em] text-jelly-rust font-bold uppercase mb-2">
                    {brand.category}
                  </div>
                  <h4 className="font-display text-3xl text-white mb-3">{brand.name}</h4>
                  <p className="text-sm text-white/60 font-light leading-relaxed mb-6">
                    {brand.description}
                  </p>
                </div>

                <Link
                  to={brand.ctaHref}
                  className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] font-bold uppercase text-white/75 hover:text-jelly-rust transition-colors pt-4 border-t border-white/[0.06]"
                >
                  {brand.ctaLabel} <span>&rarr;</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
