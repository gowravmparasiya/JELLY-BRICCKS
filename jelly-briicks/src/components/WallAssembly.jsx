import { useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const Wall3DScene = lazy(() => import('./Wall3DScene'));

const getLayers = (blockType) => [
  {
    id: 'structure',
    step: '01',
    name: '1. Structure',
    material: '20mm / 40mm Aggregates & M-Sand',
    thickness: 'RCC + REBAR',
    desc: 'RCC plinth, column, and lintel frame cast using selected aggregates and concrete-grade sand per engineering design.',
  },
  blockType === 'aac'
    ? {
        id: 'blockwork',
        step: '02',
        name: '2. Blockwork (AAC)',
        material: 'Wire-Cut Modular AAC Blocks',
        thickness: '600×200 · 3 MM JOINT',
        desc: 'Larger modular precision wire-cut white AAC blocks (600 × 200 mm in 4", 6", or 8") laid with thin-bed adhesive for reduced structural dead-load and insulation.',
      }
    : {
        id: 'blockwork',
        step: '02',
        name: '2. Blockwork (SCB)',
        material: 'Hydro-Pressed Solid Cement Blocks',
        thickness: '400×200 · 100–200 MM',
        desc: 'Running-bond solid walling in nominal 4", 6", or 8" thickness — hydro-pressed solid cement blocks (~6 N/mm² approx., water-cured 15–21 days).',
      },
  {
    id: 'plaster',
    step: '03',
    name: '3. Plaster',
    material: 'P-Sand / C-Sand Cement Render',
    thickness: '12–15 MM',
    desc: 'Trowel-finished cement plaster render mixed with fine construction sand (P-Sand) for clean wall bonding and surface uniformity.',
  },
  {
    id: 'finish',
    step: '04',
    name: '4. Finish',
    material: 'Architectural Facade Coat',
    thickness: 'EXTERIOR',
    desc: 'Weather-shield exterior finish with architectural reveal grooves over true-plumb Jelly Briicks blockwork.',
  },
];

export default function WallAssembly({ blockType, onBlockTypeChange }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [internalBlockType, setInternalBlockType] = useState('scb');
  const activeBlockType = blockType ?? internalBlockType;
  const layers = getLayers(activeBlockType);

  const handleSelectBlockType = (nextType) => {
    setInternalBlockType(nextType);
    if (onBlockTypeChange) onBlockTypeChange(nextType);
  };

  const [activeLayer, setActiveLayer] = useState(3);
  const [scrollVal, setScrollVal] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollVal(latest);
    if (latest < 0.25) setActiveLayer(3);
    else if (latest < 0.5) setActiveLayer(2);
    else if (latest < 0.75) setActiveLayer(1);
    else setActiveLayer(0);
  });

  const scrollToLayer = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const progressByLayer = { 3: 0.04, 2: 0.34, 1: 0.6, 0: 0.92 };
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * (progressByLayer[idx] ?? 0);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const currentLayer = layers[activeLayer];

  return (
    <section ref={containerRef} className="relative bg-[#030303] h-[280vh]">
      <div className="sticky top-0 min-h-[100dvh] lg:h-[100dvh] w-full flex flex-col lg:flex-row items-center gap-5 lg:gap-12 px-6 md:px-16 lg:px-20 pt-24 pb-8 overflow-y-auto lg:overflow-hidden border-b border-white/[0.06]">
        {/* Left: Real-Time WebGL 3D Interactive Wall Assembly */}
        <div className="w-full lg:w-[54%] h-[300px] sm:h-[360px] lg:h-[66vh] shrink-0 relative rounded-2xl overflow-hidden glass border border-white/10">
          {/* Top HUD */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded bg-black/80 border border-white/10">
              <motion.span
                animate={{ opacity: [0.35, 1, 0.35], scale: [0.85, 1.15, 0.85] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-1.5 rounded-full bg-jelly-rust"
              />
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentLayer.step}
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-[10px] tracking-[0.22em] font-bold uppercase text-jelly-rust"
                >
                  COURSE {currentLayer.step} / 04
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-[9px] tracking-[0.2em] uppercase text-white/50">
                DRAG TO ORBIT 360°
              </span>
              <div className="w-16 sm:w-20 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  className="h-full bg-jelly-rust"
                />
              </div>
            </div>
          </div>

          {/* Real 3D WebGL Scene */}
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-[10px] tracking-[0.25em] uppercase text-white/40">
                Loading 3D Wall...
              </div>
            }
          >
            <Wall3DScene scrollProgress={scrollVal} activeLayer={activeLayer} blockType={activeBlockType} />
          </Suspense>

          {/* Bottom HUD: Animated Course Telemetry Bar (replaces removed option pills) */}
          <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between gap-3 pointer-events-none">
            {/* Animated Active Layer Material Telemetry */}
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/75 backdrop-blur-md border border-white/10 overflow-hidden">
              <motion.span
                animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-3 h-[2px] bg-jelly-rust rounded-full origin-left shrink-0"
              />
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentLayer.id}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[9px] sm:text-[10px] tracking-[0.18em] font-semibold uppercase text-white/85 whitespace-nowrap"
                >
                  {currentLayer.material}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Animated 4-Stage Course Timeline Indicator */}
            <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/75 backdrop-blur-md border border-white/10">
              {layers.map((layer, idx) => {
                const isActive = activeLayer === idx;
                return (
                  <div key={layer.id} className="relative flex items-center">
                    <motion.div
                      animate={{
                        width: isActive ? 22 : 6,
                        backgroundColor: isActive ? '#c87a5d' : 'rgba(255,255,255,0.22)',
                      }}
                      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                      className="h-1.5 rounded-full"
                    />
                  </div>
                );
              })}
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentLayer.thickness}
                  initial={{ opacity: 0, x: 4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.2 }}
                  className="hidden sm:inline ml-1.5 text-[9px] tracking-[0.16em] font-bold uppercase text-jelly-rust whitespace-nowrap"
                >
                  {currentLayer.thickness}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: Layer Controls & Briefing */}
        <div className="w-full lg:w-[46%] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-2.5"
          >
            INTERACTIVE 3D WALL ASSEMBLY
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-3xl md:text-5xl text-white leading-tight mb-3"
          >
            Interactive <br />
            <span className="italic text-white/50">Wall Assembly.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/55 font-light leading-relaxed mb-5 max-w-lg text-sm"
          >
            Drag to orbit the 3D structural wall in 360°, or scroll to animate and peel back every course from exterior finish down to reinforced RCC.
          </motion.p>

          {/* Blockwork Mode Switcher (SCB vs AAC) */}
          <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-white/[0.04] border border-white/10 mb-5 w-fit">
            {[
              { id: 'scb', label: 'Solid Blocks (SCB)' },
              { id: 'aac', label: 'AAC Blocks' },
            ].map((opt) => {
              const isSelected = activeBlockType === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectBlockType(opt.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-[10px] tracking-[0.16em] font-bold uppercase transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-jelly-rust text-white shadow-sm'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Layer Selector Stack */}
          <div className="flex flex-col gap-2 max-w-md">
            {[...layers].reverse().map((layer, reversedIdx) => {
              const actualIdx = 3 - reversedIdx;
              const isActive = activeLayer === actualIdx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => scrollToLayer(actualIdx)}
                  className={`relative text-left p-3.5 md:p-4 border-l-2 transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'border-transparent bg-white/[0.04]'
                      : 'border-white/[0.08] opacity-55 hover:opacity-90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="wallLayerActiveBar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-jelly-rust"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs tracking-[0.2em] font-bold uppercase ${
                        isActive ? 'text-white' : 'text-white/60'
                      }`}
                    >
                      {layer.name}
                    </span>
                    <span className="text-[10px] tracking-widest text-jelly-rust font-bold">
                      {isActive ? layer.thickness : layer.step}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-xs font-light leading-relaxed text-white/70 mt-1.5 overflow-hidden"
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
