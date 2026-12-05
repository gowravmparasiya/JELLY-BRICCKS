import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function PreLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 650;
    const start = performance.now();
    let rafId;

    const step = (now) => {
      const elapsed = Math.max(0, now - start);
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(step);
      } else {
        setTimeout(onComplete, 180);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <motion.div
      key="preloader"
      exit={{ y: '-100dvh', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
      className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col justify-between p-8 md:p-16 text-white overflow-hidden ${progress >= 100 ? 'pointer-events-none' : ''}`}
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-orb-rust opacity-20 pointer-events-none" />

      {/* Top Info */}
      <div className="relative z-10 flex justify-between items-start text-[9px] md:text-[10px] tracking-[0.3em] font-bold uppercase text-white/60">
        <div>
          Jelly Briicks
          <br />
          <span className="text-white/40">Jelly Briicks by Marutii Rocks</span>
        </div>
        <div className="text-right">
          Bengaluru, India
          <br />
          <span className="text-white/40">Est. 1975</span>
        </div>
      </div>

      {/* Center Branding */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <div className="overflow-hidden mb-6">
          <motion.img
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.33, 1, 0.68, 1] }}
            src="/assets/logo.png"
            alt="Jelly Briicks"
            className="h-16 md:h-20 w-auto"
          />
        </div>
        <div className="text-[10px] tracking-[0.5em] font-bold uppercase text-jelly-rust glow-rust">
          Engineering Strength
        </div>
      </div>

      {/* Bottom Counter & Bar */}
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex justify-between items-end">
          <span className="text-[9px] tracking-[0.3em] uppercase text-white/50">
            Loading System
          </span>
          <span className="font-display text-6xl md:text-8xl text-white inline-block tabular-nums">
            {progress}%
          </span>
        </div>

        <div className="w-full h-[2px] bg-white/5 relative overflow-hidden rounded-full">
          <div
            className="absolute top-0 left-0 h-full bg-jelly-rust shadow-[0_0_15px_rgba(200,122,93,0.8)] transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
