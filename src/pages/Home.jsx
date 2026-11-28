import PageTransition from '../components/motion/PageTransition';
import Hero from '../components/home/Hero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import StatsGrid from '../components/common/StatsGrid';
import ArrowLink from '../components/common/ArrowLink';
import CTASection from '../components/common/CTASection';
import FeatureCard from '../components/ui/FeatureCard';
import ProcessTimeline from '../components/ui/ProcessTimeline';
import LifecycleFlow from '../components/ui/LifecycleFlow';
import Reveal from '../components/motion/Reveal';
import StaggerContainer, { StaggerItem } from '../components/motion/StaggerContainer';
import { slideIn } from '../components/motion/variants';
import { pillars, whatWeBuild } from '../data/company';
import { services } from '../data/services';
import { solutions } from '../data/solutions';
import { modelServices } from '../data/models';
import { operations } from '../data/operations';
import { goNoGo } from '../data/process';
import { reasons } from '../data/whyUs';

function SectionFooter({ to, label, tone = 'dark' }) {
  return (
    <Reveal className="mt-12 flex justify-center">
      <ArrowLink to={to} tone={tone}>
        {label}
      </ArrowLink>
    </Reveal>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <Hero />

      {/* Stats */}
      <section data-surface="dark" className="relative bg-midnight pb-20">
        <div className="container-site">
          <StatsGrid />
        </div>
      </section>

      {/* What we build */}
      <Section id="overview" surface="light" grid>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we build"
            title="AI products, platforms and"
            highlight="automation systems"
            intro="As an AI engineering and consulting company, we design, develop and run production AI, from enterprise applications and agentic workflows to voice agents and custom models."
            surface="light"
          />
          <Reveal className="shrink-0">
            <ArrowLink to="/about" tone="light">
              More about us
            </ArrowLink>
          </Reveal>
        </div>
        <StaggerContainer gap={0.07} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whatWeBuild.map((item) => (
            <StaggerItem key={item.title}>
              <FeatureCard tone="light" icon={item.icon} title={item.title} description={item.description} to={item.to} tilt={3} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Four service categories */}
      <Section spotlight grid>
        <SectionHeading
          eyebrow="What we do"
          title="Four ways we take AI"
          highlight="from idea to production"
          intro="Enhance what you already run, build what you need next, train models on your own data, and keep everything reliable after launch."
        />
        <StaggerContainer className="mt-14 grid gap-5 md:grid-cols-2">
          {pillars.map((p) => (
            <StaggerItem key={p.key}>
              <FeatureCard icon={p.icon} title={p.title} description={p.description} tags={p.tags} to={p.to} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Featured services */}
      <Section surface="light">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="01 · Enhance"
            title="Make your existing systems"
            highlight="smarter"
            intro="We add AI to the applications, data and workflows you already own, without a disruptive rebuild."
            surface="light"
          />
          <Reveal className="shrink-0">
            <ArrowLink to="/services" tone="light">
              All AI services
            </ArrowLink>
          </Reveal>
        </div>
        <StaggerContainer gap={0.06} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <StaggerItem key={s.slug}>
              <FeatureCard tone="light" icon={s.icon} title={s.title} description={s.description} to="/services" tilt={3} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* AI solutions */}
      <Section spotlight>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 · Build"
            title="Build your solutions"
            highlight="in AI"
            intro="When the opportunity needs something new, we design, develop and deliver it end to end, from proof of concept to production."
          />
          <Reveal className="shrink-0">
            <ArrowLink to="/solutions">Explore all seven</ArrowLink>
          </Reveal>
        </div>
        <StaggerContainer gap={0.07} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <StaggerItem key={s.slug} className={s.featured ? 'sm:col-span-2 lg:col-span-3' : ''}>
              <FeatureCard icon={s.icon} title={s.title} description={s.description} tags={s.featured ? s.examples : undefined} to="/solutions" />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Custom models */}
      <Section surface="light" grid>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <SectionHeading
            eyebrow="03 · Models"
            title="Custom AI"
            highlight="model building"
            intro="When off-the-shelf models are not accurate, private or affordable enough, we build and train models tailored to your data and domain."
            surface="light"
          >
            <div className="mt-8">
              <ArrowLink to="/custom-models" tone="light">
                Explore custom models
              </ArrowLink>
            </div>
          </SectionHeading>
          <StaggerContainer as="ul" gap={0.05} className="grid gap-3 sm:grid-cols-2">
            {modelServices.map((m) => (
              <StaggerItem as="li" key={m.title} variants={slideIn('right')}>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 transition-[border-color,box-shadow] duration-300 hover:border-green-700/40 hover:shadow-[0_10px_30px_-18px_rgba(22,163,74,0.6)]">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-green-700/10 text-green-700">
                    <m.icon size={18} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-semibold text-slate-800">{m.title}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
        <div className="mt-16">
          <h3 className="mb-6 font-display text-lg font-semibold text-slate-900">Full model lifecycle</h3>
          <LifecycleFlow />
        </div>
      </Section>

      {/* AI operations — follows another light section, so it skips its own top padding */}
      <Section surface="light" className="!pt-0">
        <SectionHeading
          eyebrow="04 · Operate"
          title="Keep AI reliable,"
          highlight="safe and affordable"
          intro="Launching AI is the start. These services keep it performing in production."
          surface="light"
          align="center"
        />
        <StaggerContainer gap={0.07} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {operations.map((o) => (
            <StaggerItem key={o.title}>
              <FeatureCard tone="light" icon={o.icon} title={o.title} description={o.description} to="/operations" tilt={3} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Section>

      {/* Process */}
      <Section spotlight grid>
        <SectionHeading
          eyebrow="How we engage"
          title="Start small, scale when"
          highlight="results are proven"
          align="center"
        />
        <div className="mt-14">
          <ProcessTimeline />
        </div>
        <Reveal className="mx-auto mt-10 max-w-3xl rounded-2xl border border-green-400/20 bg-green-500/[0.07] px-6 py-5 text-center text-slate-300">
          {goNoGo}
        </Reveal>
        <SectionFooter to="/process" label="See our process" />
      </Section>

      {/* Why us */}
      <Section surface="light" grid>
        <SectionHeading
          eyebrow="Why us"
          title="Why work"
          highlight="with us"
          intro="A partner focused on outcomes, speed and long-term ownership by your team."
          surface="light"
          align="center"
        />
        <StaggerContainer gap={0.07} className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <StaggerItem key={r.title}>
              <FeatureCard tone="light" icon={r.icon} number={String(i + 1).padStart(2, '0')} title={r.title} description={r.description} tilt={3} />
            </StaggerItem>
          ))}
        </StaggerContainer>
        <SectionFooter to="/why-us" label="Why choose us" tone="light" />
      </Section>

      <CTASection secondary={{ label: 'Explore Our Services', to: '/services' }} />
    </PageTransition>
  );
}
