import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { phases } from '../../data/process';
import SpotlightCard from '../motion/SpotlightCard';
import { fadeUp, scaleIn, staggerParent, viewport } from '../motion/variants';

const phaseGradients = [
  'from-indigo-500 to-blue-500',
  'from-violet-600 to-purple-500',
  'from-pink-600 to-rose-500',
  'from-teal-600 to-emerald-500',
];

/**
 * Four-phase engagement timeline. `variant="grid"` is the compact home layout;
 * `variant="vertical"` draws a scroll-linked progress line with milestone reveals.
 */
export default function ProcessTimeline({ variant = 'grid' }) {
  if (variant === 'vertical') return <VerticalTimeline />;

  return (
    <motion.ol
      className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      variants={staggerParent(0.12)}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
    >
      <motion.span
        aria-hidden="true"
        className="absolute left-0 right-0 top-[3.25rem] hidden h-px origin-left bg-gradient-to-r from-indigo-400 via-pink-400 to-emerald-400 lg:block"
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } } }}
      />
      {phases.map((p, i) => (
        <motion.li key={p.title} variants={fadeUp} className="relative">
          <SpotlightCard tilt={4} className="h-full overflow-hidden p-6">
            <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${phaseGradients[i]}`} />
            <div className="flex items-center justify-between">
              <span className={`card-icon grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br text-white ${phaseGradients[i]}`}>
                <p.icon size={22} aria-hidden="true" />
              </span>
              <span className="font-display text-4xl font-bold text-white/10">{p.number}</span>
            </div>
            <h3 className="mt-6 text-xl font-semibold text-white">{p.title}</h3>
            <p className="mt-2 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">{p.duration}</p>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-slate-400">{p.deliverable}</p>
          </SpotlightCard>
        </motion.li>
      ))}
    </motion.ol>
  );
}

function VerticalTimeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });

  return (
    <div ref={ref} className="relative">
      {/* Track + scroll-linked fill */}
      <div aria-hidden="true" className="absolute bottom-0 left-6 top-0 w-px bg-white/10 md:left-1/2" />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute bottom-0 left-6 top-0 w-px origin-top bg-gradient-to-b from-indigo-400 via-pink-400 to-emerald-400 shadow-[0_0_12px_rgba(103,232,249,0.6)] md:left-1/2"
      />

      <ol className="space-y-12 md:space-y-20">
        {phases.map((p, i) => {
          const right = i % 2 === 1;
          return (
            <li key={p.title} className="relative grid md:grid-cols-2 md:gap-16">
              <motion.span
                aria-hidden="true"
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.8 }}
                style={{ x: '-50%' }}
                className={`absolute left-6 top-8 z-[2] grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br text-white shadow-[0_0_30px_-4px_rgba(6,182,212,0.7)] ring-4 ring-midnight md:left-1/2 ${phaseGradients[i]}`}
              >
                <p.icon size={20} />
              </motion.span>

              <motion.div
                variants={{
                  hidden: { opacity: 0, x: right ? 40 : -40 },
                  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                className={`pl-16 md:pl-0 ${right ? 'md:col-start-2' : 'md:pr-4 md:text-right'}`}
              >
                <SpotlightCard tilt={4} className="overflow-hidden p-6 text-left sm:p-8">
                  <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${phaseGradients[i]}`} />
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-sm font-semibold text-slate-500">Phase {p.number}</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100">{p.duration}</span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">{p.title}</h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">Deliverable</p>
                  <p className="mt-2 text-base leading-relaxed text-slate-300">{p.deliverable}</p>
                  <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 text-sm text-slate-400">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    {i < phases.length - 1 ? 'Ends with a go / no-go decision against agreed success metrics' : 'Ongoing, reviewed against agreed success metrics'}
                  </p>
                </SpotlightCard>
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
