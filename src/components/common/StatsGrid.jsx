import { stats } from '../../data/company';
import StaggerContainer, { StaggerItem } from '../motion/StaggerContainer';
import SpotlightCard from '../motion/SpotlightCard';
import StatCounter from './StatCounter';

const accents = [
  'from-electric/30 to-transparent',
  'from-violet/30 to-transparent',
  'from-fuchsia-500/25 to-transparent',
  'from-cyan/30 to-transparent',
];

/** The four PDF statistics as animated counters. */
export default function StatsGrid({ tone = 'dark' }) {
  const light = tone === 'light';
  return (
    <StaggerContainer as="ul" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((s, i) => (
        <StaggerItem as="li" key={s.label}>
          <SpotlightCard tone={tone} className="h-full overflow-hidden p-5 sm:p-6">
            <div
              aria-hidden="true"
              className={`absolute inset-0 rounded-[inherit] bg-gradient-to-br ${accents[i]} opacity-60`}
            />
            <p className={`font-display text-4xl font-bold sm:text-5xl ${light ? 'text-slate-900' : 'text-white'}`}>
              <StatCounter value={s.value} suffix={s.suffix} />
            </p>
            <p className={`mt-2 text-sm leading-snug ${light ? 'text-slate-600' : 'text-slate-400'}`}>{s.label}</p>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
