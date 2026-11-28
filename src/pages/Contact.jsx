import { Mail, Phone, MapPin } from 'lucide-react';
import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import Section from '../components/common/Section';
import ContactForm from '../components/contact/ContactForm';
import SpotlightCard from '../components/motion/SpotlightCard';
import Reveal from '../components/motion/Reveal';
import { phases, singlePhase } from '../data/process';
import { siteConfig } from '../config/siteConfig';


export default function Contact() {
  const { email, phone, location } = siteConfig.contact;
  return (
    <PageTransition
      title="Contact Us"
      description="Tell Ramesh AI Services about your AI project, from making existing systems smarter to building new AI products or training custom models on your data."
    >
      <PageHero
        crumb="Contact Us"
        eyebrow="Let's talk"
        title="Let's talk about"
        highlight="your AI project"
        intro="Whether you want to make an existing system smarter, build a new AI product or train a model on your own data, share a few details and we will shape the right first step."
        network={false}
      />

      <Section className="!pt-4">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <SpotlightCard spotlight={false} className="p-6 sm:p-10">
              <h2 className="text-2xl font-semibold text-white">Tell us about your project</h2>
              <p className="mt-2 text-slate-400">All fields are required.</p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </SpotlightCard>
          </Reveal>

          <div className="space-y-6">
            <Reveal>
              <SpotlightCard tilt={3} className="p-7">
                <h2 className="text-lg font-semibold text-white">How engagements start</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Every engagement starts from a business outcome you can measure, not from a technology.
                </p>
                <ol className="mt-6 space-y-4">
                  {phases.map((p, i) => {
                    const Icon = p.icon;
                    return (
                      <li key={p.title} className="flex gap-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-green-400/20 bg-green-400/10 text-green-300">
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-semibold text-white">
                            {p.title} <span className="text-sm font-normal text-slate-500">· {p.duration}</span>
                          </p>
                          <p className="text-sm text-slate-400">{p.deliverable}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-6 border-t border-white/10 pt-5 text-sm text-slate-400">{singlePhase}</p>
              </SpotlightCard>
            </Reveal>

            {(email || phone || location) && (
              <Reveal>
                <SpotlightCard className="space-y-3 p-7 text-sm">
                  {email && (
                    <a href={`mailto:${email}`} className="flex items-center gap-3 text-slate-300 hover:text-white">
                      <Mail size={16} className="text-green-300" aria-hidden="true" /> {email}
                    </a>
                  )}
                  {phone && (
                    <a href={`tel:${phone}`} className="flex items-center gap-3 text-slate-300 hover:text-white">
                      <Phone size={16} className="text-green-300" aria-hidden="true" /> {phone}
                    </a>
                  )}
                  {location && (
                    <p className="flex items-center gap-3 text-slate-300">
                      <MapPin size={16} className="text-green-300" aria-hidden="true" /> {location}
                    </p>
                  )}
                </SpotlightCard>
              </Reveal>
            )}
          </div>
        </div>
      </Section>
    </PageTransition>
  );
}
