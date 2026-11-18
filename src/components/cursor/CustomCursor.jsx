import { useEffect, useRef } from 'react';
import { useCursor } from './CursorProvider';

const RING_EASE = 0.18; // lower = more trailing delay

/** Glowing dot (tracks exactly) + trailing ring (eased), driven by rAF. */
export default function CustomCursor() {
  const { subscribe } = useCursor();
  const rootRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const target = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let frame = 0;
    let initialised = false;

    const animateRing = () => {
      ring.x += (target.x - ring.x) * RING_EASE;
      ring.y += (target.y - ring.y) * RING_EASE;
      ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      // Stop the loop once the ring has caught up; restart on next move.
      if (Math.abs(target.x - ring.x) > 0.1 || Math.abs(target.y - ring.y) > 0.1) {
        frame = requestAnimationFrame(animateRing);
      } else {
        frame = 0;
      }
    };

    const unsubscribe = subscribe((s) => {
      const root = rootRef.current;
      root.dataset.state = s.hover;
      root.dataset.surface = s.surface;
      root.dataset.hidden = String(!s.visible);
      root.dataset.pressed = String(s.pressed);

      target.x = s.x;
      target.y = s.y;
      if (!initialised && s.visible) {
        ring.x = s.x;
        ring.y = s.y;
        initialised = true;
      }
      dotRef.current.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`;
      if (!frame) frame = requestAnimationFrame(animateRing);
    });

    return () => {
      unsubscribe();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [subscribe]);

  return (
    <div ref={rootRef} className="cursor-root" data-hidden="true" aria-hidden="true">
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </div>
  );
}
