/**
 * Colours and fonts are NOT hard-coded here.
 * They read CSS variables that App.jsx sets from src/config/wedding.config.js,
 * so buyers only ever edit the config file.
 */
const withAlpha = (v) => `rgb(var(${v}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        wine: {
          DEFAULT: withAlpha('--c-wine'),
          deep: withAlpha('--c-wine-deep'),
          light: withAlpha('--c-wine-light'),
        },
        gold: {
          DEFAULT: withAlpha('--c-gold'),
          light: withAlpha('--c-gold-light'),
        },
        ivory: {
          DEFAULT: withAlpha('--c-ivory'),
          deep: withAlpha('--c-ivory-deep'),
        },
        ink: withAlpha('--c-ink'),
        wax: withAlpha('--c-wax'),
      },
      fontFamily: {
        script: ['var(--f-script)', 'cursive'],
        serif: ['var(--f-serif)', 'Georgia', 'serif'],
      },
      letterSpacing: {
        invite: '0.32em',
      },
    },
  },
  plugins: [],
}
