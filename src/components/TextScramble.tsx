import { useState, useEffect, useRef, useCallback } from 'react';

const sequence = ['UA', 'DE', 'PL', 'UK', 'CZ', 'RO'];
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const SCRAMBLE_DURATION = 400;
const DISPLAY_DURATION = 1800;

const TextScramble = () => {
  const [display, setDisplay] = useState(sequence[0]);
  const indexRef = useRef(0);
  const rafRef = useRef<number>();
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const scrambleTo = useCallback((target: string) => {
    const start = performance.now();
    const scramble = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / SCRAMBLE_DURATION, 1);
      const resolved = Math.floor(progress * target.length);
      const text = target
        .split('')
        .map((ch, i) => {
          if (i < resolved) return target[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');
      setDisplay(text);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(scramble);
      }
    };
    rafRef.current = requestAnimationFrame(scramble);
  }, []);

  useEffect(() => {
    const tick = () => {
      indexRef.current = (indexRef.current + 1) % sequence.length;
      scrambleTo(sequence[indexRef.current]);
      timeoutRef.current = setTimeout(tick, DISPLAY_DURATION);
    };
    timeoutRef.current = setTimeout(tick, DISPLAY_DURATION);
    return () => {
      clearTimeout(timeoutRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scrambleTo]);

  return (
    <span className="font-bebas text-[clamp(36px,5vw,56px)] text-primary leading-none block">
      {display}
    </span>
  );
};

export default TextScramble;