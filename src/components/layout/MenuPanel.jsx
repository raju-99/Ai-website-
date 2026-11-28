import { forwardRef } from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { primaryNav, menuNav } from '../../data/navigation';
import { ease } from '../motion/variants';

const panel = {
  hidden: { opacity: 0, y: -10, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease, staggerChildren: 0.035, delayChildren: 0.06 },
  },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.2, ease } },
};
const item = {
  hidden: { opacity: 0, x: 10 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
};

function MenuItem({ link, onSelect }) {
  return (
    <motion.li variants={item} className={link.phoneOnly ? 'sm:hidden' : undefined}>
      <NavLink
        to={link.to}
        end={link.to === '/'}
        onClick={onSelect}
        className={({ isActive }) =>
          `group flex items-center gap-3 rounded-xl px-4 py-3 text-[0.95rem] font-medium transition-[background-color,color,box-shadow] duration-300 ${
            isActive
              ? 'bg-green-400/10 text-white shadow-[inset_0_0_0_1px_rgba(74,222,128,0.35)]'
              : 'text-slate-300 hover:bg-white/[0.06] hover:text-white hover:shadow-[inset_0_0_0_1px_rgba(74,222,128,0.25)]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span className="flex-1">{link.label}</span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className={`transition-[transform,opacity,color] duration-300 ease-premium ${
                isActive
                  ? 'text-green-300 opacity-100'
                  : 'text-green-300 opacity-0 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100'
              }`}
            />
          </>
        )}
      </NavLink>
    </motion.li>
  );
}

/**
 * Dropdown navigation panel opened by the header's hamburger button.
 * Below `lg` it also lists the primary links, since the inline nav is hidden there.
 */
const MenuPanel = forwardRef(function MenuPanel({ id, onSelect }, ref) {
  return (
    <motion.nav
      ref={ref}
      id={id}
      aria-label="Site menu"
      variants={panel}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{ transformOrigin: 'top right' }}
      className="absolute left-4 right-4 top-1 overflow-hidden rounded-2xl border border-white/10 bg-[#0a1712]/[0.98] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8),0_0_40px_-18px_rgba(34,197,94,0.6)] backdrop-blur-xl sm:left-auto sm:right-6 sm:w-80 lg:right-8"
    >
      <div aria-hidden="true" className="bg-brand-gradient h-px w-full opacity-70" />
      <div className="max-h-[calc(100dvh-var(--header-height)-1.5rem)] overflow-y-auto p-2">
        <ul className="space-y-0.5 border-b border-white/10 pb-2 lg:hidden">
          {primaryNav.map((link) => (
            <MenuItem key={link.to} link={link} onSelect={onSelect} />
          ))}
        </ul>
        <p className="px-3 pb-1 pt-3 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-slate-500 lg:pt-2">
          Explore
        </p>
        <ul className="space-y-0.5">
          {menuNav.map((link) => (
            <MenuItem key={link.to} link={link} onSelect={onSelect} />
          ))}
        </ul>
      </div>
    </motion.nav>
  );
});

export default MenuPanel;
