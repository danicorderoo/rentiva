import { Color, ColorHex, ColorHexDark } from "./colors";

/**
 * Calcula el color de texto óptimo basado en el contraste WCAG
 * @param hexColor Color de fondo en formato hexadecimal
 * @returns Color de texto recomendado
 */
function getOptimalTextColor(hexColor: string): string {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 128 ? ColorHex[Color.Neutral1] : ColorHex[Color.Neutral9];
}

function getOptimalTextColorDark(hexColor: string): string {
  const hex = hexColor.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 128
    ? ColorHexDark[Color.Neutral9]
    : ColorHexDark[Color.Neutral1];
}

export const TextColorHex = Object.values(Color).reduce((acc, color) => {
  const hexColor = ColorHex[color];
  const textColor = getOptimalTextColor(hexColor);
  acc[color] = textColor;
  return acc;
}, {} as Record<Color, string>);

export const TextColorHexDark = Object.values(Color).reduce((acc, color) => {
  const hexColor = ColorHex[color];
  const textColor = getOptimalTextColorDark(hexColor);
  acc[color] = textColor;
  return acc;
}, {} as Record<Color, string>);
