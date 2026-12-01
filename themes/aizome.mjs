// Aizome Boro: hand-dyed indigo on unbleached cotton, moss for "gets back", beni red for "owes".
export default {
  id: 'aizome',
  name: 'Aizome',
  hint: 'Indigo & cotton',
  barColour: '#1e3456',

  fonts: 'https://fonts.googleapis.com/css2?family=Zen+Kaku+Gothic+New:wght@400;500;700&family=Shippori+Mincho+B1:wght@700;800&display=swap',
  fontSans: "'Zen Kaku Gothic New', 'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  fontDisplay: "'Shippori Mincho B1', 'Hiragino Mincho ProN', 'Yu Mincho', Georgia, serif",
  displayTracking: '-0.01em',
  radius: { lg: '0.375rem', xl: '0.5rem', '2xl': '0.625rem', '3xl': '0.875rem' },

  light: {
    white:   '#f8f7f3',
    brand:   ['#eef2f7', '#dce4ee', '#bfccdd', '#9db0c9', '#6f86a8', '#2e4a75', '#1e3456', '#172944', '#111f34', '#0c1626'],
    violet:  ['#eef2f7', '#dce4ee', '#bfccdd', '#9db0c9', '#6f86a8', '#2e4a75', '#1e3456', '#172944', '#111f34', '#0c1626'],
    gray:    ['#f4f3ef', '#eae8e2', '#dcd9d1', '#c3c0b8', '#868a93', '#5f6470', '#4a4e58', '#363941', '#25272d', '#1a1c20'],
    slate:   ['#efeee9', '#e6e4de', '#d8d5cd', '#bfbcb4', '#8a8e97', '#5f6470', '#4a4e58', '#363941', '#23262c', '#15171b'],
    emerald: ['#eaf2ec', '#d5e6da', '#b3d1bc', '#86b596', '#5a9670', '#3d7d55', '#2f6b45', '#255738', '#1d452d', '#163522'],
    rose:    ['#f8eae8', '#f1d3d0', '#e6b0ab', '#d6857e', '#c25a52', '#a8322d', '#922a26', '#79221f', '#5f1b18', '#4a1513'],
    amber:   ['#f7f1e3', '#efe2c4', '#e2cc97', '#d3b36a', '#c09a45', '#a8812e', '#8c6a22', '#6f541b', '#574214', '#43330f'],
  },

  dark: {
    // Scale shades that change at night: a mid indigo keeps white button text readable,
    // and the palest tint becomes a night tint instead of glowing.
    scales: {
      brand:  { 50: '#1f2b42', 500: '#3e5e94', 600: '#34507f' },
      violet: { 600: '#34507f', 700: '#34507f' },
    },
    surfaces: {
      bg: '#0f1522', ink: '#e8e6df', surface: '#172033', gray50: '#131a29', gray100: '#1f2b42',
      t900: '#e8e6df', t800: '#dad8d1', t700: '#c4c6cb', t600: '#b0b5bf', t500: '#98a0ae', t400: '#7b8496', t300: '#5c6578',
      line1: '#222d44', line2: '#2c3852',
      brandTint: '#1f2b42', brandLine: '#34507f', amberTint: '#2e2412', amberLine: '#6b5320',
      emeraldTint: '#10291f', emeraldLine: '#24553a', roseTint: '#33171a', roseLine: '#6e2a27', violetTint: '#1f2b42',
      scroll: '#2c3852', scrollHover: '#3a4866',
    },
    // Deep indigo, moss and beni are too dim as text on the night background
    text: { brand: '#a9bcda', gets: '#7cc495', owes: '#f08a80', pending: '#e0b862' },
  },
};
