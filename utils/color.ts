import { HSL } from '../types';

export const calculateHSL = (baseHue: number, step: number, index: number, s: number, l: number): HSL => {
  // Logic from the CSS: calc(var(--h) + var(--i) * var(--step))
  // We normalize h to 0-360 for display purposes in JS, although CSS handles overflow fine.
  const rawHue = baseHue + (index * step);
  const normalizedHue = rawHue % 360;
  
  return {
    h: normalizedHue < 0 ? normalizedHue + 360 : normalizedHue,
    s,
    l
  };
};

export const hslToString = (hsl: HSL): string => {
  return `hsl(${hsl.h.toFixed(0)}, ${hsl.s}%, ${hsl.l}%)`;
};

export const hslToHex = ({ h, s, l }: HSL): string => {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

// Determine if text should be black or white based on background luminance
export const getContrastColor = (h: number, s: number, l: number): string => {
  // Simple check on lightness first
  if (l > 60) return '#000000';
  if (l < 40) return '#ffffff';
  
  // More complex check could go here, but lightness is usually a good enough proxy for HSL
  return '#ffffff';
};