import { useCallback, useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from '../common/Logo';
import MagneticButton from '../motion/MagneticButton';
import MenuToggle from './MenuToggle';
import MenuPanel from './MenuPanel';
import { primaryNav, menuNav } from '../../data/navigation';

const MENU_ID = 'site-menu';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const toggleRef = useRef(null);
  const panelRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on navigation
  useEffect(close, [location.pathname, close]);

  // Escape or a click/tap outside the panel closes the menu
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        close();
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (e) => {
      if (panelRef.current?.contains(e.target) || toggleRef.current?.contains(e.target)) return;
      close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, close]);

  // Flag the toggle when the current page is one of the links tucked inside the menu
  const inMenu = menuNav.some((l) => l.to === location.pathname);

  return (
    <header
      data-surface="dark"
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? 'border-b border-white/10 bg-midnight/80 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      {/* Desktop: logo left, primary nav centred, CTA + menu right (1fr / auto / 1fr grid) */}
      <div className="container-site flex h-[var(--header-height)] items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4">
        <div className="justify-self-start whitespace-nowrap">
          <Logo />
        </div>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `relative block whitespace-nowrap rounded-full px-4 py-2 text-[0.9rem] font-medium transition-colors duration-300 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className={isActive ? '' : 'link-underline'}>{link.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full border border-green-400/30 bg-white/[0.06]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3 justify-self-end">
          <div className="hidden sm:block">
            <MagneticButton to="/contact" className="whitespace-nowrap !px-5 !py-2.5">
              Contact Us
            </MagneticButton>
          </div>
          <MenuToggle ref={toggleRef} open={open} highlight={inMenu} controls={MENU_ID} onClick={() => setOpen((v) => !v)} />
        </div>
      </div>

      {/* Zero-height anchor so the panel aligns with the content edge, not the viewport edge */}
      <div className="container-site relative">
        <AnimatePresence>{open && <MenuPanel ref={panelRef} id={MENU_ID} onSelect={close} />}</AnimatePresence>
      </div>
    </header>
  );
}
