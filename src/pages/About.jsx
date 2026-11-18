import { Target, Layers, Cloud, Smartphone, Tv, Building2, Bot, BookOpenCheck, Cpu } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import StatsGrid from '../components/common/StatsGrid';
import CTASection from '../components/common/CTASection';
import FeatureCard from '../components/ui/FeatureCard';
import SpotlightCard from '../components/motion/SpotlightCard';
import Reveal from '../components/motion/Reveal';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import MagneticButton from '../components/motion/MagneticButton';
import { overview, pillars } from '../data/company';

const domainIcons = { Mobile: Smartphone, 'Media / OTT': Tv, 'Enterprise platforms': Building2 };
const aiIcons = { 'Agentic AI': Bot, RAG: BookOpenCheck, 'LLM systems': Cpu };

const principles = [
  {
    icon: Target,
    title: 'Outcome first',
    text: 'Every engagement starts from a business outcome you can measure, not from a technology.',
  },
  {
    icon: Layers,
    title: 'Enhance, build and run',
    text: 'We add intelligence to the systems you already run, build new AI products from the ground up, and keep them accurate, secure and cost-efficient after launch.',
  },
  {
    icon: Cloud,
    title: 'Vendor-neutral',
    text: '100% vendor-neutral model and cloud choice, so the solution fits your needs rather than a single provider.',
  },
];

export default function About() {
  return (
    <PageTransition title="About Us">
      <PageHero
        crumb="About Us"
        eyebrow="Who we are"
        title="AI that delivers"
        highlight="measurable business results"
        intro="Ramesh AI Services helps organisations turn AI from experiments into production systems that deliver measurable business results."
      >
        <MagneticButton to="/contact">Discuss Your AI Project</MagneticButton>
      </PageHero>

      <Section surface="light" grid>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <SectionHeading eyebrow="Our story in brief" title="From experiments to" highlight="production systems" surface="light" />
          <div className="space-y-5 text-lg leading-relaxed text-slate-600">
            {overview.paragraphs.map((p) => (
              <Reveal as="p" key={p.slice(0, 24)}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section spotlight>
        <SectionHeading eyebrow="By the numbers" title="Experience you can" highlight="build on" align="center" />
        <div className="mt-14">
          <StatsGrid />
        </div>
      </Section>

      <Section surface="light">
        <SectionHeading
          eyebrow="Our experience"
          title="Product engineering meets"
          highlight="hands-on AI delivery"
          intro="Our team brings 15+ years of product engineering, combined with hands-on delivery of agentic AI, RAG and LLM systems."
          surface="light"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[
            { label: '15+ years of product engineering across', items: overview.engineeringDomains, icons: domainIcons },
            { label: 'Hands-on delivery of', items: overview.aiDelivery, icons: aiIcons },
          ].map((group) => (
            <Reveal key={group.label}>
              <SpotlightCard tone="light" className="h-full p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-electric">{group.label}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {group.items.map((item) => {
                    const Icon = group.icons[item];
                    return (
                      <li key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
                        <span className="card-icon mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-electric to-cyan text-white">
                          <Icon size={22} aria-hidden="true" />
                        </span>
                        <span className="mt-4 block font-display text-base font-semibold text-slate-900">{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section spotlight grid>
        <SectionHeading eyebrow="How we think" title="Principles behind" highlight="every engagement" />
        <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-3">
          {principles.map((p) => (
            <StaggerItem key={p.title}>
              <FeatureCard icon={p.icon} title={p.title} description={p.text} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <Section surface="light">
        <SectionHeading eyebrow="What we do" title="Four areas," highlight="one partner" surface="light" align="center" />
        <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-2">
          {pillars.map((p) => (
            <StaggerItem key={p.key}>
              <FeatureCard tone="light" icon={p.icon} number={p.number} title={p.title} description={p.description} to={p.to} tilt={3} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      <CTASection />
    </PageTransition>
  );
}
