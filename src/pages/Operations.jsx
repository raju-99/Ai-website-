import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { operations } from '../data/operations';
import { ease, viewport } from '../components/motion/variants';

// Orbit positions (percent of the diagram box) for the six services
const orbit = operations.map((_, i) => {
  const angle = (i / operations.length) * Math.PI * 2 - Math.PI / 2;
  return { left: 50 + Math.cos(angle) * 40, top: 50 + Math.sin(angle) * 40 };
});

/** The six operate services orbiting "AI in production". Decorative mirror of the list below. */
function OperateDiagram() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="op-line" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#16A34A" />
            <stop offset="0.5" stopColor="#22C55E" />
            <stop offset="1" stopColor="#4ADE80" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="url(#op-line)"
          strokeWidth="0.3"
          strokeDasharray="1 1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1, transition: { duration: 1.6, ease } }}
          viewport={viewport}
        />
        {orbit.map((p, i) => (
          <motion.line
            key={i}
            x1="50"
            y1="50"
            x2={p.left}
            y2={p.top}
            stroke="url(#op-line)"
            strokeWidth="0.25"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.7, transition: { duration: 0.8, ease, delay: 0.4 + i * 0.1 } }}
            viewport={viewport}
          />
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease } }}
        viewport={viewport}
        // Centre via Framer's x/y so the scale animation doesn't overwrite it
        style={{ x: '-50%', y: '-50%' }}
        className="absolute left-1/2 top-1/2 grid h-[30%] w-[30%] place-items-center"
      >
        <div className="bg-brand-gradient animate-gradient-pan absolute inset-0 rounded-full opacity-70 blur-xl" />
        <div className="bg-brand-gradient animate-gradient-pan relative grid h-full w-full place-items-center rounded-full border border-white/20 p-3 text-center">
          <span className="font-display text-xs font-semibold leading-tight text-white sm:text-sm">AI in production</span>
        </div>
      </motion.div>

      {operations.map((o, i) => (
        <motion.div
          key={o.title}
          initial={{ opacity: 0, scale: 0.6 }}
          whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease, delay: 0.6 + i * 0.1 } }}
          viewport={viewport}
          className="absolute"
          style={{ left: `${orbit[i].left}%`, top: `${orbit[i].top}%`, x: '-50%', y: '-50%' }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="grid h-12 w-12 place-items-center rounded-2xl border border-green-400/30 bg-ink text-green-300 shadow-[0_0_30px_-8px_rgba(34,197,94,0.8)] sm:h-14 sm:w-14">
              <o.icon size={22} />
            </span>
            <span className="hidden w-[9.5rem] text-center text-[0.7rem] font-semibold leading-tight text-slate-300 sm:block">
              {o.title}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Operations() {
  return (
    <PageTransition
      title="Operations"
      description="LLMOps, governance, cost optimisation, data readiness, enterprise integration (MCP) and team enablement to keep production AI reliable, safe and affordable."
    >
      <PageHero
        crumb="Operations"
        eyebrow="04 · Operate"
        title="Keep AI reliable,"
        highlight="safe and affordable"
        intro="Launching AI is only the start. From LLMOps and governance to enterprise integration and team enablement, these services keep AI reliable, secure and cost-efficient in production."
      >
        <MagneticButton to="/contact">Talk About Running AI</MagneticButton>
      </PageHero>

      <Section spotlight grid>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Run, govern and enable"
            title="Six services around"
            highlight="every production system"
            intro="Operations, governance, cost control, data readiness, integration and team enablement work together so AI keeps performing after launch."
          />
          <OperateDiagram />
        </div>
      </Section>

      <Section surface="light">
        <StaggerContainer gap={0.08} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {operations.map((o, i) => (
            <StaggerItem key={o.title}>
              <SpotlightCard tone="light" tilt={4} className="flex h-full flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="card-icon grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-green-500 to-green-700 text-white">
                    <o.icon size={22} aria-hidden="true" />
                  </span>
                  <span className="font-display text-sm font-semibold text-slate-300">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h2 className="mt-6 text-xl font-semibold text-slate-900">{o.title}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{o.description}</p>
                <ul className="mt-6 space-y-2 border-t border-slate-100 pt-5">
                  {o.capabilities.map((c) => (
                    <li key={c} className="flex items-center gap-2 text-sm font-medium text-slate-700">
                      <CheckCircle2 size={16} className="shrink-0 text-green-500" aria-hidden="true" />
                      {c}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <CTASection
        title="Keep your AI performing"
        body="Monitoring, model upgrades and continuous improvement are part of our monthly Run & Improve phase, so production AI stays accurate, secure and cost-efficient."
      />
    </PageTransition>
  );
}
