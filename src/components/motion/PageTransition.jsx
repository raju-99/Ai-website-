import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { pageTransition } from './variants';

// The site-wide description from index.html, used when a page doesn't set its own
const metaDescription = typeof document !== 'undefined' ? document.querySelector('meta[name="description"]') : null;
const defaultDescription = metaDescription?.getAttribute('content') ?? '';

/** Wraps each routed page; AnimatePresence in AppRoutes drives enter/exit. Also sets the tab title and meta description. */
export default function PageTransition({ title, description, children }) {
  useEffect(() => {
    document.title = title ? `${title} | Ramesh AI Services` : 'Ramesh AI Services — From AI ideas to AI in production';
    metaDescription?.setAttribute('content', description || defaultDescription);
  }, [title, description]);

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {children}
    </motion.div>
  );
}
