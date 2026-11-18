import SpotlightCard from './SpotlightCard';

/** SpotlightCard with the default 3D tilt enabled. */
export default function TiltCard({ tilt = 5, ...props }) {
  return <SpotlightCard tilt={tilt} {...props} />;
}
