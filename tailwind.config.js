/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        midnight: '#080D1A',
        ink: '#111827',
        electric: '#2563EB',
        cyan: { DEFAULT: '#06B6D4', 300: '#67E8F9', 400: '#22D3EE' },
        violet: { DEFAULT: '#8B5CF6', 300: '#C4B5FD', 400: '#A78BFA' },
        mist: '#F8FAFC',
        muted: '#94A3B8',
      },
      fontFamily: {
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        site: '1240px',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        'gradient-pan': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -18px, 0)' },
        },
      },
      animation: {
        'gradient-pan': 'gradient-pan 14s ease-in-out infinite',
        float: 'float 12s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
