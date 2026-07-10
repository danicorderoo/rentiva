import { Color } from "../../../@types";
import { InputTheme } from "../AtInput/theme";

export interface NumberInputTheme extends InputTheme {
  stepperButton: string;
  stepperWrapper: string;
}

const NumberInputThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    /* const colorClasses = {
       text: `text-${color} dark:text-${color}`,
       focusRing: `focus:ring-2 focus:ring-${color}-500 dark:focus:ring-${color}-600`,
       border: `border-${color}-300 dark:border-${color}-600`,
       hoverBorder: `hover:border-${color}-400 dark:hover:border-${color}-500`,
     }; */

    acc[color] = {
      base: "appearance-auto outline-none focus:outline-none group-data-[focus=true]:outline-none",
      clearButton: `absolute right-3 top-1/2 -translate-y-1/2 text-textLight-${color} hover:text-${color} dark:text-textDark-${color}`,
      description: `mt-1 text-sm text-textLight-${color} dark:text-textDark-${color}`,
      errorMessage: `mt-1 text-sm text-light-fbRed1-600 dark:text-light-fbRed1-500`,
      helperWrapper: "flex justify-between mt-1",
      innerWrapper: "relative flex items-center",
      input: `w-full px-3 py-2 bg-white dark:bg-gray-800`,
      inputWrapper: `relative border-${color} bg-${color}/20`,
      label: `block mb-1 text-sm font-medium text-textLight-${color} dark:text-textDark-${color}`,
      mainWrapper: "space-y-1",
      stepperButton: `text-textLight-${color} hover:text-${color} dark:text-textDark-${color}`,
      stepperWrapper: `border-l-${color} border-t-${color} bg-${color}/20`,
    };
    return acc;
  },
  {} as Record<
    `${Color}`,
    NumberInputTheme
  >
);

export const NumberInputTheme = NumberInputThemeMap;
