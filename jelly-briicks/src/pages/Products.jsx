import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';
import WallAssembly from '../components/WallAssembly';
import { Helmet } from 'react-helmet-async';

const products = [
  // Bricks
  { id: 8, category: 'bricks', name: '4" Solid Brick', grade: 'Standard', img: '/assets/4-inch-bg.png', specs: ['Size: 400×200×100mm', 'Strength: 7.5 N/mm²', 'Use: Partition walls'] },
  { id: 9, category: 'bricks', name: '6" Solid Brick', grade: 'Heavy Duty', img: '/assets/6-inch-bg.png', specs: ['Size: 400×200×150mm', 'Strength: 10+ N/mm²', 'Use: Load-bearing'] },
  { id: 10, category: 'bricks', name: '8" Solid Brick', grade: 'Structural', img: '/assets/8-inch-bg.png', specs: ['Size: 400×200×200mm', 'Strength: 12 N/mm²', 'Use: Foundation/Plinth'] },

  // AAC Blocks
  { id: 11, category: 'aac', name: '4" AAC Block', grade: 'Lightweight', img: '/assets/4-inch-aac-bg.png', specs: ['Size: 600×200×100mm', 'Density: 550-650 kg/m³', 'Use: Internal partitions'] },
  { id: 12, category: 'aac', name: '6" AAC Block', grade: 'Standard Wall', img: '/assets/6-inch-bg.png', specs: ['Size: 600×200×150mm', 'Insulation: High', 'Use: Exterior walls'] },
  { id: 13, category: 'aac', name: '8" AAC Block', grade: 'Max Insulation', img: '/assets/8-inch-bg.png', specs: ['Size: 600×200×200mm', 'Fire: 4-hour rated', 'Use: High thermal walls'] },

  // Aggregates
  { id: 1, category: 'aggregates', name: '6mm Aggregate', grade: 'Fine Grade', img: '/assets/agg-6mm.jpg', specs: ['Size: 4–8mm', 'Shape: Cubical VSI', 'Use: Plastering mix, M20 concrete'] },
  { id: 2, category: 'aggregates', name: '12mm Aggregate', grade: 'Standard Grade', img: '/assets/agg-12mm.jpg', specs: ['Size: 10–14mm', 'Shape: Cubical VSI', 'Use: RCC slabs, beams, columns'] },
  { id: 3, category: 'aggregates', name: '20mm Aggregate', grade: 'Structural Grade', img: '/assets/agg-20mm.jpg', specs: ['Size: 18–22mm', 'Shape: Cubical VSI', 'Use: Foundation, M30+ concrete'] },
  { id: 4, category: 'aggregates', name: '40mm Aggregate', grade: 'Heavy Grade', img: '/assets/agg-40mm.jpg', specs: ['Size: 35–45mm', 'Shape: Cubical', 'Use: PCC, mass concrete, roads'] },

  // Sand
  { id: 5, category: 'sand', name: 'M-Sand (Concrete)', grade: 'Zone II — Concrete Grade', img: '/assets/sand-1.jpg', specs: ['Fineness Modulus: 2.6–3.0', 'Silt Content: <2%', 'Use: Structural concrete, RCC'] },
  { id: 6, category: 'sand', name: 'P-Sand (Plastering)', grade: 'Zone IV — Plaster Grade', img: '/assets/sand-2.jpg', specs: ['Fineness Modulus: 1.5–2.5', 'Silt Content: <3%', 'Use: Internal & external plastering'] },
  { id: 7, category: 'sand', name: 'C-Sand (Crushed Sand)', grade: 'Premium Finish', img: '/assets/c-sand.jpg', specs: ['Zero organic impurities', 'Hydro-cyclone washed', 'Use: High-grade concrete & plastering'] }
];

const filters = ['all', 'bricks', 'aac', 'aggregates', 'sand'];

export default function Products() {
  const [active, setActive] = useState('bricks');
  const filtered = active === 'all' ? products : products.filter(p => p.category === active);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">
      <Helmet>
        <title>Material Catalog | Jelly Briicks</title>
        <meta name="description" content="Browse our complete range of premium aggregates, solid cement bricks, AAC blocks, and manufactured sand." />
      </Helmet>

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-60 pointer-events-none" />
        <div className="relative">
          <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-8">MATERIAL CATALOG</div>
          <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <SplitText>Every Material,</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.1}>Purpose-Built.</SplitText>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }}
            className="text-lg text-white/60 font-light max-w-xl leading-relaxed"
          >
            Browse our complete range of aggregates, solid cement bricks, and AAC blocks — graded, tested, and certified.
          </motion.p>
        </div>
      </section>

      {/* ── Interactive Wall Assembly ── */}
      <WallAssembly />

      {/* Filter Tabs */}
      <section className="px-6 md:px-20 py-6 md:py-8 border-b border-white/[0.06] overflow-hidden">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6 md:gap-10 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap py-2 px-1">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`relative shrink-0 text-xs tracking-[0.2em] font-bold uppercase pb-2.5 transition-colors cursor-pointer ${
                  active === f ? 'text-jelly-rust' : 'text-white/50 hover:text-white'
                }`}
              >
                {f === 'aac' ? 'AAC Blocks' : f === 'all' ? 'All Products' : f === 'sand' ? 'Sand' : f}
                {active === f && (
                  <motion.div
                    layoutId="catalog-filter-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-jelly-rust"
                  />
                )}
              </button>
            ))}
          </div>
          <div className="hidden md:block text-[10px] tracking-[0.25em] text-white/40 font-bold uppercase shrink-0">
            {filtered.length} {filtered.length === 1 ? 'ITEM' : 'ITEMS'}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="px-8 md:px-20 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, idx) => (
            <motion.div
              key={`${active}-${p.id}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.15) }}
              className="glass glass-hover rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="p-8">
                <div className="text-[9px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">{p.grade}</div>
                <h3 className="font-display text-3xl text-white mb-5 group-hover:text-jelly-rust transition-colors">{p.name}</h3>
                <ul className="space-y-2 mb-6">
                  {p.specs.map((s, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-white/55 font-light">
                      <span className="w-1 h-1 rounded-full bg-jelly-rust shrink-0" />
                      {s}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold uppercase text-white/60 hover:text-jelly-rust transition-colors border-b border-white/15 hover:border-jelly-rust pb-1">
                  ENQUIRE <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
