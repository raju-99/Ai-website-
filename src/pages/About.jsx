import { Target, FlaskConical, ShieldCheck, Scale, Smartphone, Tv, Building2, Bot, BookOpenCheck, Cpu } from 'lucide-react';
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

// "What we think" — our approach to AI engineering, drawn from the PDF's way of working
const principles = [
  {
    icon: Target,
    title: 'Business requirements come first',
    text: 'Every engagement starts from a business outcome you can measure, not from a technology. We agree success metrics such as hours saved, accuracy or cost per transaction before we build.',
  },
  {
    icon: FlaskConical,
    title: 'Prove ideas before scaling them',
    text: 'New ideas are tested as working pilots on your real data. Each phase ends with a go / no-go decision, so investment follows proven results.',
  },
  {
    icon: ShieldCheck,
    title: 'Engineer for production',
    text: 'Security, testing, monitoring and cost controls are part of the design from day one, so systems stay accurate, secure and cost-efficient as they grow.',
  },
  {
    icon: Scale,
    title: 'Match the tool to the problem',
    text: 'We choose models and clouds on merit, and fine-tune or train custom models only when off-the-shelf options are not accurate, private or affordable enough.',
  },
];

export default function About() {
  return (
    <PageTransition
      title="About"
      description="Ramesh AI Services is an AI engineering and consulting company building enterprise AI applications, agentic and voice AI, automation and custom models."
    >
      <PageHero
        crumb="About"
        eyebrow="What we build"
        title="Production AI that delivers"
        highlight="measurable business results"
        intro="Ramesh AI Services is an AI engineering and consulting company. We build enterprise AI applications, agentic and voice AI, intelligent automation and custom models, and take them from experiment to production."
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
          intro="Deep experience building products for mobile, media and the enterprise, combined with hands-on delivery of modern AI systems."
          surface="light"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {[
            { label: 'Product engineering across', items: overview.engineeringDomains, icons: domainIcons },
            { label: 'Hands-on delivery of', items: overview.aiDelivery, icons: aiIcons },
          ].map((group) => (
            <Reveal key={group.label}>
              <SpotlightCard tone="light" className="h-full p-7">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">{group.label}</p>
                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  {group.items.map((item) => {
                    const Icon = group.icons[item];
                    return (
                      <li key={item} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center">
                        <span className="card-icon mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-green-700 to-green-500 text-white">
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
        <SectionHeading
          eyebrow="What we think"
          title="Our approach to"
          highlight="AI engineering"
          intro="Good AI engineering solves a real business problem, proves its value early and is built to run reliably at scale. These principles guide every system we design."
        />
        <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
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
