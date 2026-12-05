import { motion } from 'framer-motion';

export default function ImageReveal({
  src,
  alt = '',
  className = '',
  imgClassName = '',
  direction = 'left', // 'left' | 'right' | 'up' | 'down'
  delay = 0,
  duration = 0.65,
  once = true,
  animateNow, // optional boolean: when provided, drives animation state directly instead of whileInView
}) {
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
      {/* The image underneath — starts zoomed in, scales to normal */}
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`w-full h-full object-cover ${imgClassName}`}
        variants={{
          hidden: { scale: 1.18, opacity: 0 },
          visible: { scale: 1, opacity: 1 },
        }}
        transition={{ duration: duration * 1.25, delay: delay + 0.05, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* The curtain overlay */}
      <motion.div
        className="absolute inset-0 bg-jelly-rust z-10 pointer-events-none"
        variants={curtainVar}
        transition={{ duration, delay, ease: [0.76, 0, 0.24, 1] }}
      />
    </motion.div>
  );
}
