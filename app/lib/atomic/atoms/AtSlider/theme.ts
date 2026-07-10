import { Color } from "../../../@types";

const SliderThemeMap: Record<Color, string> = Object.values(Color).reduce(
  (acc, color) => {
    acc[color] = `${color}`;
    return acc;
  },
  {} as Record<Color, string>,
);

export const SliderTheme: Record<`${Color}`, string> = SliderThemeMap;
