import { Link } from 'react-router-dom';
import { siteConfig } from '../../config/siteConfig';

export default function Logo({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label={`${siteConfig.name} — home`}>
      <span className="bg-brand-gradient relative grid h-10 w-10 place-items-center rounded-xl font-display text-lg font-bold text-white shadow-[0_8px_24px_-8px_rgba(6,182,212,0.8)] transition-transform duration-500 ease-premium group-hover:rotate-[-8deg] group-hover:scale-105">
        R
      </span>
      <span className="leading-tight">
        <span className="block font-display text-[0.95rem] font-semibold text-white">{siteConfig.name}</span>
        <span className="block text-[0.6rem] uppercase tracking-[0.2em] text-slate-400">{siteConfig.descriptor}</span>
      </span>
    </Link>
  );
}
