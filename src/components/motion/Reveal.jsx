import { motion } from 'framer-motion';
import { fadeUp, viewport } from './variants';

/** Reveals its children once when scrolled into view. */
export default function Reveal({ as = 'div', variants = fadeUp, delay = 0, className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      transition={delay ? { delay } : undefined}
      {...rest}
    >
      {children}
    </Component>
  );
}
