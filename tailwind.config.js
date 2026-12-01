/** @type {import('tailwindcss').Config} */

// Colour scales read RGB channels from CSS variables so the palette can be
// switched at runtime (<html data-palette="…">, values in src/styles.css).
const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const scale = (name) =>
  Object.fromEntries(shades.map(s => [s, `rgb(var(--${name}-${s}) / <alpha-value>)`]));

module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        white:   'rgb(var(--white) / <alpha-value>)',
        brand:   scale('brand'),
        indigo:  scale('brand'),
        violet:  scale('violet'),
        gray:    scale('gray'),
        slate:   scale('slate'),
        emerald: scale('emerald'),
        rose:    scale('rose'),
        amber:   scale('amber'),
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
      },
      borderRadius: {
        lg:    'var(--radius-lg)',
        xl:    'var(--radius-xl)',
        '2xl': 'var(--radius-2xl)',
        '3xl': 'var(--radius-3xl)',
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0,0,0,0.06), 0 1px 2px -1px rgba(0,0,0,0.04)',
      }
    },
  },
  plugins: [],
}
