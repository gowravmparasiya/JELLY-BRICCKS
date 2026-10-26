import { useRef, useEffect, useState } from 'react';

export default function CountUp({ 
  end, 
  duration = 2, 
  suffix = '', 
  prefix = '',
  className = '' 
}) {
  const ref = useRef(null);
  const targetNum = parseInt(end.toString().replace(/[^0-9]/g, ''), 10) || 0;
  
  // Static fallback: display the target number directly in initial markup so it never renders 0
  const [displayValue, setDisplayValue] = useState(targetNum.toString());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let startTime = null;
    let animationFrameId = null;
    const durationMs = duration * 1000;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          // once: true - disconnect immediately so it never resets to 0 when scrolled away
          observer.disconnect();

          const tick = (now) => {
            if (!startTime) startTime = now;
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / durationMs, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * targetNum);
            
            setDisplayValue(current.toString());

            if (progress < 1) {
              animationFrameId = requestAnimationFrame(tick);
            } else {
              setDisplayValue(targetNum.toString());
            }
          };

          animationFrameId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [targetNum, duration]);

  return (
    <span className={className}>
      {prefix}
      <span ref={ref} className="counter" data-target={targetNum}>
        {displayValue}
      </span>
      {suffix}
    </span>
  );
}
