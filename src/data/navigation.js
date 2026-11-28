// Shown directly in the desktop header (and at the top of the menu panel on smaller screens)
export const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'AI Services', to: '/services' },
];

// Shown inside the hamburger menu panel on every screen size
export const menuNav = [
  { label: 'Solutions', to: '/solutions' },
  { label: 'Custom Models', to: '/custom-models' },
  { label: 'Operations', to: '/operations' },
  { label: 'Process', to: '/process' },
  { label: 'Why Us?', to: '/why-us' },
  // The header's Contact Us button is hidden below `sm`, so phones get it here instead
  { label: 'Contact Us', to: '/contact', phoneOnly: true },
];

export const footerGroups = [
  {
    title: 'What we do',
    links: [
      { label: 'AI Services', to: '/services' },
      { label: 'Solutions', to: '/solutions' },
      { label: 'Custom Models', to: '/custom-models' },
      { label: 'Operations', to: '/operations' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Process', to: '/process' },
      { label: 'Why Us?', to: '/why-us' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About', to: '/about' },
      { label: 'Contact Us', to: '/contact' },
    ],
  },
];
