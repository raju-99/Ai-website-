import { motion } from 'framer-motion';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import SectionHeading from '../components/common/SectionHeading';
import CTASection from '../components/common/CTASection';
import SpotlightCard from '../components/motion/SpotlightCard';
import MagneticButton from '../components/motion/MagneticButton';
import Reveal from '../components/motion/Reveal';
import { solutions, productJourney } from '../data/solutions';
import { ease, viewport } from '../components/motion/variants';

/** Alternating storytelling rows: number + copy on one side, visual panel on the other. */
function SolutionRow({ solution, index }) {
  const { icon: Icon, title, description, examples } = solution;
  const flip = index % 2 === 1;
  return (
    <article id={solution.slug} className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <motion.div
        initial={{ opacity: 0, x: flip ? 40 : -40 }}
        whileInView={{ opacity: 1, x: 0, transition: { duration: 0.8, ease } }}
        viewport={viewport}
        className={flip ? 'lg:order-2' : ''}
      >
        <span className="font-display text-sm font-semibold text-cyan-300">{String(index + 1).padStart(2, '0')} / 07</span>
        <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">{title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-slate-400">{description}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.9, ease } }}
        viewport={viewport}
        className={flip ? 'lg:order-1' : ''}
      >
        <SpotlightCard tilt={5} className="relative overflow-hidden p-8 sm:p-10">
          <div aria-hidden="true" className="orb bg-electric" style={{ width: 220, height: 220, top: '-30%', right: '-10%', opacity: 0.3 }} />
          <div className="flex items-center gap-4">
            <span className="card-icon grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-electric via-cyan to-violet text-white shadow-[0_12px_40px_-12px_rgba(6,182,212,0.8)]">
              <Icon size={28} aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Applied to</span>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {examples.map((ex, i) => (
              <motion.li
                key={ex}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 0.2 + i * 0.08 } }}
                viewport={viewport}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.9)]" aria-hidden="true" />
                {ex}
              </motion.li>
            ))}
          </ul>
        </SpotlightCard>
      </motion.div>
    </article>
  );
}

export default function Solutions() {
  const core = solutions.filter((s) => !s.featured);
  const native = solutions.find((s) => s.featured);

  return (
    <PageTransition title="AI Solutions">
      <PageHero
        crumb="AI Solutions"
        eyebrow="02 · Build"
        title="Build new"
        highlight="AI solutions"
        intro="When the opportunity needs something new, we design and build it end to end, from proof of concept to production."
      >
        <ul className="flex flex-wrap gap-2" aria-label="Solutions on this page">
          {solutions.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                className="chip border border-white/10 bg-white/5 text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      <Section spotlight grid>
        <SectionHeading
          eyebrow="Seven solutions"
          title="From proof of concept"
          highlight="to production"
          intro="Each solution is designed and built end to end around the process, customer or product it serves."
        />
        <div className="mt-16 space-y-20 sm:space-y-28">
          {core.map((s, i) => (
            <SolutionRow key={s.slug} solution={s} index={i} />
          ))}
        </div>
      </Section>

      {/* AI-native products — the flagship build offering */}
      <Section surface="light" grid id={native.slug} className="scroll-mt-20">
        <SectionHeading
          eyebrow="07 · AI-Native Products"
          title="New AI-first products"
          highlight="for your customers"
          intro={native.description}
          surface="light"
          align="center"
        />
        <Reveal className="mx-auto mt-14 max-w-5xl">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productJourney.map((step, i) => (
              <li key={step}>
                <SpotlightCard tone="light" tilt={4} className="h-full p-6 text-center">
                  <span className="font-display text-3xl font-bold text-gradient-deep">0{i + 1}</span>
                  <span className="mt-2 block font-display text-lg font-semibold text-slate-900">{step}</span>
                </SpotlightCard>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-center text-sm text-slate-500">Designed with you at every step, through to launch and scale.</p>
        </Reveal>
        <Reveal className="mt-10 flex justify-center">
          <MagneticButton to="/contact">Discuss Your AI Product</MagneticButton>
        </Reveal>
      </Section>

      <CTASection />
    </PageTransition>
  );
}
