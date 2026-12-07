import { useRef, useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const Crusher3DScene = lazy(() => import('./Crusher3DScene'));

const CRUSHER_CIRCUIT_STAGES = [
  {
    id: 'extraction',
    step: '01',
    name: '1. Extraction and Hauling',
    subsystem: 'Magadi Quarry Mines · Excavator & Dumper Haulage',
    badge: 'EXTRACTION',
    desc: 'Excavators and dumpers haul blasted rock from the Magadi quarry face to the crushing plant.',
  },
  {
    id: 'feeding',
    step: '02',
    name: '2. Feeding',
    subsystem: 'Rock Hopper · Vibrating Grizzly Feeder',
    badge: 'FEEDING',
    desc: 'A hopper and vibrating feeder meter raw stones into the primary crusher at a steady rate.',
  },
  {
    id: 'primary',
    step: '03',
    name: '3. Primary Crushing',
    subsystem: 'Jaw / Gyratory Crusher · Conveyor Link',
    badge: 'PRIMARY CRUSH',
    desc: 'A jaw or gyratory crusher compresses large boulders into smaller fragments.',
  },
  {
    id: 'secondary',
    step: '04',
    name: '4. Secondary Crushing',
    subsystem: 'Cone Crusher · Impactor Size Reduction',
    badge: 'SECONDARY CRUSH',
    desc: 'Cone crushers or horizontal shaft impactors reduce stone size further and improve grain shape.',
  },
  {
    id: 'screening',
    step: '05',
    name: '5. Screening and Recirculation',
    subsystem: 'Vibrating Mesh Decks · Return Loop Belt',
    badge: 'SCREEN & LOOP',
    desc: 'Vibrating screens sort stones by mesh size and loop oversized pieces back to the crushers.',
  },
  {
    id: 'tertiary',
    step: '06',
    name: '6. Tertiary Crushing (Optional)',
    subsystem: 'Vertical Shaft Impactor (VSI) · M-Sand',
    badge: 'VSI TERTIARY',
    desc: 'Vertical shaft impactors (VSI) shape fine aggregates or produce manufactured sand (M-sand).',
  },
  {
    id: 'stockpiling',
    step: '07',
    name: '7. Washing and Stockpiling',
    subsystem: 'Hydro Wash · Radial Conveyors & Stockpiles',
    badge: 'STOCKPILING',
    desc: 'Belt conveyors move graded aggregates and M-Sand into final stockpiles.',
  },
];

export default function CrusherJourney() {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [activeStage, setActiveStage] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const clamped = Math.max(0, Math.min(1, latest));
    progressRef.current = clamped;
    const idx = Math.min(
      CRUSHER_CIRCUIT_STAGES.length - 1,
      Math.round(clamped * (CRUSHER_CIRCUIT_STAGES.length - 1))
    );
    setActiveStage(Math.max(0, idx));
  });

  const scrollToStage = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const progress = idx / (CRUSHER_CIRCUIT_STAGES.length - 1);
    progressRef.current = progress;
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    setActiveStage(idx);
    window.scrollTo({ top: top + scrollable * progress, behavior: 'smooth' });
  };

  const currentStage = CRUSHER_CIRCUIT_STAGES[activeStage] || CRUSHER_CIRCUIT_STAGES[0];

  return (
    <section ref={containerRef} className="relative bg-[#050505] h-[440vh]">
      <div className="sticky top-0 min-h-[100dvh] lg:h-[100dvh] w-full flex flex-col lg:flex-row items-center gap-5 lg:gap-12 px-6 md:px-16 lg:px-20 pt-24 pb-8 overflow-y-auto lg:overflow-hidden border-b border-white/[0.06]">
        {/* Left: Continuous Connected Conveyor-Linked 3D Crusher Circuit */}
        <div className="w-full lg:w-[54%] h-[290px] sm:h-[360px] lg:h-[68vh] shrink-0 relative rounded-2xl overflow-hidden glass border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_72%)]">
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
                  CRUSHER STAGE {currentStage.step} / 07
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-[9px] tracking-[0.2em] uppercase text-white/50">
                CONTINUOUS CONVEYOR CIRCUIT · ORBIT 360°
              </span>
              <div className="w-16 sm:w-20 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  className="h-full bg-jelly-rust"
                />
              </div>
            </div>
          </div>

          {/* 3D Continuous Canvas */}
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center text-[10px] tracking-[0.25em] uppercase text-white/40">
                Loading Continuous 3D Crusher Line...
              </div>
            }
          >
            <Crusher3DScene progressRef={progressRef} activeStage={activeStage} zoomClassName="top-14 right-3" />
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
              {CRUSHER_CIRCUIT_STAGES.map((stage, idx) => {
                const isActive = activeStage === idx;
                return (
                  <div key={stage.id} className="relative flex items-center">
                    <motion.div
                      animate={{
                        width: isActive ? 16 : 5,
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

        {/* Right: Continuous 7-Stage Quarry & Crusher Controls */}
        <div className="w-full lg:w-[46%] flex flex-col justify-center">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase">
              01 — CONTINUOUS QUARRY &amp; CRUSHER CIRCUIT
            </div>
            <Link
              to="/simulator"
              className="text-[9px] tracking-[0.18em] font-bold uppercase text-white/60 hover:text-jelly-rust transition-colors border-b border-white/15 hover:border-jelly-rust pb-0.5"
            >
              Launch Full Simulator ↗
            </Link>
          </div>
          <h2 className="font-display text-3xl md:text-4xl xl:text-5xl text-white leading-tight mb-2">
            From Quarry Face <br />
            <span className="italic text-white/50">to Calibrated Stockpiles.</span>
          </h2>

          <p className="text-white/55 font-light leading-relaxed mb-3 max-w-lg text-xs">
            Scroll continuously to glide down the connected conveyor circuit — Quarry Extraction → Feeding → Primary Jaw → Secondary Cone → Vibratory Screen &amp; Recirculation → Tertiary VSI → Washing &amp; Stockpiling.
          </p>

          <div className="flex flex-col gap-0.5 max-w-md">
            {CRUSHER_CIRCUIT_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className={`relative text-left px-3.5 py-2 border-l-2 transition-colors duration-300 cursor-pointer ${
                    isActive
                      ? 'border-transparent bg-white/[0.04]'
                      : 'border-white/[0.08] opacity-55 hover:opacity-90'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="crusherStageActiveBar"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-[-2px] top-0 bottom-0 w-[2px] bg-jelly-rust"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] sm:text-xs tracking-[0.15em] font-bold uppercase ${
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
