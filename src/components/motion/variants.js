// Shared motion language. Mirrors --ease-premium / --duration-* in design-tokens.css.
export const ease = [0.22, 1, 0.36, 1];

export const duration = {
  fast: 0.2,
  base: 0.5,
  slow: 0.8,
};

export const stagger = {
  tight: 0.06,
  base: 0.09,
  loose: 0.14,
};

export const viewport = { once: true, amount: 0.2, margin: '0px 0px -60px 0px' };

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: duration.slow, ease } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: duration.slow, ease } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: duration.slow, ease } },
};

export const slideIn = (from = 'left') => ({
  hidden: { opacity: 0, x: from === 'left' ? -32 : 32 },
  visible: { opacity: 1, x: 0, transition: { duration: duration.slow, ease } },
});

export const staggerParent = (gap = stagger.base, delay = 0) => ({
  hidden: {},
  visible: { transition: { staggerChildren: gap, delayChildren: delay } },
});

export const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: duration.base, ease } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.25, ease } },
};
