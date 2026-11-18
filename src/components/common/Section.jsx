import { useRef } from 'react';
import { usePointerPosition } from '../../hooks/usePointerPosition';
import { usePointerEffects } from '../../hooks/useReducedMotion';

/**
 * Page section with a dark or light surface. `data-surface` lets the cursor
 * adapt its colour; `spotlight` adds a pointer-following light on dark sections.
 */
export default function Section({
  id,
  surface = 'dark',
  spotlight = false,
  grid = false,
  className = '',
  containerClassName = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const pointerEffects = usePointerEffects();
  usePointerPosition(ref, { enabled: spotlight && pointerEffects });

  const surfaceClasses =
    surface === 'light' ? 'bg-mist text-slate-600' : 'bg-midnight text-slate-300';

  return (
    <section
      ref={ref}
      id={id}
      data-surface={surface}
      className={`relative overflow-hidden py-20 sm:py-24 lg:py-28 ${surfaceClasses} ${
        spotlight ? 'section-spotlight' : ''
      } ${className}`}
      {...rest}
    >
      {grid && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${surface === 'light' ? 'bg-grid-light' : 'bg-grid'}`}
        />
      )}
      <div className={`container-site relative z-[1] ${containerClassName}`}>{children}</div>
    </section>
  );
}
