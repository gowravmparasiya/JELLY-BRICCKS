import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const projects = [
  { id: 1, name: 'Prestige Lakeside Habitat', category: 'Residential', location: 'Whitefield, Bengaluru', material: 'AAC Blocks + M-Sand', qty: '12,000 blocks', img: '/assets/hero_bg.jpg', tags: ['High-Rise', 'AAC', 'Thermal'] },
  { id: 2, name: 'Sobha Neopolis', category: 'Commercial', location: 'KIAL Road, Bengaluru', material: 'Aggregates + Solid Bricks', qty: '80 tonnes aggregate', img: '/assets/aggregates.png', tags: ['Foundation', 'Commercial', 'Grade 30'] },
  { id: 3, name: 'Brigade Cornerstone Utopia', category: 'Mixed-Use', location: 'JP Nagar, Bengaluru', material: '8" AAC Blocks', qty: '25,000 blocks', img: '/assets/8-inch-bg.png', tags: ['Fire-Rated', 'AAC', 'Large-Scale'] },
  { id: 4, name: 'BBMP Ward Roads Project', category: 'Infrastructure', location: 'Nelamangala, Bengaluru Rural', material: '20MM & 40MM Aggregates', qty: '200+ tonnes', img: '/assets/agg-20mm.jpg', tags: ['Infrastructure', 'Aggregate', 'Government'] },
  { id: 5, name: 'Adarsh Palm Retreat', category: 'Residential', location: 'Sarjapur Road, Bengaluru', material: 'Solid Bricks + M-Sand', qty: '15,000 bricks', img: '/assets/4-inch-bg.png', tags: ['Villa', 'Load-Bearing', 'Mist-Cured'] },
  { id: 6, name: 'Embassy Manyata Tech Park', category: 'Commercial', location: 'Hebbal, Bengaluru', material: 'AAC + Aggregates (Multiple grades)', qty: '50,000+ units', img: '/assets/vintage_crusher.jpg', tags: ['Large-Scale', 'Multi-Material', 'Corporate'] },
];

const filters = ['All', 'Residential', 'Commercial', 'Infrastructure', 'Mixed-Use'];

import { useState } from 'react';

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24">

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative">
          <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-8">PROJECT PORTFOLIO</div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6"
          >
            Built to<br /><span className="italic text-jelly-rust">Last a Lifetime.</span>
          </motion.h1>
          <p className="text-white/40 font-light max-w-xl leading-relaxed">
            A selection of landmark projects across Bengaluru and beyond — built on the foundation of Marutii Rocks materials.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-8 md:px-20 py-10 border-b border-white/[0.06] sticky top-24 z-30 bg-[#080808]/90 backdrop-blur-md">
        <div className="flex flex-wrap gap-3 md:gap-10">
          {filters.map(f => (
            <button key={f} onClick={() => setActive(f)}
              className={`text-xs tracking-[0.2em] font-bold uppercase pb-2 border-b-2 transition-all ${active === f ? 'border-jelly-rust text-jelly-rust' : 'border-transparent text-white/30 hover:text-white'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-8 md:px-20 py-20">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
          {filtered.map((p, idx) => (
            <motion.div key={p.id} layout initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="glass glass-hover rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {p.tags.map(t => (
                    <span key={t} className="text-[9px] tracking-[0.15em] font-bold uppercase px-2 py-1 glass rounded-full text-white/60">{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-8">
                <div className="text-[9px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">{p.category} — {p.location}</div>
                <h3 className="font-display text-2xl text-white group-hover:text-jelly-rust transition-colors mb-5">{p.name}</h3>
                <div className="space-y-2 text-xs text-white/35 font-light">
                  <p><span className="text-white/20 uppercase tracking-wider text-[9px]">Material:</span> {p.material}</p>
                  <p><span className="text-white/20 uppercase tracking-wider text-[9px]">Quantity:</span> {p.qty}</p>
                </div>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
