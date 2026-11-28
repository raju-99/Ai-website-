import { forwardRef } from 'react';

const bar = 'absolute left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-premium';

/**
 * Hamburger button whose three bars morph into an ×.
 * `highlight` shows a small dot when the current page lives inside the menu.
 */
const MenuToggle = forwardRef(function MenuToggle({ open, highlight, controls, onClick }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Close menu' : 'Open menu'}
      className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-[background-color,border-color,box-shadow,color] duration-300 ${
        open
          ? 'border-green-400/50 bg-green-400/10 text-green-200 shadow-[0_0_24px_-6px_rgba(34,197,94,0.8)]'
          : 'border-white/15 bg-white/[0.06] text-white hover:border-green-400/40 hover:bg-white/10 hover:shadow-[0_0_20px_-8px_rgba(34,197,94,0.8)]'
      }`}
    >
      <span aria-hidden="true" className="relative block h-4 w-5">
        <span className={`${bar} ${open ? 'top-[7px] rotate-45' : 'top-0'}`} />
        <span className={`${bar} top-[7px] ${open ? 'scale-x-0 opacity-0' : ''}`} />
        <span className={`${bar} ${open ? 'top-[7px] -rotate-45' : 'top-[14px]'}`} />
      </span>
      {highlight && !open && (
        <span aria-hidden="true" className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.9)]" />
      )}
    </button>
  );
});

export default MenuToggle;
