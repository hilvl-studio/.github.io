/*
 * Single source of truth for the site palette.
 * Colours are pushed into CSS variables at startup (see applyTheme),
 * and the same values feed the WebGL background shader.
 */
export interface Theme {
  base: string; // page / background base colour
  c1: string; // large soft glow
  c2: string; // secondary glow
  c3: string; // bright highlights
  accentRgb: string; // UI accent as "r g b"
  accentInk: string; // text colour on top of the accent
}

/* Deep indigo aurora + electric lime accent */
export const THEME: Theme = {
  base: '#05060e',
  c1: '#4f46e5',
  c2: '#0ea5e9',
  c3: '#a78bfa',
  accentRgb: '200 255 80',
  accentInk: '#0b1300',
};

const hexToRgb = (hex: string): string => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

export function applyTheme(t: Theme) {
  const s = document.documentElement.style;
  s.setProperty('--accent-rgb', t.accentRgb);
  s.setProperty('--accent-ink', t.accentInk);
  s.setProperty('--bg-rgb', hexToRgb(t.base));
  s.setProperty('--color-bg', t.base);
}
