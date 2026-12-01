import { Injectable, signal } from '@angular/core';
import { DEFAULT_THEME, THEMES, ThemeId, ThemeInfo } from '../themes/themes.generated';

type Theme = 'light' | 'dark';

const KEY = 'sk_theme';
// Read by the boot script in index.html before Angular starts, to avoid a flash
const PALETTE_KEY = 'sk_palette';
const PALETTE_BAR_KEY = 'sk_palette_bar';
const FONTS_LINK_ID = 'theme-fonts';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly themes = THEMES;
  readonly defaultTheme = DEFAULT_THEME;
  readonly theme = signal<Theme>(this.read());
  readonly palette = signal<ThemeId>(this.readPalette());

  private read(): Theme {
    return (localStorage.getItem(KEY) as Theme) || 'light';
  }

  private readPalette(): ThemeId {
    const stored = localStorage.getItem(PALETTE_KEY);
    return THEMES.some(t => t.id === stored) ? stored as ThemeId : DEFAULT_THEME;
  }

  /** Apply the stored theme and palette to <html>. Called once at startup. */
  apply(): void {
    this.setClass(this.theme());
    this.applyPalette(this.palette());
  }

  toggle(): void {
    this.set(this.theme() === 'dark' ? 'light' : 'dark');
  }

  set(theme: Theme): void {
    this.withTransition(() => {
      this.theme.set(theme);
      localStorage.setItem(KEY, theme);
      this.setClass(theme);
    });
  }

  setPalette(id: ThemeId): void {
    this.withTransition(() => {
      this.palette.set(id);
      this.applyPalette(id);
    });
  }

  /** Briefly enable global colour transitions so the whole app eases between looks */
  private withTransition(change: () => void): void {
    const root = document.documentElement;
    root.classList.add('theme-transition');
    change();
    window.setTimeout(() => root.classList.remove('theme-transition'), 500);
  }

  private setClass(theme: Theme): void {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }

  private applyPalette(id: ThemeId): void {
    const info = THEMES.find(t => t.id === id) as ThemeInfo;
    document.documentElement.dataset['palette'] = id;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', info.barColour);
    this.loadFonts(info.fonts);
    localStorage.setItem(PALETTE_KEY, id);
    localStorage.setItem(PALETTE_BAR_KEY, info.barColour);
  }

  /** Swap in the active theme's Google Fonts stylesheet (or remove it if the theme has none) */
  private loadFonts(href: string | undefined): void {
    let link = document.getElementById(FONTS_LINK_ID) as HTMLLinkElement | null;
    if (!href) { link?.remove(); return; }
    if (!link) {
      link = document.createElement('link');
      link.id = FONTS_LINK_ID;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    if (link.getAttribute('href') !== href) link.href = href;
  }
}
