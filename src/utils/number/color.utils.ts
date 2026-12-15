import { clampToRange } from './number.utils';

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface RgbaColor extends RgbColor {
  a: number;
}

export const rgbToHex = (r: number, g: number, b: number): string => {
  if (r > 255 || g > 255 || b > 255) {
    throw new Error('Invalid color component');
  }

  return ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
};

export const hexToRgb = (hex: string): RgbColor => {
  const cleanHex = hex.replace('#', '');

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  return { r, g, b };
};

export const rgbaToHex = (color: RgbaColor): string => {
  return '#' + rgbToHex(color.r, color.g, color.b);
};

export const getOpacityHexValue = (opacity: number): string => {
  if (opacity < 0 || opacity > 1) {
    throw new Error('Invalid opacity value');
  }

  return Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0');
};

export const rgbaToHexWithAlpha = (color: RgbaColor): string => {
  return rgbaToHex(color) + getOpacityHexValue(color.a);
};

export const rgbToString = (color: RgbColor): string => {
  return `rgb(${color.r}, ${color.g}, ${color.b})`;
};

export const rgbaToString = (color: RgbaColor): string => {
  return `rgba(${color.r}, ${color.g}, ${color.b}, ${color.a})`;
};

const HEX_RRGGBB_REGEX = /^#?[a-f\d]{6}$/i;

/** habit-hooks-disable non-essential-comment
 * `"#ff0000"` at `0.5` → `"rgba(255, 0, 0, 0.5)"`, alpha clamped to 0–1. Anything but a 6-digit hex
 * (named color, 3-digit hex, `rgba()`) is returned untouched, so a raw style value can be passed.
 */
export const hexWithAlpha = (hex: string, alpha: number): string => {
  if (!HEX_RRGGBB_REGEX.test(hex)) return hex;

  return rgbaToString({ ...hexToRgb(hex), a: clampToRange({ value: alpha, min: 0, max: 1 }) });
};

export const getLuminance = (r: number, g: number, b: number): number => {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

export const getContrastTextColor = (hexColor: string): string => {
  const { r, g, b } = hexToRgb(hexColor);
  return getLuminance(r, g, b) > 0.5 ? '#000000' : '#ffffff';
};

/** habit-hooks-disable non-essential-comment
 * Channels in the 0–1 range, as graphics libraries like Three.js expect.
 */
export interface NormalizedRgb {
  r: number;
  g: number;
  b: number;
}

/** habit-hooks-disable non-essential-comment
 * Accepts `#rrggbb` or `rrggbb`; anything else yields black.
 */
export const hexToNormalizedRgb = (hex: string): NormalizedRgb => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
};

export const isLightColor = (hex: string): boolean => {
  const rgb = hexToNormalizedRgb(hex);
  const luminance = 0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b;
  return luminance > 0.5;
};

const PERCENT_COLORS = [
  { pct: 0.0, color: { r: 0xff, g: 0x00, b: 0 } },
  { pct: 0.5, color: { r: 0xff, g: 0xff, b: 0 } },
  { pct: 1.0, color: { r: 0x00, g: 0xff, b: 0 } },
] as const;

// https://stackoverflow.com/a/7128796/704681 habit-hooks-disable non-essential-comment
export const getColorForPercentage = (percent: number): string => {
  if (percent < 0 || percent > 1) {
    throw new Error(`Percentage must be between 0 and 1: ${percent}`);
  }

  let i = 1;
  for (; i < PERCENT_COLORS.length - 1; i++) {
    if (percent < PERCENT_COLORS[i].pct) {
      break;
    }
  }

  const lower = PERCENT_COLORS[i - 1];
  const upper = PERCENT_COLORS[i];
  const range = upper.pct - lower.pct;
  const rangePct = (percent - lower.pct) / range;
  const pctLower = 1 - rangePct;
  const pctUpper = rangePct;
  const color = {
    r: Math.floor(lower.color.r * pctLower + upper.color.r * pctUpper),
    g: Math.floor(lower.color.g * pctLower + upper.color.g * pctUpper),
    b: Math.floor(lower.color.b * pctLower + upper.color.b * pctUpper),
  };

  return 'rgb(' + [color.r, color.g, color.b].join(',') + ')';
};
