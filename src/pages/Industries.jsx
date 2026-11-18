import { Headset, Megaphone, Wallet, Users, Scale, Settings, Code } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import IndustryCard from '../components/industries/IndustryCard';
import SpotlightCard from '../components/motion/SpotlightCard';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { industries, businessFunctions } from '../data/industries';

const functionIcons = [Headset, Megaphone, Wallet, Users, Scale, Settings, Code];
const totalUseCases = industries.reduce((n, i) => n + i.useCases.length, 0);

export default function Industries() {
  return (
    <PageTransition title="Industries">
      <PageHero
        crumb="Industries"
        eyebrow="Use cases by industry"
        title="Ready-to-adapt patterns for"
        highlight="10 industries"
        intro="We bring ready-to-adapt solution patterns for the industries below, so your project starts from proven building blocks."
      >
        <ul className="flex flex-wrap gap-2" aria-label="Industries on this page">
          {industries.map((ind) => (
            <li key={ind.name}>
              <a
                href={`#industry-${ind.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
                className="chip border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                {ind.name}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <Section spotlight grid>
        <SectionHeading
          eyebrow={`${industries.length} industries · ${totalUseCases} use cases`}
          title="Where AI is already"
          highlight="ready to work for you"
        />
        <StaggerContainer gap={0.06} className="mt-14 grid gap-5 md:grid-cols-2">
          {industries.map((ind, i) => (
            <StaggerItem
              key={ind.name}
              id={`industry-${ind.name.toLowerCase().replace(/[^a-z]+/g, '-')}`}
              className="scroll-mt-28"
            >
              <IndustryCard industry={ind} index={i} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <Section surface="light" grid>
        <SectionHeading
          eyebrow="By business function"
          title="Or delivered by"
          highlight="business function"
          intro="Each industry pattern can also be delivered by business function across your organisation."
          surface="light"
          align="center"
        />
        <StaggerContainer as="ul" gap={0.05} className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {businessFunctions.map((f, i) => {
            const Icon = functionIcons[i];
            return (
              <StaggerItem as="li" key={f} className={i === businessFunctions.length - 1 ? 'col-span-2 sm:col-span-1' : ''}>
                <SpotlightCard tone="light" tilt={5} className="flex h-full flex-col items-center p-6 text-center">
                  <span className="card-icon grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric to-cyan text-white">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="mt-4 font-display text-sm font-semibold text-slate-900 sm:text-base">{f}</span>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </Section>

      <CTASection title="Bring a use case from your industry" />
    </PageTransition>
  );
}
