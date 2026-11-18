import { motion } from 'framer-motion';
import { Crosshair, ShieldCheck, Coins, Server, Cpu, Smartphone, Radio } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import SpotlightCard from '../components/motion/SpotlightCard';
import LifecycleFlow from '../components/ui/LifecycleFlow';
import MagneticButton from '../components/motion/MagneticButton';
import Reveal from '../components/motion/Reveal';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { modelServices, openModels, deploymentTargets } from '../data/models';
import { ease, viewport } from '../components/motion/variants';

const reasons = [
  { icon: Crosshair, label: 'Accurate', text: 'Adapted to your terminology, tone, data and domain.' },
  { icon: ShieldCheck, label: 'Private', text: 'Hosted in your own cloud or on-premise.' },
  { icon: Coins, label: 'Affordable', text: 'Compact, optimised models sized to the task.' },
];

const targetIcons = { GPU: Server, CPU: Cpu, Edge: Radio, Mobile: Smartphone };

export default function CustomModels() {
  return (
    <PageTransition title="Custom AI Models">
      <PageHero
        crumb="Custom AI Models"
        eyebrow="03 · Models"
        title="Custom AI"
        highlight="model building"
        intro="When off-the-shelf models are not accurate, private or affordable enough, we build and train models tailored to your data and domain."
      >
        <MagneticButton to="/contact">Discuss Your Model</MagneticButton>
      </PageHero>

      {/* Why custom */}
      <Section surface="light">
        <SectionHeading eyebrow="When to go custom" title="When off-the-shelf" highlight="is not enough" surface="light" align="center" />
        <StaggerContainer className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
          {reasons.map((r) => (
            <StaggerItem key={r.label}>
              <SpotlightCard tone="light" tilt={4} className="h-full p-7 text-center">
                <span className="card-icon mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-fuchsia-500 to-violet text-white">
                  <r.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">Not {r.label.toLowerCase()} enough?</h3>
                <p className="mt-2 text-slate-600">{r.text}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Service table as interactive rows */}
      <Section spotlight grid>
        <SectionHeading
          eyebrow="What we deliver"
          title="Eight model"
          highlight="capabilities"
          intro="From fine-tuned language models to vision, recommendation and search models, optimised and deployed where you need them."
        />
        <StaggerContainer as="ul" gap={0.06} className="mt-14 grid gap-4 lg:grid-cols-2">
          {modelServices.map((m, i) => (
            <StaggerItem as="li" key={m.title}>
              <SpotlightCard tilt={3} className="flex h-full gap-5 p-6">
                <span className="card-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/25 to-violet/25 text-fuchsia-200">
                  <m.icon size={22} aria-hidden="true" />
                </span>
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-xs font-semibold text-slate-600">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="text-lg font-semibold text-white">{m.title}</h3>
                  </div>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-400">{m.deliver}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${m.title} techniques`}>
                    {m.techniques.map((t) => (
                      <li key={t} className="chip border border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-100">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Open models + deployment targets */}
      <Section surface="light" grid>
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <SpotlightCard tone="light" className="h-full p-8">
              <p className="eyebrow-light">Small and private models</p>
              <h3 className="mt-5 text-2xl font-bold text-slate-900">Compact open-source models</h3>
              <p className="mt-3 text-slate-600">Hosted in your own cloud or on-premise.</p>
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {openModels.map((name, i) => (
                  <motion.li
                    key={name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: i * 0.08 } }}
                    viewport={viewport}
                    className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-5 py-6 text-center font-display text-lg font-semibold text-slate-900"
                  >
                    {name}
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          </Reveal>
          <Reveal>
            <SpotlightCard tone="light" className="h-full p-8">
              <p className="eyebrow-light">Model optimisation and deployment</p>
              <h3 className="mt-5 text-2xl font-bold text-slate-900">Distilled, quantised and served anywhere</h3>
              <p className="mt-3 text-slate-600">Distillation and quantisation, with serving on the hardware that fits your use case.</p>
              <ul className="mt-8 grid grid-cols-2 gap-3">
                {deploymentTargets.map((t, i) => {
                  const Icon = targetIcons[t];
                  return (
                    <motion.li
                      key={t}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease, delay: i * 0.08 } }}
                      viewport={viewport}
                      className="flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-5 py-6 font-display text-lg font-semibold text-slate-900"
                    >
                      <Icon size={20} className="text-electric" aria-hidden="true" />
                      {t}
                    </motion.li>
                  );
                })}
              </ul>
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      {/* Lifecycle */}
      <Section spotlight>
        <SectionHeading
          eyebrow="Full model lifecycle"
          title="From raw data to"
          highlight="models that stay accurate"
          intro="Every model moves through the same six stages, from data preparation to drift monitoring and retraining."
          align="center"
        />
        <div className="mt-14">
          <LifecycleFlow tone="dark" />
        </div>
      </Section>

      <CTASection title="Train a model on your own data" />
    </PageTransition>
  );
}
