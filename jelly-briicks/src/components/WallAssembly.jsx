import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';

const layers = [
  {
    id: 'structure',
    step: '01',
    name: '1. Structure',
    material: 'Aggregates & M-Sand',
    desc: 'The load-bearing core. Our 20mm & 40mm granite aggregates combined with washed M-Sand form high-strength M30+ grade structural concrete.',
    color: '#2a2a2a',
    bg: 'url(/assets/agg-20mm.jpg)',
    zIndex: 10,
  },
  {
    id: 'masonry',
    step: '02',
    name: '2. Masonry',
    material: 'AAC Blocks / Solid Bricks',
    desc: 'The thermal and physical barrier. Our precision mist-cured bricks and autoclaved blocks form perfectly plumb walls with exceptional fire resistance.',
    color: '#3d3836',
    bg: 'url(/assets/8-inch-bg.png)',
    zIndex: 20,
  },
  {
    id: 'plaster',
    step: '03',
    name: '3. Plaster',
    material: 'C-Sand (Plastering)',
    desc: 'The finishing foundation. Premium micro-fine crushed sand creates a perfectly smooth, zero-crack plastering surface ready for paint.',
    color: '#8b8b8b',
    bg: 'url(/assets/c-sand.jpg)',
    zIndex: 30,
  },
  {
    id: 'finish',
    step: '04',
    name: '4. Finish',
    material: 'Premium Paint / Facade',
    desc: 'The final aesthetic layer. Built upon the flawless geometry of Jelly Briicks materials, requiring less putty and fewer coats of paint.',
    color: '#C87A5D',
    bg: 'none',
    zIndex: 40,
  },
];

export default function WallAssembly() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [activeLayer, setActiveLayer] = useState(3);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.25) setActiveLayer(3);
    else if (latest < 0.5) setActiveLayer(2);
    else if (latest < 0.75) setActiveLayer(1);
    else setActiveLayer(0);
  });

  // Allow clicking a layer card to smoothly scroll directly to that depth in the assembly
  const scrollToLayer = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const progressByLayer = { 3: 0.05, 2: 0.35, 1: 0.62, 0: 0.92 };
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * (progressByLayer[idx] ?? 0);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} className="relative bg-[#030303] h-[280vh]">
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col lg:flex-row items-center gap-8 lg:gap-16 px-8 md:px-20 pt-24 pb-10 overflow-hidden border-b border-white/[0.06]">
        {/* Left: Interactive Visualizer */}
        <div className="w-full lg:w-1/2 h-[38vh] lg:h-[60vh] relative rounded-2xl overflow-hidden glass shadow-2xl border border-white/10">
          {/* Top-left depth badge & scroll rail */}
          <div className="absolute top-5 left-5 right-5 z-50 flex items-center justify-between pointer-events-none">
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase px-3 py-1.5 rounded bg-black/70 border border-white/10 text-jelly-rust">
              LAYER {layers[activeLayer].step} / 04
            </span>
            <div className="w-24 h-[2px] bg-white/15 rounded-full overflow-hidden">
              <motion.div
                style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                className="h-full bg-jelly-rust"
              />
            </div>
          </div>

          <AnimatePresence>
            {layers.map(
              (layer, idx) =>
                idx <= activeLayer && (
                  <motion.div
                    key={layer.id}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 bg-cover bg-center will-change-transform"
                    style={{
                      backgroundColor: layer.bg === 'none' ? layer.color : '#111',
                      backgroundImage: layer.bg !== 'none' ? layer.bg : 'none',
                      zIndex: layer.zIndex,
                    }}
                  >
                    {layer.bg !== 'none' && (
                      <div className="absolute inset-0 bg-black/45 pointer-events-none" />
                    )}
                    {layer.id === 'finish' && (
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(135deg, rgba(200,122,93,0.92) 0%, rgba(130,68,46,0.95) 100%)',
                        }}
                      />
                    )}
                    <div className="absolute bottom-6 left-6 p-4 bg-black/75 border border-white/10 rounded-xl">
                      <div className="text-[10px] tracking-widest uppercase text-white/55 mb-1">
                        {layer.name}
                      </div>
                      <div className="text-sm font-bold text-white tracking-widest">
                        {layer.material}
                      </div>
                    </div>
                  </motion.div>
                )
            )}
          </AnimatePresence>
        </div>

        {/* Right: Controls & Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-4">
            INTERACTIVE WALL ASSEMBLY
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white leading-tight mb-5">
            Interactive <br />
            <span className="italic text-white/50">Wall Assembly.</span>
          </h2>

          <p className="text-white/55 font-light leading-relaxed mb-8 max-w-lg text-sm md:text-base">
            Explore the cross-section layers from structural base aggregates to masonry blocks and fine plaster finish.
          </p>

          {/* Interactive Layer Stack */}
          <div className="flex flex-col gap-2.5 max-w-md">
            {[...layers].reverse().map((layer, reversedIdx) => {
              const actualIdx = 3 - reversedIdx;
              const isActive = activeLayer === actualIdx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => scrollToLayer(actualIdx)}
                  className={`text-left p-4 md:p-5 border-l-2 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-jelly-rust bg-white/[0.04]'
                      : 'border-white/[0.08] opacity-45 hover:opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs tracking-[0.2em] font-bold uppercase ${
                        isActive ? 'text-white' : 'text-white/50'
                      }`}
                    >
                      {layer.name}
                    </span>
                    <span className="text-[10px] tracking-widest text-jelly-rust font-bold">
                      {isActive ? 'ACTIVE' : layer.step}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-xs md:text-sm font-light leading-relaxed text-white/70 mt-2 overflow-hidden"
                      >
                        {layer.desc}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
