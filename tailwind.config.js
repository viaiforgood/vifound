/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          950: '#030712',
          900: '#070e22',
          850: '#0c1634',
          800: '#11214a',
          700: '#1e336b',
          accent: '#f59e0b',
          gold: '#fbbf24',
          cyan: '#38bdf8',
          emerald: '#34d399',
          purple: '#a855f7',
        },
        gold: {
          300: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
};
