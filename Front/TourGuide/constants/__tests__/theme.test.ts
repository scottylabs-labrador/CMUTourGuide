import { expect, test } from '@jest/globals';
import { palette } from '../theme';

const channel = (hex: string, i: number) => {
  const c = parseInt(hex.slice(i, i + 2), 16) / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const luminance = (hex: string) =>
  0.2126 * channel(hex, 1) + 0.7152 * channel(hex, 3) + 0.0722 * channel(hex, 5);
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

type Color = keyof typeof palette;

// WCAG 2.1 AA for normal text: https://www.w3.org/TR/WCAG21/#contrast-minimum
test.each<[Color, Color]>([
  ['white', 'red'],
  ['white', 'black'],
  ['white', 'charcoal'],
  ['black', 'white'],
  ['black', 'mist'],
  ['red', 'white'],
  ['red', 'mist'],
  ['iron', 'white'],
  ['iron', 'mist'],
])('%s text on %s meets AA contrast', (text, background) => {
  expect(contrast(palette[text], palette[background])).toBeGreaterThanOrEqual(4.5);
});
