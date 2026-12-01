// Saaf ("clear"): built so everyone can read who owes whom, including colour-blind people.
// Gets back is blue, owes is orange and pending is grey: they stay distinct for every type of
// colour blindness, unlike green vs red. Brand is plain ink so no button looks like a balance.
// Higher contrast, a low-vision font, and a pure-black, inverted dark mode (light buttons, black text).
export default {
  id: 'saaf',
  name: 'Saaf',
  hint: 'Clear & colour-blind safe',
  barColour: '#111111',

  fonts: 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap',
  fontSans: "'Atkinson Hyperlegible', 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  radius: { lg: '0.5rem', xl: '0.625rem', '2xl': '0.75rem', '3xl': '1rem' },

  light: {
    white:   '#ffffff',
    brand:   ['#f2f2f2', '#e6e6e6', '#cccccc', '#a6a6a6', '#5c5c5c', '#1a1a1a', '#111111', '#000000', '#000000', '#000000'],
    violet:  ['#f2f2f2', '#e6e6e6', '#cccccc', '#a6a6a6', '#5c5c5c', '#1a1a1a', '#111111', '#000000', '#000000', '#000000'],
    gray:    ['#f7f7f7', '#e0e0e0', '#bdbdbd', '#8a8a8a', '#5e5e5e', '#474747', '#363636', '#262626', '#171717', '#000000'],
    slate:   ['#f5f5f5', '#ebebeb', '#d6d6d6', '#adadad', '#6b6b6b', '#474747', '#363636', '#262626', '#171717', '#000000'],
    // "emerald" (gets back) is blue in this theme
    emerald: ['#e8f1fa', '#cfe2f4', '#a3c8ea', '#6ea9dc', '#3d8bcd', '#1471bd', '#0a5ea3', '#084c85', '#063b68', '#042a4a'],
    // "rose" (owes) is vermilion orange
    rose:    ['#fdeee5', '#fad9c6', '#f4b28e', '#ec8a56', '#df6a2b', '#a3440f', '#8c3a0c', '#74300a', '#5a2507', '#421b05'],
    // "amber" (pending, warnings) is neutral grey; 400/500 stay yellow for the Quick button and ratings
    amber:   ['#f0f0f0', '#e3e3e3', '#cfcfcf', '#b0b0b0', '#f2dc2e', '#e0c816', '#4a4a4a', '#333333', '#262626', '#1a1a1a'],
  },

  dark: {
    // Inverted: light fills carry black text (dark.white), so buttons and headers stay bold on pure black
    white: '#000000',
    scales: {
      brand:   { 50: '#222222', 100: '#333333', 200: '#4a4a4a', 500: '#f0f0f0', 600: '#e6e6e6', 700: '#d4d4d4' },
      violet:  { 600: '#e6e6e6', 700: '#d4d4d4' },
      emerald: { 500: '#7cc0ff', 600: '#6cb4f5', 700: '#5aa6ec' },
      rose:    { 500: '#ffa36b', 600: '#ff9050' },
      // Light greys so text drawn on inverted (black) cards, e.g. the home illustration, stays readable
      gray:    { 400: '#a8a8a8', 500: '#bdbdbd', 700: '#e0e0e0', 900: '#f0f0f0' },
    },
    surfaces: {
      bg: '#000000', ink: '#ffffff', surface: '#141414', gray50: '#0a0a0a', gray100: '#222222',
      t900: '#ffffff', t800: '#f0f0f0', t700: '#e0e0e0', t600: '#d0d0d0', t500: '#bdbdbd', t400: '#a8a8a8', t300: '#8a8a8a',
      line1: '#2e2e2e', line2: '#454545',
      brandTint: '#222222', brandLine: '#555555', amberTint: '#262626', amberLine: '#4a4a4a',
      emeraldTint: '#0b2236', emeraldLine: '#1f4f7a', roseTint: '#2e1606', roseLine: '#7a3a12', violetTint: '#222222',
      scroll: '#454545', scrollHover: '#5c5c5c',
    },
    text: { brand: '#ffffff', gets: '#7cc0ff', owes: '#ffa36b', pending: '#d6d6d6' },
  },
};
