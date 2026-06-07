/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.tsx', './src/**/*.{ts,tsx}'],
  safelist: [
    'bg-background-tertiary',
    'bg-accent-brand-background-primary',
    'bg-accent-red-background-primary',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        white: '#FFFFFF',
        black: '#000000',
        gray: {
          100: '#E1E1E6',
          300: '#C4C4CC',
          400: '#8D8D99',
          500: '#7C7C8A',
          600: '#4A4A52',
          700: '#7C7C8A',
          800: '#29292E',
          900: '#121214',
        },
        'background-primary': '#15141B',
        'background-secondary': '#202024',
        'background-tertiary': '#29292E',
        'accent-brand': '#00875F',
        'accent-brand-light': '#00B37E',
        'accent-brand-background-primary': '#173F35',
        'accent-red': '#F75A68',
        'accent-red-background-primary': '#3B181C',
      },
      borderRadius: {
        6: '6px',
      },
    },
  },
  plugins: [],
}
