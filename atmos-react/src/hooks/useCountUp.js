import { useEffect, useRef, useState } from 'react';

// Animasi angka "berjalan" dari nilai lama ke nilai baru (easeOutCubic).
export function useCountUp(target, decimals = 0, duration = 650) {
  const safe = typeof target === 'number' && !isNaN(target) ? target : 0;
  const [val, setVal] = useState(safe);
  const fromRef = useRef(safe);
  const rafRef  = useRef();

  useEffect(() => {
    const from  = fromRef.current;
    const start = performance.now();
    cancelAnimationFrame(rafRef.current);

    const step = now => {
      const t     = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(from + (safe - from) * eased);
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else fromRef.current = safe;
    };
    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [safe, duration]);

  return decimals > 0 ? val.toFixed(decimals) : Math.round(val);
}