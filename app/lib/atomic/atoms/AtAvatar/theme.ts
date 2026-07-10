import { Color, TextColorHex, TextColorHexDark } from "../../../@types";

const AvatarThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    const textClassSolid = `text-textLight-${color} dark:text-textDark-${color}`;
    const badge = `bg-${color}/10 dark:bg-${color}/20`;
    const base = `bg-${color}/10 dark:bg-${color}/20`;

    acc[color] = {
      fallback: `${badge} ${textClassSolid}`,
      base: `${base} ${textClassSolid}`,
      icon: `${badge} ${textClassSolid}`,
      image: `${badge} ${textClassSolid}`,
      name: `${badge} ${textClassSolid}`,
    };
    return acc;
  },
  {} as Record<
    `${Color}`,
    {
      base: string;
      fallback: string;
      icon: string;
      image: string;
      name: string;
    }
  >
);

export const AvatarTheme = AvatarThemeMap;
