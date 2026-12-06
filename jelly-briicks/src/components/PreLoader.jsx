import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// Running-bond solid block stack: 3 base blocks -> 2 interlock blocks -> 1 crown solid block (all concrete grey)
const BLOCKS = [
  // Row 1 (Foundation) — bottom center y = 104
  { id: 'b1', x: 16, y: 104, w: 68, h: 30, delay: 0.03, fill: '#525860', stroke: 'rgba(255,255,255,0.28)' },
  { id: 'b2', x: 90, y: 104, w: 68, h: 30, delay: 0.09, fill: '#606770', stroke: 'rgba(255,255,255,0.32)' },
  { id: 'b3', x: 164, y: 104, w: 68, h: 30, delay: 0.15, fill: '#575d66', stroke: 'rgba(255,255,255,0.28)' },
  // Row 2 (Interlock) — middle y = 68
  { id: 'b4', x: 53, y: 68, w: 68, h: 30, delay: 0.22, fill: '#6e7580', stroke: 'rgba(255,255,255,0.36)' },
  { id: 'b5', x: 127, y: 68, w: 68, h: 30, delay: 0.28, fill: '#7a828e', stroke: 'rgba(255,255,255,0.38)' },
  // Row 3 (Crown Block) — crown y = 32 (Concrete grey matching Solid Cement Blocks)
  { id: 'b6', x: 90, y: 32, w: 68, h: 30, delay: 0.35, fill: '#8e96a3', stroke: 'rgba(229,231,235,0.75)', keystone: true },
];

export default function PreLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(onComplete, prefersReducedMotion ? 220 : 900);
    return () => clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      key="preloader"
      className="fixed inset-0 z-[100] flex flex-col justify-between text-white overflow-hidden pointer-events-auto"
      exit={{ pointerEvents: 'none', transition: { duration: 0.42 } }}
    >
      {/* Split Architectural Exit Curtains (Left & Right interlocking halves) */}
      <motion.div
        initial={{ x: '0%' }}
        exit={{ x: '-100%', transition: { duration: 0.44, ease: [0.65, 0, 0.35, 1] } }}
        className="absolute top-0 bottom-0 left-0 w-1/2 bg-[#050505] border-r border-white/[0.06] pointer-events-none will-change-transform"
      />
      <motion.div
        initial={{ x: '0%' }}
        exit={{ x: '100%', transition: { duration: 0.44, ease: [0.65, 0, 0.35, 1] } }}
        className="absolute top-0 bottom-0 right-0 w-1/2 bg-[#050505] border-l border-white/[0.06] pointer-events-none will-change-transform"
      />

      {/* Subtle central concrete hairline that flashes before splitting */}
      <motion.div
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: [0, 0.55, 0.2] }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
        transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-white/25 pointer-events-none"
      />

      {/* Foreground Content */}
      <motion.div
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.25, ease: 'easeOut' } }}
        className="relative z-10 flex flex-col justify-between h-full p-8 md:p-16"
      >
        {/* Top Metadata */}
        <div className="flex justify-between items-start text-[9px] md:text-[10px] tracking-[0.3em] font-bold uppercase text-white/60">
          <div>
            Jelly Briicks
            <br />
            <span className="text-white/40">By Marutii Rocks</span>
          </div>
          <div className="text-right">
            Bengaluru, India
            <br />
            <span className="text-white/40">Est. 1975</span>
          </div>
        </div>

        {/* Center Geometric Stone / Solid Block Stacking Animation */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="relative mb-6">
            <svg
              viewBox="0 0 248 152"
              className="w-56 md:w-64 h-auto overflow-visible"
              aria-hidden="true"
            >
              {/* Base ground datum line */}
              <motion.line
                x1="8"
                y1="140"
                x2="240"
                y2="140"
                stroke="rgba(156,163,175,0.45)"
                strokeWidth="1.2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />

              {/* Stacked Solid Blocks */}
              {BLOCKS.map((b) => (
                <motion.g
                  key={b.id}
                  initial={{ y: -44, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.34,
                    delay: b.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <rect
                    x={b.x}
                    y={b.y}
                    width={b.w}
                    height={b.h}
                    rx="2"
                    fill={b.fill}
                    stroke={b.stroke}
                    strokeWidth={b.keystone ? '1.4' : '1'}
                  />
                  {/* Subtle chamfer / mortar bevel line inside each block */}
                  <line
                    x1={b.x + 8}
                    y1={b.y + 8}
                    x2={b.x + b.w - 8}
                    y2={b.y + 8}
                    stroke={b.keystone ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.08)'}
                    strokeWidth="1"
                  />
                </motion.g>
              ))}
            </svg>
          </div>

          {/* Brand Lockup Reveal */}
          <motion.img
            src="/assets/logo.png"
            alt="Jelly Briicks"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="h-12 md:h-14 w-auto mb-4"
          />

          <motion.div
            initial={{ opacity: 0, letterSpacing: '0.25em' }}
            animate={{ opacity: 1, letterSpacing: '0.45em' }}
            transition={{ duration: 0.5, delay: 0.62, ease: [0.22, 1, 0.36, 1] }}
            className="text-[10px] font-bold uppercase text-[#9ca3af]"
          >
            WE BUILT THE BASE.
          </motion.div>
        </div>

        {/* Bottom Baseline Bar */}
        <div className="flex items-center justify-between text-[9px] tracking-[0.3em] uppercase text-white/45 font-bold">
          <span>Solid Blocks · AAC Blocks · Aggregates · Sands</span>
          <span className="text-[#9ca3af]">Built For Strength</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
