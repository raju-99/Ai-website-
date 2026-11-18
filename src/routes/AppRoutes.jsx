import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Home from '../pages/Home';

// Home ships in the main bundle; other pages are split per route.
const About = lazy(() => import('../pages/About'));
const Services = lazy(() => import('../pages/Services'));
const Solutions = lazy(() => import('../pages/Solutions'));
const CustomModels = lazy(() => import('../pages/CustomModels'));
const Industries = lazy(() => import('../pages/Industries'));
const Operations = lazy(() => import('../pages/Operations'));
const Process = lazy(() => import('../pages/Process'));
const WhyChooseUs = lazy(() => import('../pages/WhyChooseUs'));
const Contact = lazy(() => import('../pages/Contact'));
const NotFound = lazy(() => import('../pages/NotFound'));

function PageFallback() {
  return <div className="min-h-screen bg-midnight" aria-busy="true" />;
}

export default function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={() => {
        // Jump to top between pages, unless navigating to an in-page anchor
        if (!window.location.hash) window.scrollTo({ top: 0, behavior: 'instant' });
      }}
    >
      <Suspense fallback={<PageFallback />} key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/custom-models" element={<CustomModels />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/operations" element={<Operations />} />
          <Route path="/process" element={<Process />} />
          <Route path="/why-us" element={<WhyChooseUs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}
