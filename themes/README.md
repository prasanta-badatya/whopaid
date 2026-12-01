# Colour themes

Each file here is one theme the user can pick in **Settings → Appearance → Colour theme**.
A theme controls colours (light and dark), fonts and corner roundness for the whole app.

## Add a theme

1. Copy `classic.mjs` to `your-theme.mjs` and change `id`, `name`, `hint` and the colours.
2. Import it in `index.mjs` and add it to the list. The list order is the order in Settings.
3. Run `npm run themes` (it also runs automatically before `npm start` and `npm run build`).

To change the default theme, set `DEFAULT_THEME` in `index.mjs`, and update the
`theme-color` meta tag in `src/index.html` to the new default's `barColour`.

## What a theme file contains

| Field | What it does |
|---|---|
| `id`, `name`, `hint` | Saved setting key, and the title and subtitle shown in Settings |
| `barColour` | Phone status bar / browser bar colour |
| `fonts` | Optional Google Fonts stylesheet URL, loaded only while the theme is active |
| `fontSans`, `fontDisplay` | Body font, and page-title (`h1`) font. `fontDisplay` defaults to `fontSans` |
| `radius` | Corner sizes for Tailwind `rounded-lg`, `-xl`, `-2xl`, `-3xl` |
| `light.white` | Card colour (Tailwind `white`) |
| `light.brand` … `light.amber` | 10 shades each (50 → 900). `brand` is the main colour, `emerald` = gets back / paid, `rose` = owes, `amber` = pending, `gray`/`slate` = text and backgrounds |
| `dark.surfaces` | Dark-mode backgrounds, text greys, borders and tints |
| `dark.scales` | Optional: scale shades that change in dark mode, e.g. `{ brand: { 500: '#3e5e94' } }` |
| `dark.text` | Optional: lighter text colours for dark mode (`brand`, `gets`, `owes`, `pending`) |
| `dark.white` | Optional: what Tailwind `white` means in dark mode. Text on buttons and coloured headers uses it, so a theme with light buttons at night sets it dark (see `saaf.mjs`). Cards are unaffected |

Keep the three status scales (`emerald` = gets back, `rose` = owes, `amber` = pending) clearly different
from each other and from `brand`: they tell people who owes whom. Most themes use green, red and amber;
`saaf.mjs` uses blue, orange and grey so they stay distinct for colour-blind people.

## Generated files (do not edit)

- `src/themes.css`: the CSS variables for every theme
- `src/app/themes/themes.generated.ts`: the theme list used by `ThemeService` and Settings

The generator (`scripts/build-themes.mjs`) checks every theme and stops with a clear message
if a shade or colour is missing or malformed.
