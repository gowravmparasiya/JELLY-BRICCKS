import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function PreLoader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const jump = Math.floor(Math.random() * 12) + 2; // Jump by 2-13%
        const next = prev + jump;
        
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 600); // Wait slightly at 100% before wiping away
          return 100;
        }
        return next;
      });
    }, 150); // Every 150ms

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      key="preloader"
      exit={{ y: "-100dvh", transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-[#050505] flex flex-col justify-between p-8 md:p-16 text-white overflow-hidden"
    >
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-orb-rust opacity-20 pointer-events-none" />

      {/* Top Info */}
      <div className="relative z-10 flex justify-between items-start text-[9px] md:text-[10px] tracking-[0.3em] font-bold uppercase text-white/60">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          Jelly Briicks<br />
          <span className="text-white/20">Jelly Briicks by Marutii Rocks</span>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-right">
          Bengaluru, India<br />
          <span className="text-white/20">Est. 1975</span>
        </motion.div>
      </div>

      {/* Center Branding */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <div className="overflow-hidden mb-6">
          <motion.img 
            initial={{ y: 100 }} 
            animate={{ y: 0 }} 
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            src="/assets/logo.png" 
            alt="Jelly Briicks" 
            className="h-16 md:h-20 w-auto"
          />
        </div>
        <div className="overflow-hidden">
          <motion.div 
            initial={{ y: "100%" }} 
            animate={{ y: 0 }} 
            transition={{ duration: 0.8, delay: 0.15, ease: [0.33, 1, 0.68, 1] }}
            className="text-[10px] tracking-[0.5em] font-bold uppercase text-jelly-rust glow-rust"
          >
            Engineering Strength
          </motion.div>
        </div>
      </div>

      {/* Bottom Counter & Bar */}
      <div className="relative z-10 flex flex-col gap-5">
        <div className="flex justify-between items-end">
          <span className="text-[9px] tracking-[0.3em] uppercase text-white/50">
            Loading System
          </span>
          <div className="overflow-hidden">
            <motion.span 
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className="font-display text-6xl md:text-8xl text-white inline-block"
            >
              {progress}%
            </motion.span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-[2px] bg-white/5 relative overflow-hidden rounded-full">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-jelly-rust shadow-[0_0_15px_rgba(200,122,93,0.8)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeOut", duration: 0.2 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
