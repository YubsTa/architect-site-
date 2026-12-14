import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#F7F6F2',
          hover: '#EFECE5',
        },
        surface: '#FFFFFF',
        ink: {
          primary: '#222320',
          secondary: '#77766F',
        },
        accent: {
          DEFAULT: '#B7AA96',
          dark: '#9D8F7A',
        },
        border: {
          subtle: '#E6E3DC',
          strong: '#D8D5CE',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'Times New Roman', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(2.35rem, 4.6vw, 4.25rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(1.85rem, 3.4vw, 3rem)', { lineHeight: '1.14', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(1.45rem, 2.3vw, 2.15rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.2rem, 1.6vw, 1.5rem)', { lineHeight: '1.28', letterSpacing: '-0.005em' }],
        'body-lg': ['1.0625rem', { lineHeight: '1.72' }],
        'body-md': ['0.96875rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        caption: ['0.75rem', { lineHeight: '1.45', letterSpacing: '0.06em' }],
      },
      maxWidth: {
        editorial: '84rem',
        prose: '42rem',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      borderRadius: {
        none: '0px',
        subtle: '2px',
        sm: '4px',
        full: '9999px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(34, 35, 32, 0.04)',
        header: '0 2px 10px rgba(34, 35, 32, 0.04)',
        elevated: '0 6px 24px rgba(34, 35, 32, 0.12)',
      },
      transitionTimingFunction: {
        architectural: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
