import { Color } from "../../../@types";

// Precalculamos todas las combinaciones posibles una sola vez
const ButtonThemeMap: Record<Color, string> = Object.values(Color).reduce(
  (acc, color) => {
    const textClassSolid = `text-textLight-${color}] dark:text-textDark-${color}`;
    const bgClass = `bg-${color} dark:bg-${color}`;

    acc[color] = `${color} ${bgClass} ${textClassSolid} transition`;

    return acc;
  },
  {} as Record<Color, string>
);

export const ButtonTheme: Record<`${Color}`, string> = ButtonThemeMap;
