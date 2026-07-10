import { Color } from "../../../@types";

const ChipThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    const textClassSolid = `text-textLight-${color} dark:text-textDark-${color}`;
    const bgClass = `bg-light-${color} dark:bg-light-${color}`;
    const borderClass = `border-2 border-light-${color} dark:border-light-${color}`;
    const lightBgClass = `bg-light-${color}/10 dark:bg-light-${color}/20`;

    acc[color] = {
      avatar: "mr-2",
      base: `inline-flex items-center justify-center px-3 py-1 text-sm font-medium transition-all ${bgClass} ${textClassSolid} ${borderClass}`,
      closeButton:
        "ml-2 -mr-1 rounded-full p-1 hover:bg-black/10 dark:hover:bg-white/20",
      content: "flex items-center",
      dot: `${lightBgClass} ${textClassSolid} before:content-[''] before:rounded-full before:h-2 before:w-2 before:mr-2 before:${bgClass}`,
    };
    return acc;
  },
  {} as Record<
    `${Color}`,
    {
      base: string;
      closeButton: string;
      content: string;
      dot: string;
      avatar: string;
    }
  >,
);
export const ChipTheme = ChipThemeMap;
