import { createContext, useContext, useEffect, useMemo, useRef } from 'react';
import { usePointerEffects } from '../../hooks/useReducedMotion';
import CustomCursor from './CustomCursor';
import CursorGlow from './CursorGlow';

const CursorContext = createContext({ enabled: false, subscribe: () => () => {} });

const INTERACTIVE = 'a, button, [role="button"], summary, label[for], [data-cursor="link"]';
const TEXT_FIELDS = 'input:not([type="checkbox"]):not([type="radio"]):not([type="submit"]), textarea, [contenteditable="true"]';
const CARD = '[data-cursor="card"]';

/**
 * One global pointer listener for the whole site. Subscribers receive raw
 * pointer coordinates and context (hover state, surface) and update their own
 * DOM nodes directly — React never re-renders on pointer move.
 */
export function CursorProvider({ children }) {
  const enabled = usePointerEffects();
  const subscribers = useRef(new Set());

  useEffect(() => {
    if (!enabled) return undefined;
    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    const state = { x: -100, y: -100, hover: 'default', surface: 'dark', visible: false, pressed: false };
    let frame = 0;

    const emit = () => {
      frame = 0;
      subscribers.current.forEach((fn) => fn(state));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(emit);
    };

    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      state.x = e.clientX;
      state.y = e.clientY;
      state.visible = true;
      schedule();
    };
    const onOver = (e) => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      let hover = 'default';
      if (t.closest(TEXT_FIELDS)) hover = 'text';
      else if (t.closest(INTERACTIVE)) hover = 'link';
      else if (t.closest(CARD)) hover = 'card';
      const surfaceEl = t.closest('[data-surface]');
      state.hover = hover;
      state.surface = surfaceEl ? surfaceEl.getAttribute('data-surface') : 'dark';
      schedule();
    };
    const onDown = () => {
      state.pressed = true;
      schedule();
    };
    const onUp = () => {
      state.pressed = false;
      schedule();
    };
    const onLeaveWindow = () => {
      state.visible = false;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeaveWindow);
    window.addEventListener('blur', onLeaveWindow);

    return () => {
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
      window.removeEventListener('blur', onLeaveWindow);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);

  const value = useMemo(
    () => ({
      enabled,
      subscribe(fn) {
        subscribers.current.add(fn);
        return () => subscribers.current.delete(fn);
      },
    }),
    [enabled],
  );

  return (
    <CursorContext.Provider value={value}>
      {children}
      {enabled && (
        <>
          <CursorGlow />
          <CustomCursor />
        </>
      )}
    </CursorContext.Provider>
  );
}

export function useCursor() {
  return useContext(CursorContext);
}
