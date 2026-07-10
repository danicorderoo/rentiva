import { Color, TextColorHex, TextColorHexDark } from "../../../@types";

const BadgeThemeMap = Object.values(Color).reduce((acc, color) => {
  const textClassSolid = `text-textLight-${color} dark:text-textDark-${color}`;
  const badge = `bg-${color}/10 dark:bg-${color}/20`;
  const base = `bg-${color}/10 dark:bg-${color}/20`;

  acc[color] = {
    badge: `${badge} ${textClassSolid}`,
    base: `${base} ${textClassSolid}`,
  };
  return acc;
}, {} as Record<`${Color}`, { base: string; badge: string }>);

export const BadgeTheme = BadgeThemeMap;
