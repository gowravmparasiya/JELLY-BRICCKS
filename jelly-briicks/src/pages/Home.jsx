import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import SplitText from '../components/SplitText';
import ImageReveal from '../components/ImageReveal';
import CountUp from '../components/CountUp';
import Magnetic from '../components/Magnetic';
import Sustainability from '../components/Sustainability';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import { WaterCuringHighlight } from '../components/WaterDroplets';

/* ─── Accordion ──────────────────────────────────────────────── */
const AccordionItem = ({ title, content, idx, waterAccent }) => {
  const [open, setOpen] = useState(idx === 0);
  return (
    <div className={`border-b transition-colors duration-300 ${open ? 'border-jelly-rust/40' : 'border-white/[0.06]'}`}>
      <button onClick={() => setOpen(!open)} className="w-full py-7 flex justify-between items-center gap-6 text-left group focus:outline-none cursor-pointer">
        <div className="flex items-baseline gap-5">
          <span className={`text-[10px] tracking-[0.2em] font-bold transition-colors ${open ? 'text-jelly-rust' : 'text-white/30 group-hover:text-white/60'}`}>
            0{idx + 1}
          </span>
          <span className={`font-display text-2xl md:text-3xl transition-colors ${open ? 'text-white' : 'text-white/80 group-hover:text-jelly-rust'}`}>
            {waterAccent ? (
              <span className="inline-flex flex-wrap items-center gap-2">
                <span>04 ·</span>
                <WaterCuringHighlight className="text-xl md:text-2xl">
                  Normal Open Water Curing (15–21 Days)
                </WaterCuringHighlight>
              </span>
            ) : (
              title
            )}
          </span>
        </div>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          className={`text-2xl shrink-0 transition-colors ${open ? 'text-jelly-rust' : 'text-white/30 group-hover:text-white/60'}`}
        >
          +
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-white/60 font-light leading-relaxed pb-8 pl-9 text-base max-w-xl">{content}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ─── Horizontal Scroll (Sticky + Scroll-Driven Track) ─────────── */
const HorizontalScroll = () => {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const [maxTranslate, setMaxTranslate] = useState(0);
  const [viewportH, setViewportH] = useState(800);

  const isSectionInView = useInView(stickyRef, { once: true, amount: 'some' });

  const featured = [
    { title: '4" SOLID BLOCK', sub: 'Partition walling', img: '/assets/4-inch-block-bg.png', href: '/products/solid-cement-blocks/4-inch' },
    { title: '6" SOLID BLOCK', sub: 'In active residential builds', img: '/assets/house-solid-blocks.jpg', href: '/products/solid-cement-blocks/6-inch' },
    { title: '6" AAC BLOCK', sub: 'Lightweight wire-cut unit', img: '/assets/aac-6inch.jpg', href: '/products/aac-blocks/6-inch' },
    { title: 'M-SAND', sub: 'Graded concrete sand', img: '/assets/sand-2.jpg', href: '/products/sand/m-sand' },
    { title: '20mm Aggregate', sub: 'Structural grade', img: '/assets/agg-20mm.jpg', href: '/products/aggregates/20mm' },
    { title: '6mm Aggregate (Baby Jelly)', sub: 'Nominal 6 mm · Core block & precast mix', img: '/assets/agg-6mm.jpg', href: '/products/aggregates/6mm' },
  ];

  useEffect(() => {
    const updateDimensions = () => {
      if (!stickyRef.current || !trackRef.current) return;
      const containerW = stickyRef.current.clientWidth;
      const trackW = trackRef.current.scrollWidth;
      setMaxTranslate(Math.max(0, trackW - containerW));
      setViewportH(window.innerHeight);
    };

    updateDimensions();
    const ro = new ResizeObserver(updateDimensions);
    if (stickyRef.current) ro.observe(stickyRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', updateDimensions);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section
      ref={sectionRef}
      style={{ height: maxTranslate > 0 ? `${viewportH + maxTranslate}px` : '180dvh' }}
      className="relative bg-[#050505] border-b border-white/[0.06]"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 h-[100dvh] w-full flex flex-col justify-center overflow-hidden pt-24 pb-8"
      >
        <div className="px-8 md:px-20 mb-6 md:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-3">
              FEATURED STRUCTURAL MATERIALS
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-white">
              <SplitText>Featured Materials</SplitText>
              <span className="text-jelly-rust">.</span>
            </h2>
          </div>

          {/* Subtle scroll progress bar */}
          <div className="w-32 md:w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
              className="h-full bg-jelly-rust"
            />
          </div>
        </div>

        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex gap-6 px-8 md:px-20 w-max will-change-transform"
        >
          {featured.map((item, idx) => (
            <Link
              to={item.href}
              key={idx}
              className="w-[72vw] sm:w-[290px] md:w-[340px] aspect-[3/4] relative group overflow-hidden rounded-2xl glass cursor-pointer shrink-0 block"
            >
              <ImageReveal
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full"
                direction="left"
                delay={idx * 0.08}
                animateNow={isSectionInView}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent z-20" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-30">
                <p className="text-[10px] tracking-[0.2em] text-white/60 uppercase mb-2">{item.sub}</p>
                <h3 className="font-display text-3xl text-white group-hover:text-jelly-rust transition-colors duration-500">
                  {item.title}
                </h3>
                <div className="h-px w-0 bg-jelly-rust mt-3 group-hover:w-10 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* ─── Material Filter ─────────────────────────────────────────── */
const MaterialFilter = () => {
  const [active, setActive] = useState('blocks');
  const categories = {
    blocks: [
      { name: '4" SOLID BLOCK', image: '/assets/4-inch-block-bg.png', desc: '400×200×100 mm hydro-pressed block (~6 N/mm²).', href: '/products/solid-cement-blocks/4-inch' },
      { name: '6" SOLID BLOCK', image: '/assets/6-inch-solid-main.png', desc: '400×200×150 mm structural walling block.', href: '/products/solid-cement-blocks/6-inch' },
      { name: '8" SOLID BLOCK', image: '/assets/8-inch-solid-blocks.jpg', desc: '400×200×200 mm heavy perimeter & plinth block.', href: '/products/solid-cement-blocks/8-inch' },
    ],
    aac: [
      { name: '4" AAC BLOCK', image: '/assets/aac-4inch.jpg', desc: '600×200×100 mm lightweight internal partition unit.', href: '/products/aac-blocks/4-inch' },
      { name: '6" AAC BLOCK', image: '/assets/aac-6inch.jpg', desc: '600×200×150 mm multi-storey & villa walling.', href: '/products/aac-blocks/6-inch' },
      { name: '8" AAC BLOCK', image: '/assets/aac-8inch-stack.jpg', desc: '600×200×200 mm high-insulation exterior block.', href: '/products/aac-blocks/8-inch' },
    ],
    aggregates: [
      { name: '6mm Aggregate (Baby Jelly)', image: '/assets/agg-6mm.jpg', desc: 'Nominal 6 mm · Core block manufacturing & precast mix.', href: '/products/aggregates/6mm' },
      { name: '12mm Aggregate', image: '/assets/agg-12mm.jpg', desc: 'Uniform interlocking for structural slabs.', href: '/products/aggregates/12mm' },
      { name: '20mm Aggregate', image: '/assets/agg-20mm.jpg', desc: 'High-strength foundation stone.', href: '/products/aggregates/20mm' },
      { name: '40mm Aggregate', image: '/assets/agg-40mm.jpg', desc: 'Heavy grade mass concrete stone.', href: '/products/aggregates/40mm' },
    ],
    sand: [
      { name: 'M-SAND', image: '/assets/sand-2.jpg', desc: 'Crushed concrete-grade fine aggregate.', href: '/products/sand/m-sand' },
      { name: 'P-SAND', image: '/assets/sand-1.jpg', desc: 'Fine sieved plastering sand for smooth finishes.', href: '/products/sand/p-sand' },
      { name: 'C-SAND', image: '/assets/c-sand.jpg', desc: 'Coarse-graded concrete & blockwork mortar sand.', href: '/products/sand/c-sand' },
    ],
  };

  return (
    <section className="px-8 md:px-20 py-32 border-b border-white/[0.06] relative overflow-hidden">
      <div className="absolute inset-0 bg-orb-rust opacity-40 pointer-events-none" />
      <div className="relative">
        <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-16 text-center">03 — BROWSE BY GRADE</div>
        
        {/* Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center gap-6 md:gap-12 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap mb-14 md:mb-16 py-2 px-1">
          {['blocks', 'aac', 'aggregates', 'sand'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`relative shrink-0 text-xs tracking-[0.2em] font-bold uppercase pb-2.5 transition-colors cursor-pointer ${
                active === cat ? 'text-jelly-rust' : 'text-white/50 hover:text-white'
              }`}
            >
              {cat === 'blocks' ? 'Solid Blocks' : cat === 'aac' ? 'AAC Blocks' : cat === 'sand' ? 'Sands' : 'Aggregates'}
              {active === cat && (
                <motion.div
                  layoutId="home-grade-underline"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-jelly-rust"
                />
              )}
            </button>
          ))}
        </div>
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories[active].map((item, idx) => (
            <Link to={item.href} key={idx} className="group glass glass-hover rounded-2xl overflow-hidden block relative">
              <div className="aspect-square overflow-hidden">
                <img src={item.image} alt={item.name} loading="lazy" decoding="async" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              </div>
              <div className="p-5">
                <h4 className="font-display text-xl text-white mb-1 group-hover:text-jelly-rust transition-colors">{item.name}</h4>
                <p className="text-xs text-white/60 font-light">{item.desc}</p>
                <div className="mt-3 text-[9px] tracking-[0.2em] font-bold uppercase text-jelly-rust/80 group-hover:text-jelly-rust">
                  VIEW BRIEFING →
                </div>
                <div className="h-[1px] w-0 bg-jelly-rust mt-3 group-hover:w-12 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </motion.div>
        <div className="flex justify-center mt-14">
          <Magnetic>
            <Link to="/products" className="px-10 py-3 text-[11px] tracking-[0.2em] font-bold uppercase border border-white/15 text-white/60 hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300 inline-block">
              VIEW FULL CATALOG
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
};


/* ─── Main Home ───────────────────────────────────────────────── */
export default function Home({ ready = true }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 900], [0, 220]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  const stats = [
    { value: '50', suffix: '+', label: 'Years of Legacy', sub: 'Est. 1975, Kutch Bhuj' },
    { value: '3', suffix: '', label: 'Generations', sub: 'Family craftsmanship' },
    { value: '4', suffix: '', label: 'Material Lines', sub: 'Solid Blocks · AAC · Aggregates · Sands' },
    { value: '100', suffix: 'K+', label: 'Tonnes Delivered', sub: 'Bengaluru Service Coverage' },
  ];

  const materials = [
    { num: '01', title: 'SOLID BLOCKS', subtitle: 'Hydro-Pressed Solid Cement Blocks (4", 6", 8")', description: 'Nominal 400×200mm concrete blocks (~6 N/mm² approx.) formed on automatic hydraulic presses from 6 mm aggregates and naturally water-cured 15–21 days.', img: '/assets/6-inch-solid-blocks.jpg', href: '/products?category=blocks' },
    { num: '02', title: 'AAC BLOCKS', subtitle: 'Autoclaved Aerated Concrete Blocks (4", 6", 8")', description: 'Lightweight precision wire-cut 600×200mm white AAC blocks engineered for reduced structural dead-load and clean thin-bed jointing.', img: '/assets/site-6inch-aac-blocks.jpg', href: '/products?category=aac' },
    { num: '03', title: 'AGGREGATES', subtitle: 'Crushed Stone Aggregates (6mm, 12mm, 20mm, 40mm)', description: 'Selected 6mm, 12mm, 20mm, and 40mm fractions supplied for block manufacturing, precast work, and specified concrete mixes.', img: '/assets/agg-20mm.jpg', href: '/products?category=aggregates' },
    { num: '04', title: 'SANDS', subtitle: 'M-Sand, P-Sand & C-Sand', description: 'Crushed rock construction sands graded for concrete batching, blockwork mortar, and wall plastering per project mix specs.', img: '/assets/sand-2.jpg', href: '/products?category=sand' },
  ];

  const processItems = [
    { title: '01 · Material Selection & Mixing', content: 'Selected 6 mm aggregates, stone dust, and cement are proportioned and mixed uniformly with water before entering press moulds.' },
    { title: '02 · Automatic Hydraulic Pressing', content: 'Our solid cement blocks undergo controlled moulding and hydraulic compaction (~6 N/mm² approx.) for consistent nominal dimensions and defined edges.' },
    { title: '03 · Mechanical Handling', content: 'Forklifts and mechanical block grabbers move fresh cured-yard stacks methodically to protect edges during curing and staging.' },
    { title: '04 · Normal Open Water Curing (15–21 Days)', waterAccent: true, content: 'Blocks undergo normal open water curing in outdoor curing yards — generally 15 days and up to 21 days depending on batch schedules and ambient weather.' },
  ];

  return (
    <div className="bg-[#080808] text-white font-body overflow-clip">
      <SeoHead
        title="JELLY BRIICKS | Construction Materials Manufacturer & Supplier in Nelamangala, Bengaluru"
        description="WE BUILT THE BASE. JELLY BRIICKS by MARUTII ROCKS manufactures hydro-pressed solid cement blocks & AAC blocks and supplies crushed granite aggregates, M-Sand, P-Sand, and C-Sand in Nelamangala, Bengaluru."
        keywords={[
          'Jelly Briicks',
          'Marutii Rocks',
          'solid cement blocks Bengaluru',
          'solid cement blocks Nelamangala',
          'solid cement bricks Bengaluru',
          '4 inch solid cement block',
          '6 inch solid cement block',
          '8 inch solid cement block',
          'AAC blocks Bengaluru',
          '4 inch AAC block',
          '6 inch AAC block',
          '8 inch AAC block',
          'crushed granite aggregates Bengaluru',
          '6mm baby jelly',
          '12mm 20mm 40mm aggregate',
          'stone dust Nelamangala',
          'M-Sand Bengaluru',
          'P-Sand plastering sand',
          'C-Sand Bengaluru',
        ]}
        path="/"
        schema={{
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: 'JELLY BRIICKS — Hydro-Pressed Solid Cement Blocks, AAC Blocks & Aggregates',
          description:
            'Manufacturer and direct supplier of hydro-pressed solid cement blocks, AAC blocks, crushed granite aggregates, M-Sand, P-Sand, and C-Sand serving Bengaluru from Nelamangala.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#localbusiness` },
        }}
      />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[100dvh] flex flex-col justify-between pb-0 overflow-hidden">
        {/* Background with lightweight GPU parallax — Active quarry */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.42 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="absolute inset-0 bg-cover will-change-transform pointer-events-none"
          style={{ backgroundImage: 'url(/assets/granite-quarry.jpg)', backgroundPosition: 'center 68%', y: heroY }}
        />
        {/* High-contrast dark vignette & radial scrim for crisp typography readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 60% at 50% 48%, rgba(8,8,8,0.78) 0%, rgba(8,8,8,0.62) 55%, rgba(8,8,8,0.94) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-[#080808] pointer-events-none" />
        {/* Rust orb */}
        <div className="absolute inset-0 bg-orb-rust-top pointer-events-none" />

        {/* Content — generous top clearance below fixed navbar so kicker & headline never clip */}
        <motion.div 
          className="relative z-10 text-center px-6 max-w-6xl mx-auto my-auto pt-28 md:pt-32 pb-6 sm:pb-8"
          style={{ opacity: heroOpacity }}
        >
          <h1 className="font-display text-[clamp(2.25rem,9.5vw,3.5rem)] md:text-[clamp(3.5rem,min(7.6vw,10.4vh),6.5rem)] text-white leading-[1.08] mb-2.5 sm:mb-3 drop-shadow-[0_4px_24px_rgba(0,0,0,0.85)]">
            <span className="block overflow-hidden pb-1">
              <motion.span className="block md:whitespace-nowrap" initial={{ y: '100%' }} animate={ready ? { y: 0 } : { y: '100%' }} transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}>
                We Built The Base.
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2 -mt-1">
              <motion.span className="block italic text-jelly-rust text-glow-rust md:whitespace-nowrap" initial={{ y: '100%' }} animate={ready ? { y: 0 } : { y: '100%' }} transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}>
                Blocks &amp; Aggregates.
              </motion.span>
            </span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.75, delay: 0.34 }}
            className="text-sm sm:text-base md:text-lg text-white/80 font-light max-w-2xl mx-auto leading-snug sm:leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
          >
            Hydro-pressed solid cement &amp; AAC blocks alongside aggregates, serving across Nelamangala, Bengaluru.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ duration: 0.75, delay: 0.44 }}
            className="mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5"
          >
            <Magnetic>
              <Link
                to="/products"
                className="inline-flex items-center justify-center min-w-[205px] px-7 py-3.5 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust rounded-xl border border-transparent"
              >
                EXPLORE PRODUCTS
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                to="/estimator"
                className="inline-flex items-center justify-center min-w-[205px] px-7 py-3.5 border border-white/30 text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300 bg-black/55 backdrop-blur-sm rounded-xl"
              >
                CALCULATE REQUIREMENTS
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* ── Spec Marquee Strip (continuous linear loop with 2 identical strips) ── */}
        <div className="relative z-10 w-full border-y border-white/[0.06] bg-[#050505]/95 py-3 overflow-hidden select-none shrink-0">
          <div className="flex flex-nowrap w-max animate-marquee">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                aria-hidden={dup === 1 ? 'true' : undefined}
                className="flex shrink-0 items-center gap-12 pr-12 text-[10px] tracking-[0.3em] font-bold uppercase text-white/45 whitespace-nowrap"
              >
                <span>Hydro-Pressed Solid Cement Blocks (~6 N/mm²)</span>
                <span className="text-jelly-rust">◆</span>
                <span>AAC Blocks (4" · 6" · 8")</span>
                <span className="text-jelly-rust">◆</span>
                <WaterCuringHighlight compact>15–21 Days Normal Water Curing</WaterCuringHighlight>
                <span className="text-jelly-rust">◆</span>
                <span>6mm · 12mm · 20mm · 40mm Aggregates</span>
                <span className="text-jelly-rust">◆</span>
                <span>M-Sand · P-Sand · C-Sand</span>
                <span className="text-jelly-rust">◆</span>
                <span>Nelamangala · Bengaluru Service</span>
                <span className="text-jelly-rust">◆</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Intro ─────────────────────────────────────────────── */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06]">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-16">
          <h2 className="font-display text-5xl md:text-7xl text-white leading-[1.1] lg:w-1/2">
            <SplitText delay={0}>Sourced straight from</SplitText>
            <br />
            <SplitText delay={0.15}>the quarry</SplitText><span className="text-jelly-rust">.</span>
          </h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.7, delay: 0.15 }}
            className="text-xl text-white/60 leading-relaxed font-light lg:w-1/3"
          >
            Our Nelamangala quarry is the stone origin behind our materials — crushed aggregates, construction sands, and hydro-pressed water-cured solid cement blocks coordinated from plant to Bengaluru sites.
          </motion.p>
        </div>
      </section>

      {/* ── Stats Bento Grid (with CountUp) ─────────────────────── */}
      <section className="px-8 md:px-20 py-20 border-b border-white/[0.06]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden glass glass-hover rounded-2xl p-8 flex flex-col"
            >
              <div className="absolute top-0 left-0 h-[2px] w-0 bg-jelly-rust group-hover:w-full transition-all duration-500" />
              <span className="absolute top-6 right-6 text-[10px] tracking-[0.2em] font-bold text-white/25 group-hover:text-jelly-rust/70 transition-colors">
                0{i + 1}
              </span>
              <div className="font-display text-5xl md:text-6xl text-jelly-rust mb-3 text-glow-rust">
                <CountUp end={s.value} suffix={s.suffix} duration={2.5} />
              </div>
              <span className="text-sm font-semibold text-white/80 tracking-wide mb-1">{s.label}</span>
              <span className="text-xs text-white/50 font-light">{s.sub}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Materials Grid (with ImageReveal) ────────────────────── */}
      <section className="border-b border-white/[0.06]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.06]">
          {materials.map((m, idx) => (
            <motion.div key={m.num} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group bg-[#080808] hover:bg-[#0f0f0f] transition-colors duration-500 flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <ImageReveal
                  src={m.img}
                  alt={m.title}
                  className="w-full h-full"
                  direction={idx % 2 === 0 ? 'left' : 'up'}
                  delay={idx * 0.08}
                />
              </div>
              <div className="p-8 xl:p-9 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-baseline mb-5">
                    <h3 className="font-display text-3xl text-white uppercase group-hover:text-jelly-rust transition-colors">{m.title}</h3>
                    <span className="text-xs text-white/40 font-bold">{m.num}</span>
                  </div>
                  <p className="font-display italic text-lg text-white/65 mb-3">{m.subtitle}</p>
                  <p className="text-sm text-white/50 leading-relaxed font-light">{m.description}</p>
                </div>
                <Link to={m.href} className="mt-8 w-max inline-flex items-center gap-2 text-[10px] tracking-[0.2em] font-bold uppercase text-white/65 group-hover:text-jelly-rust transition-colors border-b border-white/15 group-hover:border-jelly-rust pb-1">
                  EXPLORE LINE <span>↗</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Horizontal Scroll (GSAP Pinned) ─────────────────────── */}
      <HorizontalScroll />

      {/* ── Craftsmanship Accordion ───────────────────────────── */}
      <section className="px-8 md:px-20 py-32 border-b border-white/[0.06]">
        <div className="flex flex-col lg:flex-row gap-24">
          <div className="lg:w-1/2">
            <div className="text-[10px] tracking-[0.3em] text-white/45 font-bold uppercase mb-14">02 — MANUFACTURING & CRAFT</div>
            <h2 className="font-display text-5xl md:text-7xl text-white leading-[1.1] mb-8">
              <SplitText>The Science</SplitText>
              <br />
              <SplitText delay={0.1}>of Strength</SplitText><span className="text-jelly-rust">.</span>
            </h2>
            <p className="text-white/60 font-light leading-relaxed mb-12 max-w-md">
              From 6 mm aggregates and automatic hydraulic pressing to{' '}
              <WaterCuringHighlight>15–21 day normal open water curing</WaterCuringHighlight> — every stage follows controlled plant practice.
            </p>
            <div className="relative">
              <ImageReveal
                src="/assets/granite-quarry.jpg"
                alt="Active quarry excavation and aggregate tipper loading at Marutii Rocks"
                className="aspect-[4/3] rounded-2xl"
                imgClassName="object-[center_68%]"
                direction="up"
              />
              <span className="absolute bottom-4 left-4 z-30 text-[9px] tracking-[0.22em] font-bold uppercase px-3 py-1.5 rounded bg-black/80 border border-white/10 text-jelly-rust">
                MINING ORIGIN · NELAMANGALA QUARRY
              </span>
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

      {/* ── Sustainability ────────────────────────────────────── */}
      <Sustainability />

      {/* ── CTA Strip (with JELLY ESTIMATE callout) ──────────── */}
      <section className="relative py-32 px-8 md:px-20 overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust pointer-events-none" />
        <div className="relative text-center max-w-3xl mx-auto">
          <div className="text-[10px] tracking-[0.35em] text-jelly-rust font-bold uppercase mb-5">
            JELLY ESTIMATE · WE BUILT THE BASE.
          </div>
          <h2 className="font-display text-5xl md:text-7xl text-white mb-8">
            <SplitText>Know what you need</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.15}>before you build.</SplitText>
            </span>
          </h2>
          <p className="text-white/60 font-light mb-12 leading-relaxed">
            Calculate block and aggregate requirements for a wall, room, or house — or message our Nelamangala team directly for site availability and quotations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Magnetic>
              <Link to="/estimator" className="min-w-[220px] px-10 py-4 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust rounded-xl inline-block">
                OPEN MATERIAL ESTIMATOR
              </Link>
            </Magnetic>
            <Magnetic>
              <Link to="/contact" className="min-w-[220px] px-10 py-4 border border-white/25 text-white text-[11px] font-bold tracking-[0.2em] uppercase hover:border-jelly-rust hover:text-jelly-rust transition-all duration-300 bg-black/40 rounded-xl inline-block">
                TELL US WHAT YOU&apos;RE BUILDING
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* ── Homepage Bottom Tagline ───────────────────────────── */}
      <section className="border-t border-white/[0.06] bg-[#050505] py-16 md:py-20 px-6 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="font-display text-2xl sm:text-3xl md:text-4xl text-white/85 leading-snug tracking-tight mb-6">
            Quality in the product. Excellence in the process. Simplicity in the experience.
          </p>
          <div className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] sm:text-xs tracking-[0.34em] font-bold uppercase">
            <span className="text-white">JELLY BRIICKS</span>
            <span className="text-jelly-rust">WE BUILT THE BASE.</span>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
