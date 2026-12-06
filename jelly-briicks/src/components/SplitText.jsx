import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function SplitText({
  children,
  className = '',
  delay = 0,
  stagger = 0.025,
  once = true,
  type = 'words', // 'words' | 'chars'
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 'some' });
  const prefersReducedMotion = useReducedMotion();

  if (typeof children !== 'string') {
    return <span className={className}>{children}</span>;
  }

  // Pre-process: remove any stray whitespace right before punctuation marks (e.g. "word ." -> "word.")
  const cleanedText = children.trim().replace(/\s+([.,!?:;]+)/g, '$1');

  if (prefersReducedMotion) {
    return <span ref={ref} className={`inline ${className}`}>{cleanedText}</span>;
  }

  // Tokenize words, ensuring punctuation is attached to preceding word token
  let items = [];
  if (type === 'chars') {
    items = cleanedText.split('');
  } else {
    const raw = cleanedText.split(/\s+/);
    for (let i = 0; i < raw.length; i++) {
      const token = raw[i];
      if (/^[.,!?:;]+$/.test(token) && items.length > 0) {
        items[items.length - 1] += token;
      } else {
        items.push(token);
      }
    }
  }

  return (
    <span ref={ref} className={`inline ${className}`} aria-label={children}>
      {items.map((item, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '105%', opacity: 0 }}
            animate={isInView ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
            transition={{
              duration: 0.45,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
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
