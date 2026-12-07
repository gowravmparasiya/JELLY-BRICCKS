import { motion } from 'framer-motion';

export default function TaglineBanner({
  tagline = 'Quality in the product. Excellence in the process. Simplicity in the experience.',
  brandMark = 'JELLY BRIICKS',
  brandSub = 'WE BUILT THE BASE.',
}) {
  return (
    <section className="border-t border-white/[0.06] bg-[#050505] py-16 md:py-20 px-6 md:px-20 overflow-x-clip">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.55 }}
        className="max-w-7xl mx-auto text-center"
      >
        <p className="font-display text-lg sm:text-xl md:text-2xl xl:text-[26px] lg:whitespace-nowrap text-white/85 leading-snug tracking-tight mb-7">
          {tagline}
        </p>

        <motion.div
          initial={{ opacity: 0.9, scale: 0.985 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="relative overflow-hidden rounded-2xl border border-jelly-rust/35 bg-gradient-to-r from-jelly-rust/[0.12] via-white/[0.04] to-jelly-rust/[0.12] px-6 sm:px-10 py-5 sm:py-7 shadow-[0_0_40px_rgba(200,122,93,0.12)]"
        >
          {/* Subtle Ambient Horizontal Sweep */}
          <motion.div
            aria-hidden="true"
            animate={{ x: ['-120%', '220%'] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.5 }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-jelly-rust/15 to-transparent -skew-x-12"
          />

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[26px] sm:text-[36px] md:text-[42px] xl:text-[46px] font-display tracking-[0.04em] leading-[1.1] uppercase">
            <span className="text-white">{brandMark}</span>
            <span className="text-jelly-rust" aria-hidden="true">
              ·
            </span>
            <span className="italic text-jelly-rust">{brandSub}</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
