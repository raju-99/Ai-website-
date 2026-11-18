import { useEffect, useState } from 'react';

function useMediaQuery(query) {
  const get = () => typeof window !== 'undefined' && window.matchMedia(query).matches;
  const [matches, setMatches] = useState(get);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** True for a precise, hover-capable pointer (mouse / trackpad), false on touch. */
export function useFinePointer() {
  return useMediaQuery('(hover: hover) and (pointer: fine)');
}

/** Pointer-driven effects (tilt, magnetic, custom cursor) run only when both allow it. */
export function usePointerEffects() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  return fine && !reduced;
}
