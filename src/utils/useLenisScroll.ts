import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { prefersReducedMotion } from './microFx';

let globalLenis: Lenis | null = null;

export function scrollToSection(id: string): void {
  const target = document.getElementById(id);
  if (!target) return;

  if (globalLenis && !prefersReducedMotion()) {
    globalLenis.scrollTo(target, {
      offset: -72,
      duration: 0.9,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    target.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      block: 'start',
    });
  }
}

export function scrollToTopSmooth(): void {
  if (globalLenis && !prefersReducedMotion()) {
    globalLenis.scrollTo(0, {
      duration: 0.85,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
  } else {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  }
}

export function useLenisScroll(paused: boolean): void {
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    globalLenis = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    };

    rafIdRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      lenis.destroy();
      if (globalLenis === lenis) {
        globalLenis = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!globalLenis) return;
    if (paused) {
      globalLenis.stop();
    } else {
      globalLenis.start();
    }
  }, [paused]);
}
