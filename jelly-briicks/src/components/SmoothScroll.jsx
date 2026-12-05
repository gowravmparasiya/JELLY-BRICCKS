import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Keep Lenis scroll limits synced as lazy routes or sticky sections resize
    const ro = new ResizeObserver(() => {
      lenis.resize();
    });
    ro.observe(document.body);

    const handleScrollLock = (e) => {
      if (e.detail) lenis.stop();
      else lenis.start();
    };
    window.addEventListener('jelly:scroll-lock', handleScrollLock);

    return () => {
      window.removeEventListener('jelly:scroll-lock', handleScrollLock);
      ro.disconnect();
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Reset Lenis internal scroll target cleanly on route change
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  return <>{children}</>;
}
