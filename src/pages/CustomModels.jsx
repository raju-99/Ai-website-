import { Crosshair, ShieldCheck, Coins } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import SpotlightCard from '../components/motion/SpotlightCard';
import LifecycleFlow from '../components/ui/LifecycleFlow';
import MagneticButton from '../components/motion/MagneticButton';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { modelServices } from '../data/models';

const reasons = [
  { icon: Crosshair, label: 'Accurate', text: 'Adapted to your terminology, tone, data and domain.' },
  { icon: ShieldCheck, label: 'Private', text: 'Hosted in your own cloud or on-premise.' },
  { icon: Coins, label: 'Affordable', text: 'Compact, optimised models sized to the task.' },
];


export default function CustomModels() {
  return (
    <PageTransition
      title="Custom Models"
      description="Fine-tuned LLMs, private open-source models, machine learning, deep learning and computer vision models trained on your data and deployed where you need them."
    >
      <PageHero
        crumb="Custom Models"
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
                <span className="card-icon mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-green-500 to-green-500 text-white">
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
                <span className="card-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-green-400/20 bg-gradient-to-br from-green-500/25 to-green-500/25 text-green-200">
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
                      <li key={t} className="chip border border-green-300/20 bg-green-400/10 text-green-100">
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

      {/* Lifecycle — follows another dark section, so it skips its own top padding */}
      <Section spotlight className="!pt-0">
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
