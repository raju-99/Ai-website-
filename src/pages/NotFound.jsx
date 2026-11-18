import PageTransition from '../components/motion/PageTransition';
import PageHero from '../components/common/PageHero';
import MagneticButton from '../components/motion/MagneticButton';

export default function NotFound() {
  return (
    <PageTransition title="Page not found">
      <PageHero
        eyebrow="404"
        title="This page is not"
        highlight="in production."
        intro="The page you were looking for doesn't exist or has moved."
      >
        <div className="flex flex-wrap gap-4">
          <MagneticButton to="/">Back to Home</MagneticButton>
          <MagneticButton to="/services" variant="ghost-dark">
            Explore Our Services
          </MagneticButton>
        </div>
      </PageHero>
    </PageTransition>
  );
}
