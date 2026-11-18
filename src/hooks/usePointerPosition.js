import { useEffect } from 'react';

/**
 * Writes the pointer position relative to `ref` into CSS custom properties
 * (--x / --y, in px) on that element, batched with requestAnimationFrame.
 * No React state is touched, so nothing re-renders on pointer move.
 *
 * Optional `tilt` (max degrees) also applies a restrained 3D rotation.
 */
export function usePointerPosition(ref, { enabled = true, tilt = 0, lift = 0 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return undefined;

    let frame = 0;
    let rect = null;
    let px = 0;
    let py = 0;

    const apply = () => {
      frame = 0;
      if (!rect) return;
      const x = px - rect.left;
      const y = py - rect.top;
      el.style.setProperty('--x', `${x}px`);
      el.style.setProperty('--y', `${y}px`);
      if (tilt) {
        const rx = ((y / rect.height) - 0.5) * -2 * tilt;
        const ry = ((x / rect.width) - 0.5) * 2 * tilt;
        el.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(
          2,
        )}deg) translate3d(0, ${-lift}px, 0)`;
      }
    };

    const onEnter = () => {
      rect = el.getBoundingClientRect();
      if (tilt) el.style.transition = 'transform 150ms ease-out, box-shadow 400ms ease';
    };
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!rect) rect = el.getBoundingClientRect();
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      rect = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      if (tilt) {
        el.style.transition = '';
        el.style.transform = '';
      }
    };

    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
      el.style.transform = '';
    };
  }, [ref, enabled, tilt, lift]);
}
