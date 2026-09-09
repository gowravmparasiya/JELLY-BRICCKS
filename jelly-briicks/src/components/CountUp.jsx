import { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

export default function CountUp({ 
  end, 
  duration = 2, 
  suffix = '', 
  prefix = '',
  className = '' 
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const endNum = parseInt(end.toString().replace(/[^0-9]/g, ''), 10);
    if (isNaN(endNum)) return;

    const startTime = performance.now();
    const durationMs = duration * 1000;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      
      setCount(Math.floor(eased * endNum));

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(endNum);
      }
    };

    requestAnimationFrame(tick);
  }, [isInView, end, duration]);

  // Preserve the original format (e.g. "50+" stays as "50+", "10K+" stays as "10K+")
  const numericPart = end.toString().replace(/[^0-9]/g, '');
  const formattedEnd = end.toString();
  const formattedCount = formattedEnd.replace(numericPart, count.toString());

  return (
    <span ref={ref} className={className}>
      {prefix}{formattedCount}{suffix}
    </span>
  );
}
