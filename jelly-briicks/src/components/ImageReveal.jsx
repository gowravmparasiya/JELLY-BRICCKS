import { motion, useReducedMotion } from 'framer-motion';

export default function ImageReveal({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  direction = 'left', // 'left' | 'right' | 'up' | 'down'
  delay = 0,
  duration = 0.5,
  once = true,
  animateNow, // optional boolean: when provided, drives animation state directly instead of whileInView
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  const curtainVariants = {
    left: { hidden: { x: '0%' }, visible: { x: '101%' } },
    right: { hidden: { x: '0%' }, visible: { x: '-101%' } },
    up: { hidden: { y: '0%' }, visible: { y: '-101%' } },
    down: { hidden: { y: '0%' }, visible: { y: '101%' } },
  };

  const curtainVar = curtainVariants[direction] || curtainVariants.left;
  const isControlled = typeof animateNow === 'boolean';

  const containerProps = isControlled
    ? {
        initial: 'hidden',
        animate: animateNow ? 'visible' : 'hidden',
      }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once, amount: 0.1 },
      };

  return (
    <motion.div className={`relative overflow-hidden ${className}`} {...containerProps}>
      {/* The image underneath — subtle GPU scale settle */}
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover will-change-transform ${imgClassName}`}
        variants={{
          hidden: { scale: 1.08, opacity: 0 },
          visible: { scale: 1, opacity: 1 },
        }}
        transition={{ duration: duration * 1.15, delay: delay + 0.04, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Sleek obsidian-stone reveal curtain */}
      <motion.div
        className="absolute inset-0 bg-[#121212] border border-white/10 z-10 pointer-events-none will-change-transform"
        variants={curtainVar}
        transition={{ duration, delay, ease: [0.65, 0, 0.35, 1] }}
      />
    </motion.div>
  );
}
