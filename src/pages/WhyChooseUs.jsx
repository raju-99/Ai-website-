import { motion } from 'framer-motion';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import FeatureCard from '../components/ui/FeatureCard';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import Reveal from '../components/motion/Reveal';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { reasons, modelProviders, cloudProviders } from '../data/whyUs';
import { ease, viewport } from '../components/motion/variants';

function ProviderGroup({ label, items, delay = 0 }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <ul className="mt-4 flex flex-wrap gap-3">
        {items.map((name, i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: delay + i * 0.07 } }}
            viewport={viewport}
            className="rounded-xl border border-white/10 bg-white/[0.05] px-5 py-3 font-display text-sm font-semibold text-white transition-colors hover:border-green-400/40"
          >
            {name}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <PageTransition
      title="Why Us?"
      description="Faster delivery, production-grade engineering, measured outcomes, vendor-neutral model and cloud choices, protected data and knowledge transfer to your team."
    >
      <PageHero
        crumb="Why Us?"
        eyebrow="Why us"
        title="Why work"
        highlight="with us"
        intro="A partner focused on outcomes, speed and long-term ownership by your team."
      >
        <MagneticButton to="/contact" variant="ghost-dark">Discuss Your AI Project</MagneticButton>
      </PageHero>

      <Section surface="light" grid>
        <SectionHeading eyebrow="Six reasons" title="Outcomes, speed and" highlight="long-term ownership" surface="light" align="center" />
        <StaggerContainer gap={0.08} className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <StaggerItem key={r.title}>
              <FeatureCard
                tone="light"
                icon={r.icon}
                number={String(i + 1).padStart(2, '0')}
                title={r.title}
                description={r.description}
                tags={r.tags}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <Section spotlight grid>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            eyebrow="Vendor-neutral"
            title="The right model and cloud,"
            highlight="without lock-in"
            intro="We select models and clouds on merit, based on the accuracy, privacy and cost your use case needs, so you are never tied to a single provider."
          />
          <Reveal>
            <SpotlightCard tilt={3} className="space-y-8 p-8">
              <ProviderGroup label="Models" items={modelProviders} />
              <ProviderGroup label="Clouds" items={cloudProviders} delay={0.3} />
            </SpotlightCard>
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </PageTransition>
  );
}
