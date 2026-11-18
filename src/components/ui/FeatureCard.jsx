import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SpotlightCard from '../motion/SpotlightCard';

/**
 * Generic interactive card for services, solutions, operations and reasons.
 * Pass `to` to make the whole card a link (no nested interactive content).
 */
export default function FeatureCard({
  icon: Icon,
  number,
  title,
  description,
  value,
  tags,
  tone = 'dark',
  tilt = 4,
  to,
  headingLevel: H = 'h3',
  className = '',
  children,
}) {
  const light = tone === 'light';
  return (
    <SpotlightCard
      as={to ? Link : 'article'}
      to={to}
      tone={tone}
      tilt={tilt}
      className={`group flex h-full flex-col p-6 sm:p-7 ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        {Icon && (
          <span
            className={`card-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${
              light
                ? 'bg-gradient-to-br from-electric to-cyan text-white'
                : 'border border-cyan-400/20 bg-gradient-to-br from-electric/25 to-violet/20 text-cyan-300'
            }`}
          >
            <Icon size={22} aria-hidden="true" />
          </span>
        )}
        {number && (
          <span className={`font-display text-sm font-semibold ${light ? 'text-slate-300' : 'text-slate-600'}`}>{number}</span>
        )}
        {to && !number && (
          <ArrowUpRight
            size={20}
            aria-hidden="true"
            className={`transition-transform duration-500 ease-premium group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
              light ? 'text-slate-400 group-hover:text-electric' : 'text-slate-500 group-hover:text-cyan-300'
            }`}
          />
        )}
      </div>

      <H className={`mt-6 text-lg font-semibold leading-snug sm:text-xl ${light ? 'text-slate-900' : 'text-white'}`}>
        {title}
      </H>
      <p className={`mt-3 text-[0.95rem] leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>{description}</p>

      {value && (
        <p
          className={`mt-4 border-l-2 pl-3 text-sm font-medium leading-relaxed ${
            light ? 'border-electric/40 text-slate-800' : 'border-cyan-400/50 text-slate-200'
          }`}
        >
          {value}
        </p>
      )}

      {tags?.length > 0 && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-6" aria-label={`${title} highlights`}>
          {tags.map((t) => (
            <li
              key={t}
              className={`chip border ${
                light ? 'border-slate-200 bg-slate-50 text-slate-600' : 'border-white/10 bg-white/[0.04] text-slate-300'
              }`}
            >
              {t}
            </li>
          ))}
        </ul>
      )}
      {children}
    </SpotlightCard>
  );
}
