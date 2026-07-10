import { Color } from "../../../@types";

const DividerThemeMap = Object.values(Color).reduce((acc, color) => {
  acc[color] = `bg-light-${color} dark:bg-light-${color}`;
  return acc;
}, {} as Record<`${Color}`, string>);

export const DividerTheme = DividerThemeMap;
