import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { usePointerEffects } from '../../hooks/useReducedMotion';

const MAX_PULL = 10; // px — keeps the hit area under the pointer
const spring = { stiffness: 220, damping: 18, mass: 0.4 };

/**
 * CTA that drifts toward the pointer within a small range.
 * Renders a router <Link> (to), an <a> (href) or a <button>.
 * Motion values bypass React renders; disabled on touch / reduced motion.
 */
export default function MagneticButton({
  to,
  href,
  variant = 'primary',
  icon: Icon = ArrowRight,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null);
  const active = usePointerEffects();
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  const onMove = (e) => {
    if (!active || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    x.set(Math.max(-1, Math.min(1, dx)) * MAX_PULL);
    y.set(Math.max(-1, Math.min(1, dy)) * MAX_PULL * 0.6);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const classes = `${
    variant === 'primary' ? 'btn-primary' : variant === 'ghost-light' ? 'btn-ghost-light' : 'btn-ghost-dark'
  } group arrow-nudge ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon size={16} aria-hidden="true" />}
    </>
  );

  let inner;
  if (to) {
    inner = (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  } else if (href) {
    inner = (
      <a href={href} className={classes} {...rest}>
        {content}
      </a>
    );
  } else {
    inner = (
      <button type="button" className={classes} {...rest}>
        {content}
      </button>
    );
  }

  return (
    // Padding around the button widens the magnetic field without moving the hit area.
    <motion.span
      ref={ref}
      className="-m-3 inline-flex p-3"
      style={{ x, y }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {inner}
    </motion.span>
  );
}
