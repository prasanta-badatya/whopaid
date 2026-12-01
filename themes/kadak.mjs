// Kadak Chai: the flat's evening chai. Brewed-tea brown, milky foam, tulsi green for "gets back",
// kumkum crimson for "owes" (cooler than the brown so the two never blur), haldi for "pending".
export default {
  id: 'kadak',
  name: 'Kadak Chai',
  hint: 'Brewed tea & haldi',
  barColour: '#6e3820',

  fonts: 'https://fonts.googleapis.com/css2?family=Mukta:wght@400;500;600;700&family=Baloo+2:wght@600;700;800&display=swap',
  fontSans: "'Mukta', 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  fontDisplay: "'Baloo 2', 'Mukta', system-ui, sans-serif",
  displayTracking: '-0.01em',
  radius: { lg: '0.625rem', xl: '0.875rem', '2xl': '1.25rem', '3xl': '1.75rem' },

  light: {
    white:   '#fffcf8',
    brand:   ['#f7eee8', '#eedcd0', '#ddbba5', '#c79478', '#a86c4e', '#8a4b2e', '#6e3820', '#582c1a', '#432114', '#30170e'],
    violet:  ['#f7eee8', '#eedcd0', '#ddbba5', '#c79478', '#a86c4e', '#8a4b2e', '#6e3820', '#582c1a', '#432114', '#30170e'],
    gray:    ['#f7f3ef', '#efe9e3', '#e2d9d0', '#cbbfb3', '#85786c', '#6f6359', '#574c44', '#423932', '#2e2722', '#211b17'],
    slate:   ['#f4eee8', '#ede5dd', '#e0d5ca', '#c9bbad', '#9a8b7e', '#6f6359', '#574c44', '#423932', '#2b231e', '#1c1612'],
    emerald: ['#eef3e6', '#dce7cc', '#bdd3a2', '#97ba73', '#74a04e', '#5a8838', '#47702b', '#385923', '#2b451b', '#203314'],
    rose:    ['#fbeaee', '#f6d2da', '#eca9b7', '#de7a90', '#cc4e6b', '#b32a4c', '#96203f', '#7a1a33', '#5f1428', '#470f1e'],
    amber:   ['#fdf5dc', '#fae9b0', '#f5d677', '#edc041', '#dfa91e', '#c99212', '#946a0a', '#7c5a0a', '#5e4408', '#463306'],
  },

  dark: {
    // A lighter tea keeps white button text readable at night; the palest tint becomes a night tint.
    scales: {
      brand:  { 50: '#2e1f16', 500: '#a0603f', 600: '#8a4b2e' },
      violet: { 600: '#8a4b2e', 700: '#8a4b2e' },
    },
    surfaces: {
      bg: '#17110d', ink: '#f1e8df', surface: '#221913', gray50: '#1c1510', gray100: '#2c211a',
      t900: '#f1e8df', t800: '#e3d8cc', t700: '#cfc2b5', t600: '#b9ab9d', t500: '#a09183', t400: '#85776a', t300: '#665a4f',
      line1: '#2e231b', line2: '#3b2e24',
      brandTint: '#2e1f16', brandLine: '#5a3826', amberTint: '#2e2408', amberLine: '#6b5212',
      emeraldTint: '#1a2412', emeraldLine: '#3b5626', roseTint: '#33121c', roseLine: '#6e2034', violetTint: '#2e1f16',
      scroll: '#3b2e24', scrollHover: '#4d3d30',
    },
    // Milky-tea brand text and brighter status colours for the dark background
    text: { brand: '#e0b494', gets: '#a9cf86', owes: '#f28da3', pending: '#f0c75a' },
  },
};
