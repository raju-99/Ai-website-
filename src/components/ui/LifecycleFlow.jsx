import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { lifecycle } from '../../data/models';
import { staggerParent, viewport, ease } from '../motion/variants';

const stepColors = [
  'from-indigo-600 to-indigo-500',
  'from-violet-700 to-violet-600',
  'from-purple-600 to-fuchsia-600',
  'from-fuchsia-600 to-pink-600',
  'from-pink-600 to-rose-600',
  'from-rose-600 to-red-500',
];

const step = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease } },
};

/** "Full model lifecycle" as a sequenced chevron flow with a travelling pulse. */
export default function LifecycleFlow({ tone = 'light' }) {
  const light = tone === 'light';
  return (
    <div>
      <motion.ol
        className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-0"
        variants={staggerParent(0.14)}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
      >
        {lifecycle.map((s, i) => (
          <motion.li key={s.title} variants={step} className="group relative">
            <div
              className={`relative flex h-full min-h-[96px] items-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-r px-5 py-5 text-white shadow-lg transition-transform duration-500 ease-premium hover:-translate-y-1 lg:rounded-none lg:px-7 ${
                i === 0 ? 'chevron-first' : 'chevron'
              } ${stepColors[i]}`}
            >
              {/* Travelling sheen to suggest data flowing through the pipeline */}
              <span
                aria-hidden="true"
                className="sheen pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                style={{ animationDelay: `${i * 0.6}s` }}
              />
              <span className="relative font-display text-xs font-semibold text-white/60 lg:hidden">0{i + 1}</span>
              <span className="relative text-sm font-semibold leading-snug lg:mx-auto lg:text-center">{s.title}</span>
            </div>
          </motion.li>
        ))}
      </motion.ol>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1, transition: { delay: 1, duration: 0.6 } }}
        viewport={viewport}
        className={`mt-5 flex items-center gap-2 text-sm ${light ? 'text-slate-500' : 'text-slate-400'}`}
      >
        <RefreshCw size={15} className={light ? 'text-electric' : 'text-cyan-300'} aria-hidden="true" />
        Drift monitoring feeds retraining, so the lifecycle loops back as your data changes.
      </motion.p>
    </div>
  );
}
