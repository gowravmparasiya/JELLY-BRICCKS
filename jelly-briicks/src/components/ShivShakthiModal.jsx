import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HERITAGE_PHOTOS = [
  {
    src: '/assets/shiv-shakthi-crusher.jpg',
    caption: 'Primary Stone Crusher Shed & Conveyor Belt — Est. 1998, Nelamangala',
    tag: 'CRUSHER UNIT · 1998',
  },
  {
    src: '/assets/archival-quarry.jpg',
    caption: 'Early Granite Sorting & Tipper Loading Operations — Nelamangala Quarry',
    tag: 'QUARRY LOADING · 1998',
  },
];

export default function ShivShakthiModal({ isOpen, onClose }) {
  const [enlargedPhoto, setEnlargedPhoto] = useState(null);

  // Lock body & Lenis scroll strictly while modal is open, restoring immediately on close
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('jelly:scroll-lock', { detail: true }));

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (enlargedPhoto) {
          setEnlargedPhoto(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.dispatchEvent(new CustomEvent('jelly:scroll-lock', { detail: false }));
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, enlargedPhoto, onClose]);

  const handleClose = () => {
    setEnlargedPhoto(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="shiv-shakthi-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-x-hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="heritage-modal-title"
        >
          {/* Modal Card */}
          <motion.div
            key="shiv-shakthi-modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent="true"
            className="relative w-full max-w-3xl max-h-[90dvh] overflow-y-auto overflow-x-hidden overscroll-contain bg-[#0c0c0c] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 md:p-10 text-white"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="sticky top-0 float-right z-20 -mt-1 -mr-1 w-11 h-11 rounded-full bg-black/80 border border-white/15 text-white/75 hover:text-white hover:border-jelly-rust flex items-center justify-center text-xl leading-none transition-colors cursor-pointer"
            >
              ×
            </button>

            {/* Eyebrow */}
            <div className="text-[10px] tracking-[0.28em] font-bold uppercase text-jelly-rust mb-3 pr-12">
              HERITAGE ARCHIVE · 1998
            </div>

            {/* Header */}
            <h2
              id="heritage-modal-title"
              className="font-display text-2xl sm:text-3xl md:text-4xl text-white leading-snug mb-6 pr-10"
            >
              Shiv Shakthi Stone Crusher — Est. 1998 (Bengaluru / Nelamangala)
            </h2>

            {/* Founder Attribution */}
            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.08] mb-6">
              <img
                src="/assets/jayanthilal-parasiya.jpg"
                alt="Late Shri Jayanthi Lal Dhanji Lal Parasiya"
                className="w-12 h-12 rounded-full object-cover object-top border border-jelly-rust/40 shrink-0 filter grayscale"
              />
              <div>
                <div className="text-[9px] tracking-[0.22em] font-bold uppercase text-jelly-rust mb-1">
                  FOUNDER ATTRIBUTION
                </div>
                <div className="text-sm sm:text-base font-medium text-white">
                  Founded &amp; established by Jayanthilal{' '}
                  <span className="text-white/55 font-normal">(Late Shri Jayanthi Lal Dhanji Lal Parasiya)</span>
                </div>
              </div>
            </div>

            {/* Brief Story */}
            <p className="text-sm sm:text-base text-white/70 font-light leading-relaxed mb-8">
              Established in 1998 in Nelamangala, Bengaluru by Jayanthilal, Shiv Shakthi Stone Crusher marked the family&apos;s expansion into aggregate production for a fast-growing city. Focusing on hard granite selection and consistent stone sizing from day one, it laid the raw-material quality and operational legacy that directly grew into Marutii Rocks and Jelly Briicks today.
            </p>

            {/* Heritage Gallery */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-[10px] tracking-[0.25em] font-bold uppercase text-white/50">
                  1998 ARCHIVAL CRUSHER GALLERY
                </span>
                <span className="text-[10px] tracking-[0.15em] text-jelly-rust uppercase font-semibold">
                  Tap photo to enlarge
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {HERITAGE_PHOTOS.map((photo) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setEnlargedPhoto(photo)}
                    className="group text-left rounded-xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-jelly-rust/60 transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 text-[9px] tracking-[0.2em] font-bold uppercase px-2.5 py-1 rounded bg-black/80 border border-white/10 text-jelly-rust">
                        {photo.tag}
                      </span>
                      <span className="absolute bottom-3 right-3 text-[10px] tracking-[0.15em] uppercase px-2.5 py-1 rounded bg-black/75 text-white/85 border border-white/15 group-hover:border-jelly-rust">
                        Enlarge ↗
                      </span>
                    </div>
                    <div className="p-3.5 text-xs text-white/70 font-light leading-relaxed">
                      {photo.caption}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Enlarged Lightbox Overlay */}
          <AnimatePresence>
            {enlargedPhoto && (
              <motion.div
                key="heritage-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setEnlargedPhoto(null);
                }}
                className="fixed inset-0 z-[90] bg-black/95 flex flex-col items-center justify-center p-4 sm:p-8"
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setEnlargedPhoto(null);
                  }}
                  aria-label="Close enlarged photo"
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 border border-white/25 text-white hover:border-jelly-rust flex items-center justify-center text-xl leading-none cursor-pointer"
                >
                  ×
                </button>
                <motion.img
                  initial={{ scale: 0.94, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.94, opacity: 0 }}
                  src={enlargedPhoto.src}
                  alt={enlargedPhoto.caption}
                  onClick={(e) => e.stopPropagation()}
                  className="max-w-full max-h-[80dvh] object-contain rounded-xl border border-white/15 shadow-2xl"
                />
                <p className="mt-4 text-center text-xs sm:text-sm text-white/75 font-light max-w-xl">
                  {enlargedPhoto.caption}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
