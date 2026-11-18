import { motion } from 'framer-motion';
import { fadeUp, staggerParent, stagger, viewport } from './variants';

/** Parent that staggers the reveal of <StaggerItem> children. */
export default function StaggerContainer({ as = 'div', gap = stagger.base, delay = 0, className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={staggerParent(gap, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      {...rest}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ as = 'div', variants = fadeUp, className, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component className={className} variants={variants} {...rest}>
      {children}
    </Component>
  );
}
