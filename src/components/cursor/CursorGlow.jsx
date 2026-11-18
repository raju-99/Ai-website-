import { useEffect, useRef } from 'react';
import { useCursor } from './CursorProvider';

const GLOW_EASE = 0.08;

/** Site-wide ambient light that drifts after the pointer. Decorative only. */
export default function CursorGlow() {
  const { subscribe } = useCursor();
  const ref = useRef(null);

  useEffect(() => {
    const target = { x: -1000, y: -1000 };
    const pos = { x: -1000, y: -1000 };
    let frame = 0;
    let initialised = false;

    const animate = () => {
      pos.x += (target.x - pos.x) * GLOW_EASE;
      pos.y += (target.y - pos.y) * GLOW_EASE;
      ref.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (Math.abs(target.x - pos.x) > 0.5 || Math.abs(target.y - pos.y) > 0.5) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };

    const unsubscribe = subscribe((s) => {
      const el = ref.current;
      el.dataset.active = String(s.visible);
      el.dataset.surface = s.surface;
      target.x = s.x;
      target.y = s.y;
      if (!initialised && s.visible) {
        pos.x = s.x;
        pos.y = s.y;
        initialised = true;
      }
      if (!frame) frame = requestAnimationFrame(animate);
    });

    return () => {
      unsubscribe();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [subscribe]);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
