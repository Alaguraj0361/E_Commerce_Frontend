import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      spacing: {
        '0.2': '0.05rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '18': '4.5rem',
        '22': '5.5rem',
      },
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        nalmara: {
          brand: '#720156',
          primary: '#720156',
          'purple-light': '#8F0E6F',
          'purple-dark': '#580142',
          'magenta-light': '#8F0E6F',
          'magenta-dark': '#580142',
          dark: '#4D013A',
          plum: '#720156',
          wine: '#720156',
          velvet: '#580142',
          gold: '#D6B676',
          'gold-antique': '#BFA060',
          'gold-light': '#EFE1BD',
          'gold-soft': '#F8F1DF',
          cream: '#FCFBFD',
          linen: '#FAF5F8',
        },
        brand: {
          50: '#fdf7fb',
          100: '#faedf6',
          200: '#f3d7ea',
          300: '#e5b2d4',
          400: '#cc79b2',
          500: '#ab458c',
          600: '#8f176d',
          700: '#720156',
          800: '#580142',
          900: '#450134',
          950: '#2e0023',
        },
        accent: {
          gold: '#D6B676',
          emerald: '#10b981',
          rose: '#e11d48',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['var(--font-display)', 'Georgia', 'serif'],
        serif: ['var(--font-display)', 'Georgia', 'serif'],
        cinzel: ['var(--font-display)', 'Georgia', 'serif'],
        montserrat: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        script: ['var(--font-display)', 'Georgia', 'serif'],
        'great-vibes': ['var(--font-display)', 'Georgia', 'serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(114, 1, 86, 0.04), 0 1px 2px -1px rgba(114, 1, 86, 0.04)',
        card: '0 4px 24px -4px rgba(114, 1, 86, 0.07), 0 2px 6px -2px rgba(114, 1, 86, 0.03)',
        float: '0 20px 40px -12px rgba(114, 1, 86, 0.14)',
        royal: '0 10px 30px -8px rgba(114, 1, 86, 0.16)',
        'royal-hover': '0 18px 40px -10px rgba(114, 1, 86, 0.24)',
        'gold-glow': '0 0 24px rgba(214, 182, 118, 0.28)',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'slide-up': 'slideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
        shimmer: 'shimmer 1.5s infinite',
        float: 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
