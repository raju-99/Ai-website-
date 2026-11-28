import { motion } from 'framer-motion';
import { GitBranch, Check, X } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import ProcessTimeline from '../components/ui/ProcessTimeline';
import SpotlightCard from '../components/motion/SpotlightCard';
import Reveal from '../components/motion/Reveal';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { phases, goNoGo, singlePhase } from '../data/process';
import { ease, viewport } from '../components/motion/variants';

export default function Process() {
  return (
    <PageTransition
      title="Process"
      description="A four-phase engagement (Assess, Prove, Build, Run & Improve) with a go / no-go decision after each phase, so you invest more only when results are proven."
    >
      <PageHero
        crumb="Process"
        eyebrow="How we engage"
        title="Start small, scale when"
        highlight="results are proven"
        intro="Four phases take you from assessment to operations, and you invest more only when the previous phase has delivered."
      >
        <ol className="flex flex-wrap items-center gap-2 text-sm" aria-label="Phases at a glance">
          {phases.map((p, i) => (
            <li key={p.title} className="flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-medium text-slate-200">
                {p.title} <span className="text-slate-500">· {p.duration}</span>
              </span>
              {i < phases.length - 1 && <span className="h-px w-4 bg-green-400/50" aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </PageHero>

      <Section spotlight grid>
        <SectionHeading eyebrow="Four phases" title="From first assessment to" highlight="continuous improvement" align="center" />
        <div className="mt-16">
          <ProcessTimeline variant="vertical" />
        </div>
      </Section>

      {/* Go / no-go gate */}
      <Section surface="light" grid>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Decision gates"
            title="A go / no-go decision"
            highlight="after every phase"
            intro={goNoGo}
            surface="light"
          />
          <Reveal>
            <SpotlightCard tone="light" className="p-8">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-green-500/10 text-green-500">
                  <GitBranch size={20} aria-hidden="true" />
                </span>
                <p className="font-display text-lg font-semibold text-slate-900">End of each phase</p>
              </div>
              <p className="mt-4 text-slate-600">Results are reviewed against the success metrics agreed at the start.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.2 } }}
                  viewport={viewport}
                  className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5"
                >
                  <p className="flex items-center gap-2 font-semibold text-emerald-700">
                    <Check size={18} aria-hidden="true" /> Go
                  </p>
                  <p className="mt-2 text-sm text-emerald-800/80">The phase delivered, so you move on to the next one.</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0, transition: { duration: 0.6, ease, delay: 0.35 } }}
                  viewport={viewport}
                  className="rounded-2xl border border-rose-200 bg-rose-50 p-5"
                >
                  <p className="flex items-center gap-2 font-semibold text-rose-700">
                    <X size={18} aria-hidden="true" /> No-go
                  </p>
                  <p className="mt-2 text-sm text-rose-800/80">You stop without committing further investment.</p>
                </motion.div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      {/* Single-phase engagements */}
      <Section spotlight>
        <SectionHeading eyebrow="Flexible engagement" title="Need just" highlight="one phase?" intro={singlePhase} align="center" />
        <StaggerContainer className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <StaggerItem>
            <SpotlightCard tilt={4} className="h-full p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green-300">Prove · 4–6 weeks</p>
              <h3 className="mt-3 text-xl font-semibold text-white">A pilot</h3>
              <p className="mt-2 text-slate-400">{phases[1].deliverable}</p>
            </SpotlightCard>
          </StaggerItem>
          <StaggerItem>
            <SpotlightCard tilt={4} className="h-full p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green-300">For AI you already run</p>
              <h3 className="mt-3 text-xl font-semibold text-white">An AI health check</h3>
              <p className="mt-2 text-slate-400">
                Improve the accuracy, speed and cost of AI you already run; add evaluation and guardrails; switch models safely.
              </p>
            </SpotlightCard>
          </StaggerItem>
        </StaggerContainer>
      </Section>

      <CTASection
        title="Start with a two-week assessment"
        body={`In two weeks, the Assess phase gives you a ${phases[0].deliverable.charAt(0).toLowerCase()}${phases[0].deliverable.slice(1)} You decide whether to go further from there.`}
        secondary={{ label: 'Why Us?', to: '/why-us' }}
      />
    </PageTransition>
  );
}
