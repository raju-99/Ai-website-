import { Link } from 'react-router-dom';
import Logo from '../common/Logo';
import MagneticButton from '../motion/MagneticButton';
import { footerGroups } from '../../data/navigation';
import { pillars } from '../../data/company';
import { siteConfig } from '../../config/siteConfig';

export default function Footer() {
  const { email, phone, location } = siteConfig.contact;
  return (
    <footer data-surface="dark" className="relative overflow-hidden border-t border-white/10 bg-[#050d09]">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 opacity-50" />
      <div aria-hidden="true" className="orb bg-green-700" style={{ width: 380, height: 380, bottom: '-40%', left: '-10%', opacity: 0.18 }} />
      <div aria-hidden="true" className="orb bg-green-500" style={{ width: 320, height: 320, top: '-30%', right: '-8%', opacity: 0.15 }} />

      <div className="container-site relative z-[1] py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-sm font-display text-2xl font-semibold leading-snug text-white">
              From AI ideas to <span className="text-accent">AI in production.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">{siteConfig.summary}</p>
            <div className="mt-8">
              <MagneticButton to="/contact">Discuss Your AI Project</MagneticButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-white">{group.title}</h2>
                <ul className="mt-5 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="-my-2 inline-block py-2 text-sm text-slate-400 transition-colors hover:text-green-300">
                        <span className="link-underline">{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <ul className="mt-14 flex flex-wrap gap-2" aria-label="Service categories">
          {pillars.map((p) => (
            <li key={p.key}>
              <Link
                to={p.to}
                className="chip border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-green-400/40 hover:text-white"
              >
                {p.short}
              </Link>
            </li>
          ))}
        </ul>

        {(email || phone || location) && (
          <address className="mt-8 flex flex-wrap gap-6 text-sm not-italic text-slate-400">
            {email && <a href={`mailto:${email}`} className="link-underline hover:text-white">{email}</a>}
            {phone && <a href={`tel:${phone}`} className="link-underline hover:text-white">{phone}</a>}
            {location && <span>{location}</span>}
          </address>
        )}

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. {siteConfig.descriptor}.
          </p>
          <p>Vendor-neutral · Production-grade · Measured outcomes</p>
        </div>
      </div>
    </footer>
  );
}
