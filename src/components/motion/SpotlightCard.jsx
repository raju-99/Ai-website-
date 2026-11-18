import { useRef } from 'react';
import { usePointerPosition } from '../../hooks/usePointerPosition';
import { usePointerEffects } from '../../hooks/useReducedMotion';

/**
 * Card with a pointer-following gradient border and inner spotlight.
 * `tilt` (degrees) adds a restrained 3D tilt on fine pointers only.
 * `tone` picks the dark or light card surface.
 */
export default function SpotlightCard({
  as: Component = 'div',
  tone = 'dark',
  tilt = 0,
  spotlight = true,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const pointerEffects = usePointerEffects();
  usePointerPosition(ref, { tilt: pointerEffects ? tilt : 0, lift: tilt ? 4 : 0 });

  return (
    <Component
      ref={ref}
      data-cursor="card"
      data-spotlight={spotlight ? 'true' : 'false'}
      className={`interactive-card ${tone === 'light' ? 'card-light' : 'card-dark'} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}
