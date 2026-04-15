import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        midnight: 'rgb(var(--midnight-rgb) / <alpha-value>)',
        charcoal: {
          DEFAULT: 'rgb(var(--charcoal-rgb) / <alpha-value>)',
          light: 'rgb(var(--charcoal-light-rgb) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--gold-rgb) / <alpha-value>)',
          light: 'rgb(var(--gold-light-rgb) / <alpha-value>)',
        },
        amber: {
          DEFAULT: 'rgb(var(--amber-rgb) / <alpha-value>)',
          dark: 'rgb(var(--amber-dark-rgb) / <alpha-value>)',
        },
        silver: {
          DEFAULT: 'rgb(var(--silver-rgb) / <alpha-value>)',
          muted: 'rgb(var(--silver-muted-rgb) / <alpha-value>)',
        },
      },
      fontFamily: {
        cinzel: ['var(--font-cinzel)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 24px 80px rgba(212, 175, 55, 0.18)',
      },
      keyframes: {
        'scroll-bounce': {
          '0%, 100%': {
            transform: 'translateY(0)',
            opacity: '0.65',
          },
          '50%': {
            transform: 'translateY(10px)',
            opacity: '1',
          },
        },
        'background-pulse': {
          '0%, 100%': {
            transform: 'scale(1)',
            opacity: '0.45',
          },
          '50%': {
            transform: 'scale(1.08)',
            opacity: '0.85',
          },
        },
        'glow-pulse': {
          '0%, 100%': {
            opacity: '0.35',
            filter: 'blur(28px)',
          },
          '50%': {
            opacity: '0.7',
            filter: 'blur(40px)',
          },
        },
      },
      animation: {
        'scroll-bounce': 'scroll-bounce 2.8s ease-in-out infinite',
        'background-pulse': 'background-pulse 10s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;

