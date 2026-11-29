'use client';

import React, { useEffect, useRef } from 'react';

interface SmoothScrollProps {
  children?: React.ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    // Only initialize smooth scroll on desktop with mouse pointer (never on mobile touch)
    if (
      typeof window === 'undefined' ||
      window.innerWidth < 1024 ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let isMounted = true;

    const initLenis = async () => {
      if (!isMounted || lenisRef.current) return;
      try {
        const { default: Lenis } = await import('lenis');
        if (!isMounted || lenisRef.current) return;

        lenisRef.current = new Lenis({
          autoRaf: true,
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.95,
        });
      } catch (err) {
        console.warn('SmoothScroll initialization deferred or skipped:', err);
      }
    };

    window.addEventListener('wheel', initLenis, { once: true, passive: true });

    return () => {
      isMounted = false;
      window.removeEventListener('wheel', initLenis);
      if (lenisRef.current) {
        lenisRef.current.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  return <>{children}</>;
}
