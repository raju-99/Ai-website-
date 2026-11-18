import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { pageTransition } from './variants';

/** Wraps each routed page; AnimatePresence in AppRoutes drives enter/exit. */
export default function PageTransition({ title, children }) {
  useEffect(() => {
    document.title = title ? `${title} | Ramesh AI Services` : 'Ramesh AI Services — From AI ideas to AI in production';
  }, [title]);

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>
      {children}
    </motion.div>
  );
}
