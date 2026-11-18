import { motion } from 'framer-motion';
import { fadeUp, staggerParent, viewport } from '../motion/variants';

/** Eyebrow + heading + intro, revealed in sequence. */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  intro,
  surface = 'dark',
  align = 'left',
  as: Heading = 'h2',
  className = '',
  children,
}) {
  const light = surface === 'light';
  const centered = align === 'center';
  return (
    <motion.div
      className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}
      variants={staggerParent(0.08)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      {eyebrow && (
        <motion.p variants={fadeUp} className={light ? 'eyebrow-light' : 'eyebrow-dark'}>
          <span className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-electric' : 'bg-cyan-400'}`} aria-hidden="true" />
          {eyebrow}
        </motion.p>
      )}
      <motion.div variants={fadeUp}>
        <Heading
          className={`mt-5 text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
            light ? 'text-slate-900' : 'text-white'
          }`}
        >
          {title}
          {highlight && (
            <>
              {' '}
              <span className={light ? 'text-gradient-deep' : 'text-gradient'}>{highlight}</span>
            </>
          )}
        </Heading>
      </motion.div>
      {intro && (
        <motion.p
          variants={fadeUp}
          className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-slate-600' : 'text-slate-400'}`}
        >
          {intro}
        </motion.p>
      )}
      {children && <motion.div variants={fadeUp}>{children}</motion.div>}
    </motion.div>
  );
}
