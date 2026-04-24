'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'b', 'a'
];

export function Konami() {
  useEffect(() => {
    let index = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === KONAMI_CODE[index] || e.key.toLowerCase() === KONAMI_CODE[index].toLowerCase()) {
        index++;
        if (index === KONAMI_CODE.length) {
          triggerEasterEgg();
          index = 0; // reset
        }
      } else {
        index = 0;
        if (e.key === KONAMI_CODE[0]) {
           index = 1;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const triggerEasterEgg = () => {
    const duration = 5 * 1000;
    const end = Date.now() + duration;

    const colors = ['#3b82f6', '#e2e8f0', '#020617'];

    (function frame() {
      confetti({
        particleCount: 8,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors
      });
      confetti({
        particleCount: 8,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return null;
}
