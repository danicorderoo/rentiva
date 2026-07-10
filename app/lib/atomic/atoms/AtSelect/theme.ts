import { Color } from "../../../@types";

// Precalculamos todas las combinaciones posibles una sola vez
const SelectThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    /* const colorClasses = {
      text: `text-${color} dark:text-${color}`,
      focusRing: `focus:ring-2 focus:ring-${color}-500 dark:focus:ring-${color}-600`,
      border: `border-${color}-300 dark:border-${color}-600`,
      hoverBorder: `hover:border-${color}-400 dark:hover:border-${color}-500`,    }; */

    acc[color] = {
      base: "focus:outline-none group-data-[focus=true]:outline-none",
      clearButton: `absolute right-3 top-1/2 -translate-y-1/2 text-textLight-${color} hover:text-${color} dark:text-textDark-${color}`,
      description: `mt-1 text-sm text-textLight-${color} dark:text-textDark-${color}`,
      errorMessage: `mt-1 text-sm text-light-fbRed1 dark:text-light-fbRed1`,
      helperWrapper: "flex justify-between mt-1",
      innerWrapper: "relative flex items-center",
      input: `w-full px-3 py-2 bg-white dark:bg-gray-800`,
      inputWrapper: `relative border-${color} bg-${color}/20`,
      label: `block mb-1 text-sm font-medium text-textLight-${color} dark:text-textDark-${color}`,
      mainWrapper: "space-y-1",
    };

    return acc;
  },
  {} as Record<
    `${Color}`,
    {
      base: string;
      clearButton: string;
      description: string;
      errorMessage: string;
      helperWrapper: string;
      innerWrapper: string;
      input: string;
      inputWrapper: string;
      label: string;
      mainWrapper: string;
    }
  >
);

export const SelectTheme = SelectThemeMap;
