import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function SplitText({ 
  children, 
  className = '', 
  delay = 0, 
  stagger = 0.03, 
  once = true,
  type = 'words' // 'words' | 'chars'
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-10% 0px' });

  if (typeof children !== 'string') {
    return <span className={className}>{children}</span>;
  }

  // Ensure words are split by whitespace, keeping punctuation attached to preceding word
  const items = type === 'chars' 
    ? children.split('') 
    : children.trim().split(/\s+/);

  return (
    <span ref={ref} className={`inline ${className}`} aria-label={children}>
      {items.map((item, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
            transition={{
              duration: 0.6,
              delay: delay + i * stagger,
              ease: [0.33, 1, 0.68, 1],
            }}
          >
            {item}
            {type === 'words' && i < items.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
