import { Color, ColorHex, ColorHexDark } from "./colors";

const calculateHoverWithoutOpacity = (color: string): string => {
  const hex = color.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  const newR = Math.round(r * 0.8);
  const newG = Math.round(g * 0.8);
  const newB = Math.round(b * 0.8);
  const newColor = `#${((1 << 24) + (newR << 16) + (newG << 8) + newB)
    .toString(16)
    .slice(1)}`;
  return newColor;
};

export const ColorHoverSolid: Record<`${Color}`, string> = Object.entries(
  ColorHex
).reduce((acc, [key, value]) => {
  const colorKey = key as Color;
  acc[colorKey] = calculateHoverWithoutOpacity(value);
  return acc;
}, {} as Record<`${Color}`, string>);

export const ColorHoverDarkSolid: Record<`${Color}`, string> = Object.entries(
  ColorHexDark
).reduce((acc, [key, value]) => {
  const colorKey = key as Color;
  acc[colorKey] = calculateHoverWithoutOpacity(value);
  return acc;
}, {} as Record<`${Color}`, string>);

export const TransparencyColorHoverTransparent = Object.entries(
  ColorHex
).reduce((acc, [key, value]) => {
  const colorKey = key as Color;
  acc[colorKey] = `${value}14`;
  return acc;
}, {} as Record<`${Color}`, string>);

export const TransparencyColorHoverDarkTransparent = Object.entries(
  ColorHoverDarkSolid
).reduce((acc, [key, value]) => {
  const colorKey = key as Color;
  acc[colorKey] = `${value}14`;
  return acc;
}, {} as Record<`${Color}`, string>);
