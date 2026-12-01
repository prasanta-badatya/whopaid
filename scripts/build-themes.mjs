// Generates the colour-theme code from themes/*.mjs:
//   src/themes.css                       CSS variables for every theme (light + dark)
//   src/app/themes/themes.generated.ts   theme list for the Settings picker and ThemeService
// Run with `npm run themes`; it also runs before `npm start` and `npm run build`.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import themes, { DEFAULT_THEME } from '../themes/index.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const SCALES = ['brand', 'violet', 'gray', 'slate', 'emerald', 'rose', 'amber'];
const SURFACES = {
  bg: 'bg', ink: 'ink', surface: 'surface', gray50: 'gray-50', gray100: 'gray-100',
  t900: 't900', t800: 't800', t700: 't700', t600: 't600', t500: 't500', t400: 't400', t300: 't300',
  line1: 'line-1', line2: 'line-2',
  brandTint: 'brand-tint', brandLine: 'brand-line', amberTint: 'amber-tint', amberLine: 'amber-line',
  emeraldTint: 'emerald-tint', emeraldLine: 'emerald-line', roseTint: 'rose-tint', roseLine: 'rose-line',
  violetTint: 'violet-tint', scroll: 'scroll', scrollHover: 'scroll-hover',
};
// dark.text keys → the text utilities they recolour in dark mode
const TEXT_LIFTS = {
  brand:   ['brand-400', 'brand-500', 'brand-600', 'brand-700', 'brand-800',
            'indigo-400', 'indigo-500', 'indigo-600', 'indigo-700', 'violet-700'],
  gets:    ['emerald-500', 'emerald-600', 'emerald-700'],
  owes:    ['rose-400', 'rose-500', 'rose-600'],
  pending: ['amber-600', 'amber-700'],
};

const errors = [];
const fail = (theme, msg) => errors.push(`themes/${theme?.id ?? '?'}: ${msg}`);
const isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
const channels = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).join(' ');

function validate(t) {
  if (!/^[a-z][a-z0-9-]*$/.test(t.id ?? '')) fail(t, 'id must be lowercase letters, digits or dashes');
  for (const k of ['name', 'hint', 'fontSans']) if (!t[k]) fail(t, `missing "${k}"`);
  if (!isHex(t.barColour)) fail(t, 'barColour must be a #rrggbb colour');
  for (const k of ['lg', 'xl', '2xl', '3xl']) if (!t.radius?.[k]) fail(t, `missing radius.${k}`);
  if (!isHex(t.light?.white)) fail(t, 'light.white must be a #rrggbb colour');
  for (const s of SCALES) {
    const v = t.light?.[s];
    if (!Array.isArray(v) || v.length !== 10 || !v.every(isHex)) fail(t, `light.${s} needs 10 #rrggbb shades (50–900)`);
  }
  for (const k of Object.keys(SURFACES)) if (!isHex(t.dark?.surfaces?.[k])) fail(t, `dark.surfaces.${k} must be a #rrggbb colour`);
  for (const [s, shades] of Object.entries(t.dark?.scales ?? {})) {
    if (!SCALES.includes(s)) fail(t, `dark.scales.${s} is not a known scale (${SCALES.join(', ')})`);
    for (const [shade, v] of Object.entries(shades)) {
      if (!SHADES.includes(Number(shade)) || !isHex(v)) fail(t, `dark.scales.${s}.${shade} must be a shade 50–900 with a #rrggbb colour`);
    }
  }
  if (t.dark?.white !== undefined && !isHex(t.dark.white)) fail(t, 'dark.white must be a #rrggbb colour');
  for (const [k, v] of Object.entries(t.dark?.text ?? {})) {
    if (!TEXT_LIFTS[k] || !isHex(v)) fail(t, `dark.text.${k} must be one of ${Object.keys(TEXT_LIFTS).join(', ')} with a #rrggbb colour`);
  }
}

themes.forEach(validate);
const ids = themes.map(t => t.id);
if (new Set(ids).size !== ids.length) errors.push('themes/index.mjs: two themes share an id');
if (!ids.includes(DEFAULT_THEME)) errors.push(`themes/index.mjs: DEFAULT_THEME "${DEFAULT_THEME}" is not in the list`);
if (errors.length) {
  console.error('Theme errors:\n  ' + errors.join('\n  '));
  process.exit(1);
}

// ── CSS ──
// The default theme also matches <html> with no data-palette, so the page is styled before the app boots.
const selector = (t, suffix = '') => t.id === DEFAULT_THEME
  ? `:root:not([data-palette])${suffix},\n:root[data-palette="${t.id}"]${suffix}`
  : `:root[data-palette="${t.id}"]${suffix}`;

const css = themes.map(t => {
  const vars = [];
  for (const s of SCALES) vars.push('  ' + t.light[s].map((v, i) => `--${s}-${SHADES[i]}: ${channels(v)};`).join(' '));
  vars.push(`  --white: ${channels(t.light.white)};`);
  vars.push(`  --font-sans: ${t.fontSans};`);
  vars.push(`  --font-display: ${t.fontDisplay ?? 'var(--font-sans)'};`);
  vars.push(`  --display-tracking: ${t.displayTracking ?? 'normal'};`);
  vars.push('  ' + Object.entries(t.radius).map(([k, v]) => `--radius-${k}: ${v};`).join(' '));
  vars.push('  ' + Object.entries(SURFACES).map(([k, name]) => `--d-${name}: ${t.dark.surfaces[k]};`).join(' '));

  let block = `/* ${t.name}: ${t.hint} */\n${selector(t)} {\n${vars.join('\n')}\n}\n`;
  const darkVars = Object.entries(t.dark.scales ?? {})
    .flatMap(([s, shades]) => Object.entries(shades).map(([shade, v]) => `--${s}-${shade}: ${channels(v)};`));
  if (t.dark.white) darkVars.push(`--white: ${channels(t.dark.white)};`);
  if (darkVars.length) block += `${selector(t, '.dark')} {\n  ${darkVars.join(' ')}\n}\n`;
  for (const [k, colour] of Object.entries(t.dark.text ?? {})) {
    const classes = TEXT_LIFTS[k].map(c => `.text-${c}`).join(', ');
    block += `:root[data-palette="${t.id}"].dark :is(${classes})${t.id === DEFAULT_THEME
      ? `,\n:root:not([data-palette]).dark :is(${classes})` : ''} { color: ${colour}; }\n`;
  }
  return block;
}).join('\n');

writeFileSync(resolve(root, 'src/themes.css'),
  `/* GENERATED by scripts/build-themes.mjs from themes/*.mjs. Do not edit; run \`npm run themes\`. */\n\n${css}`);

// ── TypeScript ──
const info = themes.map(t => ({
  id: t.id, name: t.name, hint: t.hint, barColour: t.barColour,
  ...(t.fonts ? { fonts: t.fonts } : {}),
  swatches: [t.light.brand[6], t.light.slate[0], t.light.emerald[6], t.light.rose[5]],
}));
const ts = `// GENERATED by scripts/build-themes.mjs from themes/*.mjs. Do not edit; run \`npm run themes\`.

export type ThemeId = ${ids.map(id => `'${id}'`).join(' | ')};

export interface ThemeInfo {
  id: ThemeId;
  name: string;
  hint: string;
  /** Browser/status-bar colour (<meta name="theme-color">) */
  barColour: string;
  /** Google Fonts stylesheet, loaded only while the theme is active */
  fonts?: string;
  /** Preview colours for the Settings picker: brand, background, gets back, owes */
  swatches: string[];
}

export const DEFAULT_THEME: ThemeId = '${DEFAULT_THEME}';

export const THEMES: readonly ThemeInfo[] = ${JSON.stringify(info, null, 2).replace(/"([a-zA-Z]+)":/g, '$1:')};
`;
mkdirSync(resolve(root, 'src/app/themes'), { recursive: true });
writeFileSync(resolve(root, 'src/app/themes/themes.generated.ts'), ts);

console.log(`Themes: ${ids.join(', ')} (default ${DEFAULT_THEME})`);
