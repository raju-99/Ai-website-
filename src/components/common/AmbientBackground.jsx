/** Slow-floating blurred light orbs + optional animated grid. Decorative only. */
export default function AmbientBackground({ grid = true, variant = 'default' }) {
  const strong = variant === 'hero';
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {grid && <div className="bg-grid bg-grid-animated absolute inset-0" />}
      <div
        className="orb animate-float bg-green-700"
        style={{ width: strong ? 520 : 380, height: strong ? 520 : 380, top: '-12%', left: '-8%' }}
      />
      <div
        className="orb animate-float bg-green-500"
        style={{ width: strong ? 460 : 320, height: strong ? 460 : 320, top: '10%', right: '-10%', animationDelay: '-4s' }}
      />
      <div
        className="orb animate-float bg-green-500"
        style={{ width: 300, height: 300, bottom: '-18%', left: '35%', opacity: 0.25, animationDelay: '-8s' }}
      />
    </div>
  );
}
