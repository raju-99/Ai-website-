import { Clock, Crosshair, Receipt } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import FeatureCard from '../components/ui/FeatureCard';
import SpotlightCard from '../components/motion/SpotlightCard';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import MagneticButton from '../components/motion/MagneticButton';
import { services, outcomeMetrics as metrics } from '../data/services';
import { singlePhase } from '../data/process';

const metricIcons = [Clock, Crosshair, Receipt];

export default function Services() {
  return (
    <PageTransition
      title="AI Services"
      description="AI services that add generative AI, AI agents and intelligent automation to your existing applications, data and workflows, without a disruptive rebuild."
    >
      <PageHero
        crumb="AI Services"
        eyebrow="01 · Enhance"
        title="Make your existing systems"
        highlight="smarter"
        intro="We add generative AI, AI agents and intelligent automation to the applications, data and workflows you already own, without a disruptive rebuild."
      >
        <div className="flex flex-wrap gap-4">
          <MagneticButton to="/contact" variant="ghost-dark">Discuss Your AI Project</MagneticButton>
          <MagneticButton to="/solutions" variant="ghost-dark">
            Need something new?
          </MagneticButton>
        </div>
      </PageHero>

      <Section surface="light" grid>
        <SectionHeading
          eyebrow="Eight services"
          title="AI added to what"
          highlight="you already run"
          intro="From knowledge assistants and copilots to document intelligence and engineering productivity, each service is integrated with the systems your teams already use."
          surface="light"
        />
        <StaggerContainer gap={0.07} className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <StaggerItem key={s.slug} id={s.slug} className="scroll-mt-28">
              <FeatureCard
                tone="light"
                icon={s.icon}
                number={String(i + 1).padStart(2, '0')}
                title={s.title}
                description={s.description}
                value={s.value}
                tags={s.highlights}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <Section spotlight>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="Business value"
            title="Measured against"
            highlight="agreed success metrics"
            intro="Every project has agreed success metrics, such as hours saved, accuracy or cost per transaction, so you can see the value of each service in your own numbers."
          />
          <StaggerContainer className="grid gap-4 sm:grid-cols-3">
            {metrics.map((m, i) => {
              const Icon = metricIcons[i];
              return (
                <StaggerItem key={m}>
                  <SpotlightCard tilt={5} className="flex h-full flex-col items-center p-6 text-center">
                    <span className="card-icon grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-green-700/30 to-green-500/30 text-green-300">
                      <Icon size={24} aria-hidden="true" />
                    </span>
                    <span className="mt-4 font-display text-base font-semibold text-white">{m}</span>
                  </SpotlightCard>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </Section>

      <CTASection
        title="Start with the AI you already run"
        body={`Not sure where to begin? ${singlePhase} A health check improves the accuracy, speed and cost of your current AI, adds evaluation and guardrails, and helps you switch models safely.`}
        secondary={{ label: 'See How We Engage', to: '/process' }}
      />
    </PageTransition>
  );
}
