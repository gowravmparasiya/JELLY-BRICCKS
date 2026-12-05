import { useRef, useState, lazy, Suspense } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

const Wall3DScene = lazy(() => import('./Wall3DScene'));

const layers = [
  {
    id: 'structure',
    step: '01',
    name: '1. Structure',
    material: '20mm / 40mm Aggregates & M-Sand',
    thickness: 'RCC + REBAR',
    desc: 'Load-bearing RCC plinth, column, and lintel frame cast with cubical VSI granite aggregates and Zone II washed M-Sand.',
  },
  {
    id: 'masonry',
    step: '02',
    name: '2. Masonry',
    material: 'Solid Cement Bricks / AAC Blocks',
    thickness: '150–200 MM',
    desc: 'Interlocking running-bond masonry wall. Toggle between high-density mist-cured Solid Bricks and lightweight AAC Blocks in 3D.',
  },
  {
    id: 'plaster',
    step: '03',
    name: '3. Plaster',
    material: 'Zone IV P-Sand / C-Sand',
    thickness: '12–15 MM',
    desc: 'Stepped trowel-finished plaster render made from hydro-cyclone washed fine sand for dense bonding and crack-free walls.',
  },
  {
    id: 'finish',
    step: '04',
    name: '4. Finish',
    material: 'Architectural Facade Coat',
    thickness: 'EXTERIOR',
    desc: 'Weather-shield exterior finish with architectural reveal grooves over true-plumb Jelly Briicks masonry.',
  },
];

const CAMERA_MODES = [
  { id: 'cutaway', label: 'Cutaway Peel' },
  { id: 'exploded', label: 'Exploded 3D' },
  { id: 'elevation', label: 'Front View' },
];

export default function WallAssembly() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [activeLayer, setActiveLayer] = useState(3);
  const [scrollVal, setScrollVal] = useState(0);
  const [cameraMode, setCameraMode] = useState('cutaway');
  const [masonryType, setMasonryType] = useState('bricks');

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
    if (cameraMode === 'exploded') setCameraMode('cutaway');
    const progressByLayer = { 3: 0.04, 2: 0.34, 1: 0.6, 0: 0.92 };
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * (progressByLayer[idx] ?? 0);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} className="relative bg-[#030303] h-[280vh]">
      <div className="sticky top-0 min-h-[100dvh] lg:h-[100dvh] w-full flex flex-col lg:flex-row items-center gap-5 lg:gap-12 px-6 md:px-16 lg:px-20 pt-24 pb-8 overflow-y-auto lg:overflow-hidden border-b border-white/[0.06]">
        {/* Left: Real-Time WebGL 3D Interactive Wall Assembly */}
        <div className="w-full lg:w-[54%] h-[300px] sm:h-[360px] lg:h-[66vh] shrink-0 relative rounded-2xl overflow-hidden glass border border-white/10">
          {/* Top HUD */}
          <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="text-[10px] tracking-[0.22em] font-bold uppercase px-3 py-1.5 rounded bg-black/80 border border-white/10 text-jelly-rust">
              {cameraMode === 'exploded' ? 'ALL 4 LAYERS · 3D EXPLODED' : `LAYER ${layers[activeLayer].step} / 04`}
            </span>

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
            <Wall3DScene
              scrollProgress={scrollVal}
              cameraMode={cameraMode}
              masonryType={masonryType}
            />
          </Suspense>

          {/* Bottom HUD: Masonry Switcher + Camera Mode Switcher */}
          <div className="absolute bottom-3.5 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2">
            {/* Brick vs AAC Block 3D Unit Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-black/80 border border-white/15">
              {[
                { id: 'bricks', label: 'Solid Bricks' },
                { id: 'aac', label: 'AAC Blocks' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMasonryType(m.id)}
                  className={`px-2.5 py-1 rounded-full text-[9px] tracking-[0.15em] font-bold uppercase whitespace-nowrap transition-colors cursor-pointer ${
                    masonryType === m.id
                      ? 'bg-white text-black'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Camera Viewpoint Presets */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-black/80 border border-white/15 whitespace-nowrap">
              {CAMERA_MODES.map((cfg) => (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setCameraMode(cfg.id)}
                  className={`px-2.5 py-1 rounded-full text-[9px] tracking-[0.15em] font-bold uppercase whitespace-nowrap transition-colors cursor-pointer ${
                    cameraMode === cfg.id
                      ? 'bg-jelly-rust text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Layer Controls & Briefing */}
        <div className="w-full lg:w-[46%] flex flex-col justify-center">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-2.5">
            INTERACTIVE 3D WALL ASSEMBLY
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white leading-tight mb-3">
            Interactive <br />
            <span className="italic text-white/50">Wall Assembly.</span>
          </h2>

          <p className="text-white/55 font-light leading-relaxed mb-6 max-w-lg text-sm">
            Drag to rotate the 3D structural wall, toggle Solid Bricks vs. AAC Blocks, or scroll to peel each construction course.
          </p>

          {/* Layer Selector Stack */}
          <div className="flex flex-col gap-2 max-w-md">
            {[...layers].reverse().map((layer, reversedIdx) => {
              const actualIdx = 3 - reversedIdx;
              const isActive = cameraMode !== 'exploded' && activeLayer === actualIdx;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => scrollToLayer(actualIdx)}
                  className={`text-left p-3.5 md:p-4 border-l-2 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-jelly-rust bg-white/[0.04]'
                      : 'border-white/[0.08] opacity-55 hover:opacity-90'
                  }`}
                >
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
