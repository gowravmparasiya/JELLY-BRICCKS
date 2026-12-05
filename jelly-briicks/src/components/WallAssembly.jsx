import { useRef, useState, useEffect } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useMotionValueEvent,
  AnimatePresence,
} from 'framer-motion';

const layers = [
  {
    id: 'structure',
    step: '01',
    name: '1. Structure',
    material: '20mm / 40mm Aggregates & M-Sand',
    thickness: 'RCC CORE',
    desc: 'The load-bearing core. Cubical VSI granite aggregates combined with washed M-Sand form high-strength M30+ structural concrete.',
    bg: '/assets/agg-20mm.jpg',
    edgeColor: '#2c2c2c',
    sideColor: '#1f1f1f',
    depthPx: 22,
  },
  {
    id: 'masonry',
    step: '02',
    name: '2. Masonry',
    material: 'AAC Blocks / Solid Cement Bricks',
    thickness: '150–200 MM',
    desc: 'The thermal and structural wall. Mist-cured solid bricks (10+ N/mm²) or autoclaved AAC blocks create plumb, fire-rated walls.',
    bg: '/assets/8-inch-bg.png',
    edgeColor: '#484440',
    sideColor: '#36322f',
    depthPx: 26,
  },
  {
    id: 'plaster',
    step: '03',
    name: '3. Plaster',
    material: 'Zone IV P-Sand / C-Sand',
    thickness: '12–15 MM',
    desc: 'The leveling coat. Hydro-cyclone washed crushed sand forms a dense, zero-crack surface that bonds cleanly to masonry.',
    bg: '/assets/c-sand.jpg',
    edgeColor: '#7a7772',
    sideColor: '#5e5b57',
    depthPx: 14,
  },
  {
    id: 'finish',
    step: '04',
    name: '4. Finish',
    material: 'Architectural Facade Coat',
    thickness: 'FINAL COAT',
    desc: 'The exterior weather shield. Built on true-plumb Jelly Briicks masonry, requiring fewer coats of putty and paint.',
    bg: null,
    edgeColor: '#9e5c44',
    sideColor: '#7d4633',
    depthPx: 10,
  },
];

const CAMERA_MODES = {
  isometric: { label: '3D Isometric', rx: 14, ry: -28, spacing: 46 },
  exploded: { label: 'Exploded', rx: 20, ry: -38, spacing: 74 },
  elevation: { label: 'Front', rx: 0, ry: 0, spacing: 26 },
};

function WallSlab3D({
  layer,
  index,
  activeLayer,
  scrollYProgress,
  spacing,
}) {
  // Each layer above the currently focused layer peels smoothly outward in 3D space
  // Scroll progress thresholds:
  // Layer 3 (finish): peels out between 0.14 -> 0.28
  // Layer 2 (plaster): peels out between 0.39 -> 0.53
  // Layer 1 (masonry): peels out between 0.64 -> 0.78
  const peelRanges = {
    3: [0.14, 0.28],
    2: [0.39, 0.53],
    1: [0.64, 0.78],
  };

  const range = peelRanges[index];
  const baseZ = (index - 1.5) * spacing;

  const peelProgress = useTransform(
    scrollYProgress,
    range ? range : [1, 2],
    range ? [0, 1] : [0, 0]
  );

  const smoothPeel = useSpring(peelProgress, { stiffness: 180, damping: 24 });

  const z = useTransform(smoothPeel, [0, 1], [baseZ, baseZ + 145]);
  const x = useTransform(smoothPeel, [0, 1], [0, 58]);
  const y = useTransform(smoothPeel, [0, 1], [0, -20]);
  const opacity = useTransform(smoothPeel, [0, 0.55, 0.85], [1, 0.3, 0]);

  const isFocused = activeLayer === index;

  return (
    <motion.div
      style={{
        z,
        x,
        y,
        opacity: range ? opacity : 1,
        transformStyle: 'preserve-3d',
      }}
      className="absolute inset-0 pointer-events-none"
    >
      {/* Front Face */}
      <div
        className={`absolute inset-0 rounded-lg overflow-hidden border transition-colors duration-300 shadow-2xl ${
          isFocused ? 'border-jelly-rust ring-1 ring-jelly-rust/40' : 'border-white/20'
        }`}
        style={{
          transform: `translateZ(${layer.depthPx / 2}px)`,
          backgroundColor: layer.bg ? '#141414' : '#c87a5d',
        }}
      >
        {layer.bg ? (
          <>
            <img
              src={layer.bg}
              alt={layer.name}
              className="w-full h-full object-cover opacity-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />
          </>
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                'linear-gradient(145deg, rgba(212,135,106,0.96) 0%, rgba(182,102,73,0.96) 55%, rgba(130,68,46,0.98) 100%)',
            }}
          />
        )}

        {/* Architectural grid hairlines */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Layer Surface Label */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
          <span className="text-[9px] tracking-[0.22em] font-bold uppercase px-2.5 py-1 rounded bg-black/70 text-white border border-white/15">
            {layer.step} · {layer.thickness}
          </span>
          {isFocused && (
            <span className="w-2 h-2 rounded-full bg-jelly-rust shadow-[0_0_10px_#c87a5d]" />
          )}
        </div>

        <div className="absolute bottom-3.5 left-3.5 right-3.5">
          <div className="text-[9px] tracking-[0.2em] uppercase text-white/75 mb-0.5">
            {layer.name}
          </div>
          <div className="text-xs sm:text-sm font-semibold text-white leading-tight">
            {layer.material}
          </div>
        </div>
      </div>

      {/* Left Extruded 3D Edge */}
      <div
        className="absolute top-0 bottom-0 left-0 rounded-l-sm"
        style={{
          width: `${layer.depthPx}px`,
          backgroundColor: layer.edgeColor,
          transformOrigin: 'left center',
          transform: `translateZ(${layer.depthPx / 2}px) rotateY(90deg)`,
          borderTop: '1px solid rgba(255,255,255,0.18)',
          borderBottom: '1px solid rgba(0,0,0,0.5)',
        }}
      />

      {/* Right Extruded 3D Edge */}
      <div
        className="absolute top-0 bottom-0 right-0 rounded-r-sm"
        style={{
          width: `${layer.depthPx}px`,
          backgroundColor: layer.edgeColor,
          transformOrigin: 'right center',
          transform: `translateZ(${layer.depthPx / 2}px) rotateY(-90deg)`,
          borderTop: '1px solid rgba(255,255,255,0.18)',
          borderBottom: '1px solid rgba(0,0,0,0.5)',
        }}
      />

      {/* Bottom Extruded 3D Edge */}
      <div
        className="absolute left-0 right-0 bottom-0 rounded-b-sm"
        style={{
          height: `${layer.depthPx}px`,
          backgroundColor: layer.sideColor,
          transformOrigin: 'bottom center',
          transform: `translateZ(${layer.depthPx / 2}px) rotateX(90deg)`,
          borderLeft: '1px solid rgba(255,255,255,0.12)',
          borderRight: '1px solid rgba(0,0,0,0.45)',
        }}
      />
    </motion.div>
  );
}

export default function WallAssembly() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [activeLayer, setActiveLayer] = useState(3);
  const [cameraMode, setCameraMode] = useState('isometric');

  // Interactive mouse tilt around the active camera angle
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const tiltX = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const tiltY = useSpring(mouseX, { stiffness: 150, damping: 20 });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest < 0.25) setActiveLayer(3);
    else if (latest < 0.5) setActiveLayer(2);
    else if (latest < 0.75) setActiveLayer(1);
    else setActiveLayer(0);
  });

  const cam = CAMERA_MODES[cameraMode];

  // Smooth spring transitions when switching camera presets
  const camRxTarget = useMotionValue(cam.rx);
  const camRyTarget = useMotionValue(cam.ry);
  const camRxSpring = useSpring(camRxTarget, { stiffness: 140, damping: 22 });
  const camRySpring = useSpring(camRyTarget, { stiffness: 140, damping: 22 });

  useEffect(() => {
    camRxTarget.set(cam.rx);
    camRyTarget.set(cam.ry);
  }, [cam.rx, cam.ry, camRxTarget, camRyTarget]);

  // Combine preset rotation with gentle interactive mouse tilt & subtle scroll turn
  const scrollYawOffset = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const rotateX = useTransform([camRxSpring, tiltX], ([c, v]) => c + v);
  const rotateY = useTransform([camRySpring, tiltY, scrollYawOffset], ([c, v, s]) => c + v + s);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 14);
    mouseY.set(-ny * 10);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToLayer = (idx) => {
    const el = containerRef.current;
    if (!el) return;
    const progressByLayer = { 3: 0.04, 2: 0.34, 1: 0.6, 0: 0.92 };
    const top = el.offsetTop;
    const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
    const targetY = top + scrollable * (progressByLayer[idx] ?? 0);
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section ref={containerRef} className="relative bg-[#030303] h-[280vh]">
      <div className="sticky top-0 h-[100dvh] w-full flex flex-col lg:flex-row items-center gap-8 lg:gap-14 px-8 md:px-20 pt-24 pb-10 overflow-hidden border-b border-white/[0.06]">
        {/* Left: True 3D Isometric Cutaway Visualizer */}
        <div
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
          className="w-full lg:w-1/2 h-[42vh] lg:h-[62vh] relative rounded-2xl overflow-hidden glass border border-white/10 flex items-center justify-center select-none"
        >
          {/* Ambient radial stage backdrop */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(200,122,93,0.14) 0%, rgba(10,10,10,0.4) 65%, transparent 100%)',
            }}
          />

          {/* Top HUD: Layer indicator & scroll rail */}
          <div className="absolute top-4 left-4 right-4 z-40 flex items-center justify-between pointer-events-none">
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase px-3 py-1.5 rounded bg-black/75 border border-white/10 text-jelly-rust">
              3D LAYER {layers[activeLayer].step} / 04
            </span>
            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-[9px] tracking-[0.2em] uppercase text-white/40">
                MOVE CURSOR TO ORBIT
              </span>
              <div className="w-20 h-[2px] bg-white/15 rounded-full overflow-hidden">
                <motion.div
                  style={{ scaleX: scrollYProgress, transformOrigin: 'left' }}
                  className="h-full bg-jelly-rust"
                />
              </div>
            </div>
          </div>

          {/* 3D Perspective Stage (must NOT have overflow-hidden on preserve-3d wrapper) */}
          <div
            className="relative flex items-center justify-center"
            style={{ perspective: '1200px' }}
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 20 }}
              className="relative w-[180px] h-[215px] sm:w-[215px] sm:h-[255px] md:w-[235px] md:h-[275px]"
            >
              {layers.map((layer, idx) => (
                <WallSlab3D
                  key={layer.id}
                  layer={layer}
                  index={idx}
                  activeLayer={activeLayer}
                  scrollYProgress={scrollYProgress}
                  spacing={cam.spacing}
                />
              ))}
            </motion.div>
          </div>

          {/* Bottom Camera Angle Switcher */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1 p-1 rounded-full bg-black/80 border border-white/15 whitespace-nowrap">
            {Object.entries(CAMERA_MODES).map(([key, cfg]) => {
              const isSelected = cameraMode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCameraMode(key)}
                  className={`px-3 py-1.5 rounded-full text-[9px] tracking-[0.18em] font-bold uppercase whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-jelly-rust text-white'
                      : 'text-white/55 hover:text-white'
                  }`}
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Controls & Content */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-3">
            INTERACTIVE 3D WALL ASSEMBLY
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-white leading-tight mb-4">
            Interactive <br />
            <span className="italic text-white/50">Wall Assembly.</span>
          </h2>

          <p className="text-white/55 font-light leading-relaxed mb-7 max-w-lg text-sm md:text-base">
            Explore the 3D cross-section layers from structural base aggregates to masonry blocks and fine plaster finish.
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
                      : 'border-white/[0.08] opacity-45 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs tracking-[0.2em] font-bold uppercase ${
                        isActive ? 'text-white' : 'text-white/50'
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
