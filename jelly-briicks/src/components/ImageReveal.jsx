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
  const curtainVariants = {
    left:  { hidden: { x: '0%' },   visible: { x: '101%' } },
    right: { hidden: { x: '0%' },   visible: { x: '-101%' } },
    up:    { hidden: { y: '0%' },   visible: { y: '-101%' } },
    down:  { hidden: { y: '0%' },   visible: { y: '101%' } },
  };

  const curtainVar = curtainVariants[direction];

  return (
    <motion.div 
      className={`relative overflow-hidden ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: once, margin: "0px" }}
    >
      {/* The image underneath — starts zoomed in, scales to normal */}
      <motion.img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        variants={{
          hidden: { scale: 1.3, opacity: 0 },
          visible: { scale: 1, opacity: 1 }
        }}
        transition={{ duration: duration * 1.5, delay: delay + 0.1, ease: [0.33, 1, 0.68, 1] }}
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
