import SpotlightCard from '../motion/SpotlightCard';
import { hueClasses } from '../../data/industries';

/** Industry with its PDF use cases. Use cases are always visible, never hover-only. */
export default function IndustryCard({ industry, compact = false, index }) {
  const { icon: Icon, name, useCases, hue } = industry;
  const c = hueClasses[hue];
  return (
    <SpotlightCard as="article" tilt={compact ? 3 : 4} className={`group flex h-full flex-col ${compact ? 'p-5' : 'p-6 sm:p-7'}`}>
      <span aria-hidden="true" className={`absolute left-0 top-6 h-10 w-[3px] rounded-r-full ${c.bar}`} />
      <div className="flex items-center gap-4">
        <span className={`card-icon grid h-11 w-11 shrink-0 place-items-center rounded-xl ${c.icon}`}>
          <Icon size={20} aria-hidden="true" />
        </span>
        <h3 className={`font-semibold leading-snug text-white ${compact ? 'text-base' : 'text-lg'}`}>{name}</h3>
        {index !== undefined && (
          <span className="ml-auto font-display text-xs font-semibold text-slate-600">{String(index + 1).padStart(2, '0')}</span>
        )}
      </div>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${name} use cases`}>
        {useCases.map((u) => (
          <li key={u} className={`chip border ${c.chip}`}>
            {u}
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}
