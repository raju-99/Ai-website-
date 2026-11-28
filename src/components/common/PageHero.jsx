import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import AmbientBackground from './AmbientBackground';
import NetworkCanvas from './NetworkCanvas';
import { fadeUp, staggerParent } from '../motion/variants';
import { usePointerPosition } from '../../hooks/usePointerPosition';
import { usePointerEffects } from '../../hooks/useReducedMotion';

/** Shared hero for inner pages: breadcrumb, eyebrow, title, intro, actions. */
export default function PageHero({ eyebrow, title, highlight, intro, crumb, children, network = true }) {
  const ref = useRef(null);
  const pointerEffects = usePointerEffects();
  usePointerPosition(ref, { enabled: pointerEffects });

  return (
    <section
      ref={ref}
      data-surface="dark"
      className="section-spotlight relative overflow-hidden bg-midnight pb-20 pt-36 sm:pb-24 sm:pt-44"
    >
      <AmbientBackground />
      {network && <NetworkCanvas density={0.55} className="opacity-70" />}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-green-400/40 to-transparent" />

      <motion.div
        className="container-site relative z-[1]"
        variants={staggerParent(0.1, 0.1)}
        initial="hidden"
        animate="visible"
      >
        {crumb && (
          <motion.nav variants={fadeUp} aria-label="Breadcrumb" className="mb-6 text-sm text-slate-400">
            <ol className="flex items-center gap-1.5">
              <li>
                <Link to="/" className="-mx-2 -my-2.5 inline-block px-2 py-2.5 hover:text-white">
                  <span className="link-underline">Home</span>
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={14} />
              </li>
              <li aria-current="page" className="text-green-300">
                {crumb}
              </li>
            </ol>
          </motion.nav>
        )}
        {eyebrow && (
          <motion.p variants={fadeUp} className="eyebrow-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-green-400" aria-hidden="true" />
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          variants={fadeUp}
          className="mt-6 max-w-4xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-6xl"
        >
          {title} {highlight && <span className="text-accent">{highlight}</span>}
        </motion.h1>
        {intro && (
          <motion.p variants={fadeUp} className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-400">
            {intro}
          </motion.p>
        )}
        {children && (
          <motion.div variants={fadeUp} className="mt-10">
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
