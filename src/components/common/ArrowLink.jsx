import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/** Inline text link with animated underline and arrow nudge. */
export default function ArrowLink({ to, tone = 'dark', children, className = '' }) {
  const color = tone === 'light' ? 'text-electric hover:text-blue-700' : 'text-cyan-300 hover:text-white';
  return (
    <Link to={to} className={`arrow-nudge inline-flex items-center gap-1.5 text-sm font-semibold transition-colors ${color} ${className}`}>
      <span className="link-underline">{children}</span>
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
