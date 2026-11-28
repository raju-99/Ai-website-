import { useRef } from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '../motion/MagneticButton';
import NetworkCanvas from './NetworkCanvas';
import { fadeUp, staggerParent, viewport } from '../motion/variants';
import { siteConfig } from '../../config/siteConfig';
import { usePointerPosition } from '../../hooks/usePointerPosition';
import { usePointerEffects } from '../../hooks/useReducedMotion';

/** Closing call to action used at the end of every page. */
export default function CTASection({
  title = 'Ready to turn AI into results?',
  body = siteConfig.closing,
  primary = { label: 'Discuss Your AI Project', to: '/contact' },
  secondary = { label: 'See How We Engage', to: '/process' },
}) {
  const ref = useRef(null);
  const pointerEffects = usePointerEffects();
  usePointerPosition(ref, { enabled: pointerEffects });

  return (
    <section data-surface="dark" className="relative bg-midnight py-20 sm:py-24">
      <div className="container-site">
        <motion.div
          ref={ref}
          variants={staggerParent(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="section-spotlight relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#052e16] via-[#14532d] to-[#064e3b] px-6 py-16 text-center sm:px-12 sm:py-20"
        >
          <NetworkCanvas density={0.4} className="opacity-60" />
          <div aria-hidden="true" className="bg-brand-gradient animate-gradient-pan absolute inset-x-0 top-0 h-1" />
          <motion.h2
            variants={fadeUp}
            className="relative mx-auto max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
          >
            {title}
          </motion.h2>
          <motion.p variants={fadeUp} className="relative mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {body}
          </motion.p>
          <motion.div variants={fadeUp} className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton to={primary.to} variant="ghost-dark">{primary.label}</MagneticButton>
            {secondary && (
              <MagneticButton to={secondary.to} variant="ghost-dark">
                {secondary.label}
              </MagneticButton>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
