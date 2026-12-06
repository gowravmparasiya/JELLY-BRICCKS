import { useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const Manufacturing3DScene = lazy(() => import('./Manufacturing3DScene'));

const PRODUCTION_STAGES = [
  {
    id: 'arrival',
    step: '01',
    name: '1. Truck Arrival & Unloading',
    subsystem: 'Tipper Truck · Aggregate Bays',
    badge: 'RAW INTAKE',
    desc: 'Raw materials arrive directly by tipper truck and are unloaded cleanly into dedicated quarry aggregate, stone dust, and fine-sand storage bays.',
  },
  {
    id: 'batching',
    step: '02',
    name: '2. JCB Loading & Weigh Batching',
    subsystem: 'JCB Loader · Weigh-Batching Bin',
    badge: 'MEASURED BIN',
    desc: 'A JCB loader scoops graded raw aggregates and loads them into the batching bin for accurate weight-based measurement per mix design.',
  },
  {
    id: 'mixing',
    step: '03',
    name: '3. Transfer & Planetary Mixing',
    subsystem: 'Conveyor · Planetary Mixer',
    badge: 'UNIFORM BLEND',
    desc: 'Measured aggregates and stone dust transfer via conveyor into the planetary mixer, blending uniformly with cement and water.',
  },
  {
    id: 'hydropress',
    step: '04',
    name: '4. Hydro-Press Block Forming',
    subsystem: 'Hydraulic Press · Steel Molds',
    badge: 'HYDRO-PRESSED',
    desc: 'Mixed concrete is fed into precision steel mold cavities inside our automatic hydraulic-press machine to compact dense, uniform 4", 6" & 8" blocks.',
  },
  {
    id: 'forklift',
    step: '05',
    name: '5. Forklift Pallet Stacking',
    subsystem: 'Forklift · Curing Pallets',
    badge: 'FORKLIFT STACK',
    desc: 'Freshly formed green blocks are lifted and stacked systematically onto curing pallets using a forklift to prevent manual handling damage.',
  },
  {
    id: 'curing',
    step: '06',
    name: '6. Open Water Curing (15–21 Days)',
    subsystem: 'Water Curing · 15–21 Days',
    badge: 'WATER CURING',
    desc: 'Pallet stacks move to the curing yard for extended normal open water curing — generally 15 to 21 days — building ~6 N/mm² approx. strength.',
  },
  {
    id: 'dispatch',
    step: '07',
    name: '7. Staged & Ready for Dispatch',
    subsystem: 'Flatbed Truck · Bengaluru Supply',
    badge: 'DISPATCH READY',
    desc: 'Once cured and verified, finished solid cement block bundles are loaded onto transport trucks ready for scheduled dispatch across Bengaluru.',
  },
];

export default function ManufacturingJourney() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [activeStage, setActiveStage] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const idx = Math.min(PRODUCTION_STAGES.length - 1, Math.floor(latest * PRODUCTION_STAGES.length));
    setActiveStage(Math.max(0, idx));
  });

  const scrollToStage = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const progress = (idx + 0.35) / PRODUCTION_STAGES.length;
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * progress;
    setActiveStage(idx);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const currentStage = PRODUCTION_STAGES[activeStage] || PRODUCTION_STAGES[0];

  return (
    <section ref={containerRef} className="relative bg-[#030303] h-[380vh]">
      <div className="sticky top-0 min-h-[100dvh] lg:h-[100dvh] w-full flex flex-col lg:flex-row items-center gap-5 lg:gap-12 px-6 md:px-16 lg:px-20 pt-24 pb-8 overflow-y-auto lg:overflow-hidden border-b border-white/[0.06]">
        {/* Left: Real-Time WebGL 3D 7-Stage Plant Lifecycle */}
        <div className="w-full lg:w-[54%] h-[290px] sm:h-[360px] lg:h-[68vh] shrink-0 relative rounded-2xl overflow-hidden glass border border-white/10">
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
                  key={currentStage.step}
                  initial={{ y: 6, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -6, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-[10px] tracking-[0.22em] font-bold uppercase text-jelly-rust"
                >
                  STAGE {currentStage.step} / 07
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

          {/* 3D Canvas */}
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-[10px] tracking-[0.25em] uppercase text-white/40">
                Loading 3D Plant Simulation...
              </div>
            }
          >
            <Manufacturing3DScene activeStage={activeStage} />
          </Suspense>

          {/* Bottom HUD */}
          <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between gap-3 pointer-events-none">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/75 backdrop-blur-md border border-white/10 overflow-hidden">
              <motion.span
                animate={{ scaleX: [0.6, 1, 0.6], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="w-3 h-[2px] bg-jelly-rust rounded-full origin-left shrink-0"
              />
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentStage.id}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="text-[9px] sm:text-[10px] tracking-[0.16em] font-semibold uppercase text-white/85 whitespace-nowrap"
                >
                  {currentStage.subsystem}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-1 px-3 py-2 rounded-full bg-black/75 backdrop-blur-md border border-white/10">
              {PRODUCTION_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <div key={stage.id} className="relative flex items-center">
                    <motion.div
                      animate={{
                        width: isActive ? 18 : 5,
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
                  key={currentStage.badge}
                  initial={{ opacity: 0, x: 4 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -4 }}
                  transition={{ duration: 0.2 }}
                  className="hidden sm:inline ml-1.5 text-[9px] tracking-[0.16em] font-bold uppercase text-jelly-rust whitespace-nowrap"
                >
                  {currentStage.badge}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: 7 Real Plant Stages Accordion Controls */}
        <div className="w-full lg:w-[46%] flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-2"
          >
            REAL PLANT WORKFLOW · 7 STAGES
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="font-display text-3xl md:text-5xl text-white leading-tight mb-2.5"
          >
            From Truck Arrival <br />
            <span className="italic text-white/50">to Ready Dispatch.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-white/55 font-light leading-relaxed mb-4 max-w-lg text-xs sm:text-sm"
          >
            Scroll or select any step to follow our actual plant workflow — from tipper unloading and JCB batching to hydro-press forming, forklift stacking, water curing, and dispatch.
          </motion.p>

          <div className="flex flex-col gap-1 max-w-md">
            {PRODUCTION_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className={`relative text-left px-3.5 py-2.5 border-l-2 transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'border-transparent bg-white/[0.04]'
                      : 'border-white/[0.08] opacity-55 hover:opacity-90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mfgStageActiveBar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-jelly-rust"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] sm:text-xs tracking-[0.16em] font-bold uppercase ${
                        isActive ? 'text-white' : 'text-white/60'
                      }`}
                    >
                      {stage.name}
                    </span>
                    <span className="text-[9px] tracking-widest text-jelly-rust font-bold shrink-0">
                      {isActive ? stage.badge : stage.step}
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="text-[11px] sm:text-xs font-light leading-relaxed text-white/70 mt-1 overflow-hidden"
                      >
                        {stage.desc}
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
