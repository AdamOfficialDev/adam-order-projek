import confetti from 'canvas-confetti';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function triggerHaptic(pattern: number | number[] = 10): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore haptic failure on unsupported browsers
    }
  }
}

export function triggerCobaltBurst(origin?: { x: number; y: number }): void {
  triggerHaptic(14);
  if (prefersReducedMotion()) return;
  try {
    confetti({
      particleCount: 28,
      spread: 56,
      startVelocity: 26,
      decay: 0.92,
      scalar: 0.78,
      ticks: 110,
      disableForReducedMotion: true,
      origin: origin ?? { x: 0.5, y: 0.65 },
      colors: ['#2563eb', '#3b82f6', '#60a5fa', '#e2e8f0'],
    });
  } catch {
    // Ignore canvas-confetti error if canvas unavailable
  }
}
