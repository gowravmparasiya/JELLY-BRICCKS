import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FieldReelPlayer({ frames = [], title = 'FIELD MOTION REEL' }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || frames.length <= 1) return undefined;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % frames.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [playing, frames.length]);

  if (!frames.length) return null;

  const active = frames[idx] || frames[0];

  return (
    <div className="mb-12 rounded-2xl overflow-hidden border border-white/10 bg-[#0b0b0b]">
      {/* Header bar */}
      <div className="px-5 py-3 border-b border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-[10px] tracking-[0.22em] font-bold uppercase text-jelly-rust">
          <span
            className={`w-1.5 h-1.5 rounded-full bg-jelly-rust ${playing ? 'animate-pulse' : 'opacity-40'}`}
          />
          <span>{title}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] tracking-[0.2em] font-bold uppercase text-white/45">
            {String(idx + 1).padStart(2, '0')} / {String(frames.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-2.5 py-1 rounded border border-white/15 bg-white/[0.03] hover:border-jelly-rust/60 text-[9px] tracking-[0.2em] font-bold uppercase text-white/80 hover:text-jelly-rust transition-colors cursor-pointer"
          >
            {playing ? 'PAUSE' : 'PLAY'}
          </button>
        </div>
      </div>

      {/* Viewport */}
      <div className="relative aspect-[16/9] bg-black overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.src}-${idx}`}
            initial={{ opacity: 0.25, scale: 1.01 }}
            animate={{ opacity: 1, scale: playing ? 1.06 : 1.02 }}
            exit={{ opacity: 0.2 }}
            transition={{ opacity: { duration: 0.45 }, scale: { duration: 3.6, ease: 'linear' } }}
            className="absolute inset-0"
          >
            <img
              src={active.src}
              alt={active.label || active.caption}
              className="w-full h-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />

        {/* Frame overlay details */}
        <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            {active.label && (
              <span className="inline-block text-[9px] tracking-[0.22em] font-bold uppercase px-2.5 py-1 rounded bg-jelly-rust/90 text-white mb-2">
                {active.label}
              </span>
            )}
            {active.caption && (
              <p className="text-xs sm:text-sm text-white/85 font-light max-w-2xl leading-relaxed">
                {active.caption}
              </p>
            )}
          </div>
          {frames.length > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Previous reel frame"
                onClick={() => {
                  setPlaying(false);
                  setIdx((prev) => (prev - 1 + frames.length) % frames.length);
                }}
                className="w-8 h-8 rounded-full border border-white/20 bg-black/60 hover:border-jelly-rust text-white/80 hover:text-jelly-rust text-xs transition-colors cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next reel frame"
                onClick={() => {
                  setPlaying(false);
                  setIdx((prev) => (prev + 1) % frames.length);
                }}
                className="w-8 h-8 rounded-full border border-white/20 bg-black/60 hover:border-jelly-rust text-white/80 hover:text-jelly-rust text-xs transition-colors cursor-pointer"
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Timeline strip */}
      {frames.length > 1 && (
        <div className="grid grid-cols-4 gap-1 p-2 bg-black/80 border-t border-white/[0.06]">
          {frames.map((frame, fIdx) => {
            const isSelected = fIdx === idx;
            return (
              <button
                key={`${frame.src}-${fIdx}`}
                type="button"
                onClick={() => {
                  setPlaying(false);
                  setIdx(fIdx);
                }}
                className={`text-left p-1.5 rounded border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-jelly-rust bg-white/[0.06]'
                    : 'border-white/[0.06] opacity-60 hover:opacity-100'
                }`}
              >
                <div className="h-10 sm:h-12 w-full rounded overflow-hidden mb-1">
                  <img
                    src={frame.src}
                    alt={frame.label || `Frame ${fIdx + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-[8px] tracking-[0.14em] font-bold uppercase text-white/75 truncate">
                  {frame.label || `Frame ${fIdx + 1}`}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
