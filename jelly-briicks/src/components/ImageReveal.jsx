import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ImageReveal({ 
  src, 
  alt = '', 
  className = '', 
  direction = 'left', // 'left' | 'right' | 'up' | 'down'
  delay = 0,
  duration = 0.8,
  once = true
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-15% 0px' });

  const curtainVariants = {
    left:  { initial: { x: '0%' },   animate: { x: '101%' } },
    right: { initial: { x: '0%' },   animate: { x: '-101%' } },
    up:    { initial: { y: '0%' },   animate: { y: '-101%' } },
    down:  { initial: { y: '0%' },   animate: { y: '101%' } },
  };

  const variant = curtainVariants[direction];

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* The image underneath — starts zoomed in, scales to normal */}
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        initial={{ scale: 1.3, opacity: 0 }}
        animate={isInView ? { scale: 1, opacity: 1 } : { scale: 1.3, opacity: 0 }}
        transition={{ duration: duration * 1.5, delay: delay + 0.1, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* The curtain overlay */}
      <motion.div
        className="absolute inset-0 bg-jelly-rust z-10"
        initial={variant.initial}
        animate={isInView ? variant.animate : variant.initial}
        transition={{ duration, delay, ease: [0.76, 0, 0.24, 1] }}
      />
    </div>
  );
}
