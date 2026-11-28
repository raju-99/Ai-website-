import { Fragment, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import AmbientBackground from '../common/AmbientBackground';
import NetworkCanvas from '../common/NetworkCanvas';
import MagneticButton from '../motion/MagneticButton';
import { pillars } from '../../data/company';
import { siteConfig } from '../../config/siteConfig';
import { ease } from '../motion/variants';
import { usePointerPosition } from '../../hooks/usePointerPosition';
import { usePointerEffects } from '../../hooks/useReducedMotion';

const word = {
  hidden: { opacity: 0, y: '0.6em', filter: 'blur(8px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, ease, delay: 0.15 + i * 0.07 },
  }),
};

const line1 = ['From', 'AI', 'Ideas', 'to'];
const line2 = ['AI', 'in', 'Production.'];

// Positions for the four category chips orbiting the core (desktop)
const chipPositions = [
  'left-[-4%] top-[8%]',
  'right-[-6%] top-[20%]',
  'left-[-8%] bottom-[18%]',
  'right-[-2%] bottom-[6%]',
];

export default function Hero() {
  const sectionRef = useRef(null);
  const pointerEffects = usePointerEffects();
  usePointerPosition(sectionRef, { enabled: pointerEffects });

  // Parallax for the visual: normalised pointer offset, springs avoid re-renders
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const coreX = useTransform(sx, (v) => v * 18);
  const coreY = useTransform(sy, (v) => v * 18);
  const ringX = useTransform(sx, (v) => v * -10);
  const ringY = useTransform(sy, (v) => v * -10);
  const chipX = useTransform(sx, (v) => v * 28);
  const chipY = useTransform(sy, (v) => v * 28);

  const onMove = (e) => {
    if (!pointerEffects) return;
    const r = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={onMove}
      data-surface="dark"
      className="section-spotlight relative flex min-h-[100svh] items-center overflow-hidden bg-midnight pb-20 pt-32 lg:pt-28"
    >
      <AmbientBackground variant="hero" />
      <NetworkCanvas />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-midnight" />

      <div className="container-site relative z-[1] grid items-center gap-16 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease } }}
            className="eyebrow-dark"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            {siteConfig.descriptor}
          </motion.p>

          <h1 className="mt-7 text-[2.6rem] font-bold leading-[1.04] text-white sm:text-6xl lg:text-[4.4rem]">
            {/* Real spaces between word spans keep the heading readable to copy-paste, search engines and screen readers */}
            <span className="block">
              {line1.map((w, i) => (
                <Fragment key={w + i}>
                  <motion.span custom={i} variants={word} initial="hidden" animate="visible" className="inline-block">
                    {w}
                  </motion.span>{' '}
                </Fragment>
              ))}
            </span>
            <span className="block">
              {line2.map((w, i) => (
                <Fragment key={w + i}>
                  <motion.span
                    custom={i + line1.length}
                    variants={word}
                    initial="hidden"
                    animate="visible"
                    className="inline-block pb-1"
                  >
                    {w}
                  </motion.span>
                  {i < line2.length - 1 && ' '}
                </Fragment>
              ))}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.75 } }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-slate-400 sm:text-xl"
          >
            {siteConfig.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.9 } }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton to="/contact" variant="ghost-dark">Discuss Your AI Project</MagneticButton>
            <MagneticButton to="/services" variant="ghost-dark">
              Explore Our Services
            </MagneticButton>
          </motion.div>
        </div>

        {/* AI core visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 1.2, ease, delay: 0.3 } }}
          className="relative mx-auto hidden aspect-square w-full max-w-[500px] lg:block"
          aria-hidden="true"
        >
          <motion.div style={{ x: ringX, y: ringY }} className="absolute inset-0">
            <div className="absolute inset-0 animate-[spin_60s_linear_infinite] rounded-full border border-dashed border-green-400/20" />
            <div className="absolute inset-[12%] animate-[spin_40s_linear_infinite_reverse] rounded-full border border-green-400/25">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-green-400 shadow-[0_0_16px_rgba(134,239,172,0.9)]" />
            </div>
            <div className="absolute inset-[26%] animate-[spin_24s_linear_infinite] rounded-full border border-green-300/30">
              <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-green-300 shadow-[0_0_14px_rgba(134,239,172,0.9)]" />
            </div>
          </motion.div>

          <motion.div style={{ x: coreX, y: coreY }} className="absolute inset-[36%] grid place-items-center">
            <div className="bg-brand-gradient animate-gradient-pan absolute inset-0 rounded-[2rem] opacity-90 blur-2xl" />
            <div className="bg-brand-gradient animate-gradient-pan relative grid h-full w-full place-items-center rounded-[2rem] border border-white/20 shadow-[0_0_80px_-10px_rgba(34,197,94,0.8)]">
              <span className="font-display text-5xl font-bold text-[#052e16]">R</span>
            </div>
          </motion.div>

          {pillars.map((p, i) => (
            <motion.div key={p.key} style={{ x: chipX, y: chipY }} className={`absolute ${chipPositions[i]}`}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.9 + i * 0.12 } }}
                className="animate-float flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-md"
                style={{ animationDelay: `${-i * 3}s` }}
              >
                <span className={`grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br text-white ${p.accent}`}>
                  <p.icon size={17} />
                </span>
                <span className="text-sm font-semibold text-white">{p.short}</span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <a
        href="#overview"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' });
        }}
        className="absolute bottom-8 left-1/2 z-[1] hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-green-300 sm:flex"
      >
        Scroll
        <ArrowDown size={16} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
