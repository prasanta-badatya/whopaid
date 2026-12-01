// Classic: the original WhoPaid look (Tailwind's default indigo, gray, slate, emerald, rose, amber).
export default {
  id: 'classic',
  name: 'Classic',
  hint: 'The original indigo',
  barColour: '#6366f1',

  fontSans: "'Inter', 'Segoe UI', -apple-system, BlinkMacSystemFont, system-ui, sans-serif",
  radius: { lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem' },

  light: {
    white:   '#ffffff',
    brand:   ['#eef2ff', '#e0e7ff', '#c7d2fe', '#a5b4fc', '#818cf8', '#6366f1', '#4f46e5', '#4338ca', '#3730a3', '#312e81'],
    violet:  ['#f5f3ff', '#ede9fe', '#ddd6fe', '#c4b5fd', '#a78bfa', '#8b5cf6', '#7c3aed', '#6d28d9', '#5b21b6', '#4c1d95'],
    gray:    ['#f9fafb', '#f3f4f6', '#e5e7eb', '#d1d5db', '#9ca3af', '#6b7280', '#4b5563', '#374151', '#1f2937', '#111827'],
    slate:   ['#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b', '#0f172a'],
    emerald: ['#ecfdf5', '#d1fae5', '#a7f3d0', '#6ee7b7', '#34d399', '#10b981', '#059669', '#047857', '#065f46', '#064e3b'],
    rose:    ['#fff1f2', '#ffe4e6', '#fecdd3', '#fda4af', '#fb7185', '#f43f5e', '#e11d48', '#be123c', '#9f1239', '#881337'],
    amber:   ['#fffbeb', '#fef3c7', '#fde68a', '#fcd34d', '#fbbf24', '#f59e0b', '#d97706', '#b45309', '#92400e', '#78350f'],
  },

  dark: {
    surfaces: {
      bg: '#0f172a', ink: '#f1f5f9', surface: '#1f2937', gray50: '#111827', gray100: '#273244',
      t900: '#f1f5f9', t800: '#e5e7eb', t700: '#d1d5db', t600: '#cbd5e1', t500: '#94a3b8', t400: '#7c8aa0', t300: '#64748b',
      line1: '#273244', line2: '#334155',
      brandTint: '#1e1b4b', brandLine: '#3730a3', amberTint: '#3b2a06', amberLine: '#78510a',
      emeraldTint: '#05312a', emeraldLine: '#065f46', roseTint: '#3b0d18', roseLine: '#7f1d2e', violetTint: '#2a1a52',
      scroll: '#334155', scrollHover: '#475569',
    },
  },
};
