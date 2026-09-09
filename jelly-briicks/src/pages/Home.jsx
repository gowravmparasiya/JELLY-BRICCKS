import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

/* ─── Accordion ──────────────────────────────────────────────── */
const AccordionItem = ({ title, content, idx }) => {
  const [open, setOpen] = useState(idx === 0);
  return (
    <div className="border-b border-white/[0.06]">
      <button onClick={() => setOpen(!open)} className="w-full py-7 flex justify-between items-center text-left group focus:outline-none">
        <span className="font-display text-2xl md:text-3xl text-white/80 group-hover:text-jelly-rust transition-colors">{title}</span>
        <span className="text-2xl text-white/20 transition-transform duration-300" style={{ transform: open ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4 }} className="overflow-hidden">
            <p className="text-white/40 font-light leading-relaxed pb-8 text-base max-w-xl">{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─── Material Filter ─────────────────────────────────────────── */
const MaterialFilter = () => {
  const [active, setActive] = useState('aggregates');
  const categories = {
    aggregates: [
      { name: '6MM AGGREGATE', image: '/assets/agg-6mm.jpg', desc: 'Precision crushed for fine concrete work.' },
      { name: '12MM AGGREGATE', image: '/assets/agg-12mm.jpg', desc: 'Optimal interlocking for structural slabs.' },
      { name: '20MM AGGREGATE', image: '/assets/agg-20mm.jpg', desc: 'High-strength foundation material.' },
      { name: 'M-SAND', image: '/assets/sand-1.jpg', desc: 'Hydro-cyclone washed concrete sand.' },
    ],
    bricks: [
      { name: '4" SOLID BRICK', image: '/assets/4-inch-bg.png', desc: 'Standard partition wall block.' },
      { name: '6" SOLID BRICK', image: '/assets/6-inch-bg.png', desc: 'Load-bearing exterior wall block.' },
      { name: '8" SOLID BRICK', image: '/assets/8-inch-bg.png', desc: 'Heavy-duty structural brick.' },
    ],
    aac: [
      { name: '4" AAC BLOCK', image: '/assets/4-inch-aac-bg.png', desc: 'Lightweight internal partition block.' },
      { name: '6" AAC BLOCK', image: '/assets/6-inch-bg.png', desc: 'Thermal insulated exterior block.' },
      { name: '8" AAC BLOCK', image: '/assets/8-inch-bg.png', desc: 'Maximum insulation and fire resistance.' },
    ],
  };
  return (
    <section className="px-8 md:px-20 py-32 border-b border-white/[0.06] relative overflow-hidden">
      <div className="absolute inset-0 bg-orb-rust opacity-40 pointer-events-none" />
      <div className="relative">
        <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-16 text-center">03 — BROWSE BY GRADE</div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-12 mb-16">
          {['aggregates', 'bricks', 'aac'].map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`text-xs tracking-[0.2em] font-bold uppercase pb-2 border-b-2 transition-all ${active === cat ? 'border-jelly-rust text-jelly-rust' : 'border-transparent text-white/30 hover:text-white'}`}
            >
              {cat === 'aac' ? 'AAC Blocks' : cat}
            </button>
          ))}
        </div>
        <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories[active].map((item, idx) => (
            <Link to={`/products`} key={idx} className="group glass glass-hover rounded-2xl overflow-hidden block">
              <div className="aspect-square overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-5">
                <h4 className="font-display text-xl text-white mb-1 group-hover:text-jelly-rust transition-colors">{item.name}</h4>
                <p className="text-xs text-white/40 font-light">{item.desc}</p>
              </div>
            </Link>
          ))}
        </motion.div>
        <div className="flex justify-center mt-14">
          <Link to="/products" className="px-10 py-3 text-[11px] tracking-[0.2em] font-bold uppercase border border-white/15 text-white/60 hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300">
            VIEW FULL CATALOG
          </Link>
        </div>
      </div>
    </section>
  );
};

/* ─── Horizontal Scroll ───────────────────────────────────────── */
const HorizontalScroll = () => {
  const featured = [
    { title: 'PREMIUM AAC', sub: 'Lightweight masonry', img: '/assets/6-inch-bg.png' },
    { title: '20MM AGGREGATE', sub: 'Structural grade', img: '/assets/agg-20mm.jpg' },
    { title: 'SOLID BRICK', sub: 'Load-bearing excellence', img: '/assets/4-inch-bg.png' },
    { title: 'M-SAND', sub: 'Zero-silt washed sand', img: '/assets/sand-1.jpg' },
    { title: '6MM AGGREGATE', sub: 'Fine concrete mix', img: '/assets/agg-6mm.jpg' },
  ];
  return (
    <section className="py-24 border-b border-white/[0.06] overflow-hidden bg-[#050505]">
      <div className="px-8 md:px-20 mb-14 flex justify-between items-end">
        <div>
          <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-4">FEATURED STRUCTURAL MATERIALS</div>
          <h2 className="font-display text-4xl md:text-5xl text-white">Engineered Additions<span className="text-jelly-rust">.</span></h2>
        </div>
      </div>
      <div className="flex overflow-x-auto gap-6 px-8 md:px-20 pb-8 no-scrollbar snap-x">
        {featured.map((item, idx) => (
          <div key={idx} className="min-w-[300px] md:min-w-[380px] aspect-[3/4] snap-start relative group overflow-hidden rounded-2xl glass cursor-pointer shrink-0">
            <img src={item.img} alt={item.title} className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 group-hover:scale-105 transition-all duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <p className="text-[10px] tracking-[0.2em] text-white/50 uppercase mb-2">{item.sub}</p>
              <h3 className="font-display text-3xl text-white group-hover:text-jelly-rust transition-colors duration-500">{item.title}</h3>
              <div className="h-px w-0 bg-jelly-rust mt-3 group-hover:w-10 transition-all duration-500" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ─── Main Home ───────────────────────────────────────────────── */
export default function Home() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);

  const stats = [
    { value: '50+', label: 'Years of Legacy', sub: 'Est. 1975, Bhuj Kutch' },
    { value: '3', label: 'Generations', sub: 'Family craftsmanship' },
    { value: '4', label: 'Material Lines', sub: 'Aggregates • Bricks • AAC • Sand' },
    { value: '10K+', label: 'Tonnes Delivered', sub: 'Across Karnataka & beyond' },
  ];

  const materials = [
    { num: '01', title: 'AGGREGATES', subtitle: 'Crushed stone, graded with discipline.', description: 'From the quarry to the pour — precision-graded granite aggregates for structural concrete.', img: '/assets/aggregates.png' },
    { num: '02', title: 'BRICKS & BLOCKS', subtitle: 'The building unit, reconsidered.', description: 'Mist-cured solid cement bricks delivering 10+ N/mm² compressive strength.', img: '/assets/4-inch-bg.png' },
    { num: '03', title: 'AAC BLOCKS', subtitle: 'Thermal precision for modern walls.', description: 'Autoclaved aerated concrete — 30% HVAC savings, 4-hour fire resistance.', img: '/assets/4-inch-aac-bg.png' },
  ];

  const processItems = [
    { title: 'The Quarry & Crushing', content: 'Our aggregates are sourced from prime granite reserves. Multi-stage crushing and VSI technology ensure perfectly cubical particle shapes for concrete interlocking.' },
    { title: 'M-Sand Washing Process', content: 'Raw crushed sand passes through state-of-the-art hydro-cyclone washing plants — removing deleterious silt and balancing micro-fines to outperform river sand.' },
    { title: 'High-Pressure Autoclaving', content: 'Our AAC blocks undergo 12 hours of high-pressure steam curing — forming the tobermorite crystalline structure that gives exceptional strength at a fraction of the weight.' },
    { title: 'Mist-Curing Solid Bricks', content: 'Controlled 90%+ humidity mist chambers for 72 hours. Maximum cement hydration, zero shrinkage cracks, and compressive strength beyond 10 N/mm².' },
  ];

  return (
    <div className="bg-[#080808] text-white font-body overflow-x-hidden">

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <motion.div
          initial={{ scale: 1.12 }} animate={{ scale: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/assets/hero_bg.jpg)', filter: 'brightness(0.35)', y }}
        />
        {/* Rust orb */}
        <div className="absolute inset-0 bg-orb-rust-top pointer-events-none" />
        {/* Grain overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }} />

        {/* Content */}
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto pt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[10px] tracking-[0.5em] font-bold text-jelly-rust uppercase mb-10"
          >
            MARUTII ROCKS PRESENTS
          </motion.div>

          <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 0.4 }}
            className="font-display text-6xl md:text-8xl lg:text-[8rem] text-white leading-[1.05] mb-8"
          >
            <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}>Structure is a Story.</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block italic text-jelly-rust text-glow-rust" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, delay: 0.55, ease: [0.33, 1, 0.68, 1] }}>We Write it in Stone.</motion.span></span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.7 }}
            className="text-base md:text-lg text-white/50 font-light max-w-2xl mx-auto mb-14 leading-relaxed"
          >
            Premium solid cement bricks, AAC blocks, and crushed aggregates. Three generations of engineering integrity delivered across India.
          </motion.p>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Link to="/products" className="px-10 py-4 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust">
              EXPLORE CATALOG
            </Link>
            <Link to="/contact" className="px-10 py-4 border border-white/20 text-white/70 text-[11px] font-bold tracking-[0.2em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300 backdrop-blur-sm">
              GET IN TOUCH
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[9px] tracking-[0.4em] text-white/30 uppercase">Scroll</span>
          <div className="w-px h-14 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </section>

      {/* ── Intro ─────────────────────────────────────────────── */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-16">01 — THE MATERIAL</div>
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16">
          <h2 className="font-display text-5xl md:text-7xl text-white leading-[1.1] lg:w-1/2">
            <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}>Every structure</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}>begins with material<span className="text-jelly-rust">.</span></motion.span></span>
          </h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.2 }}
            className="text-xl text-white/40 leading-relaxed font-light lg:w-1/3"
          >
            Before a wall becomes a home, before a home becomes a memory — there is stone, crushed and graded; there is brick, formed and finished. This is where Marutii Rocks lives.
          </motion.p>
        </div>
      </section>

      {/* ── Stats Bento Grid ──────────────────────────────────── */}
      <section className="px-8 md:px-20 py-20 border-b border-white/[0.06]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-8 flex flex-col"
            >
              <span className="font-display text-5xl md:text-6xl text-jelly-rust mb-3 text-glow-rust">{s.value}</span>
              <span className="text-sm font-semibold text-white/80 tracking-wide mb-1">{s.label}</span>
              <span className="text-xs text-white/30 font-light">{s.sub}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Materials Grid ────────────────────────────────────── */}
      <section className="border-b border-white/[0.06]">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          {materials.map((m, idx) => (
            <motion.div key={m.num} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="group bg-[#080808] hover:bg-[#0f0f0f] transition-colors duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img src={m.img} alt={m.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent opacity-80" />
              </div>
              <div className="p-10">
                <div className="flex justify-between mb-6">
                  <h3 className="font-display text-4xl text-white uppercase group-hover:text-jelly-rust transition-colors">{m.title}</h3>
                  <span className="text-xs text-white/20 font-bold">{m.num}</span>
                </div>
                <p className="font-display italic text-xl text-white/60 mb-4">{m.subtitle}</p>
                <p className="text-sm text-white/35 leading-relaxed font-light">{m.description}</p>
                <Link to="/products" className="mt-8 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold uppercase text-white/40 group-hover:text-jelly-rust transition-colors border-b border-white/10 group-hover:border-jelly-rust pb-1">
                  EXPLORE MATERIAL <span>↗</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Horizontal Scroll ─────────────────────────────────── */}
      <HorizontalScroll />

      {/* ── Craftsmanship Accordion ───────────────────────────── */}
      <section className="px-8 md:px-20 py-32 border-b border-white/[0.06]">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="lg:w-1/2">
            <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-14">02 — MANUFACTURING & CRAFT</div>
            <h2 className="font-display text-5xl md:text-7xl text-white leading-[1.1] mb-8">
              <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}>The Science</motion.span></span>
              <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}>of Strength<span className="text-jelly-rust">.</span></motion.span></span>
            </h2>
            <p className="text-white/40 font-light leading-relaxed mb-12 max-w-md">
              From raw granite to mist-curing chambers — every process engineered to maximise structural integrity.
            </p>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl glass">
              <img src="/assets/vintage_crusher.jpg" alt="Quarry" className="w-full h-full object-cover opacity-60 hover:opacity-80 hover:grayscale-0 grayscale transition-all duration-1000" />
            </div>
          </div>
          <div className="lg:w-1/2 flex flex-col justify-center">
            {processItems.map((item, idx) => (
              <AccordionItem key={idx} {...item} idx={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Browse by Grade ───────────────────────────────────── */}
      <MaterialFilter />

      {/* ── CTA Strip ─────────────────────────────────────────── */}
      <section className="relative py-32 px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust pointer-events-none" />
        <div className="relative text-center max-w-3xl mx-auto">
          <h2 className="font-display text-5xl md:text-7xl text-white mb-8">
            <span className="block overflow-hidden pb-2"><motion.span className="block" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}>Ready to build</motion.span></span>
            <span className="block overflow-hidden"><motion.span className="block italic text-jelly-rust" initial={{ y: "100%" }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: [0.33, 1, 0.68, 1] }}>something lasting?</motion.span></span>
          </h2>
          <p className="text-white/40 font-light mb-12 leading-relaxed">Get in touch with our team and let us support your next project with the right material.</p>
          <Link to="/contact" className="px-14 py-5 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust">
            START A CONVERSATION
          </Link>
        </div>
      </section>

    </div>
  );
}
