import { Color } from "../../../@types";

export interface InputTheme {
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

const InputThemeMap = Object.values(Color).reduce((acc, color) => {
  /* const colorClasses = {
       text: `text-${color} dark:text-${color}`,
       focusRing: `focus:ring-2 focus:ring-${color}-500 dark:focus:ring-${color}-600`,
       border: `border-${color}-300 dark:border-${color}-600`,
       hoverBorder: `hover:border-${color}-400 dark:hover:border-${color}-500`,
     }; */

  acc[color] = {
    base: "appearance-none  outline-none focus:outline-none focus:ring-0 focus:border-transparent group-data-[focus=true]:outline-none",
    clearButton: `absolute right-3 top-1/2 -translate-y-1/2 text-textLight-${color} hover:text-${color} dark:text-textDark-${color} outline-none focus:outline-none focus:ring-0 focus:border-transparent`,
    description: `mt-1 text-sm text-textLight-${color} dark:text-textDark-${color} outline-none focus:outline-none focus:ring-0 focus:border-transparent`,
    errorMessage: `mt-1 text-sm text-light-fbRed1-600 dark:text-light-fbRed1-500 outline-none focus:outline-none focus:ring-0 focus:border-transparent`,
    helperWrapper:
      "flex justify-between mt-1 outline-none focus:outline-none focus:ring-0 focus:border-transparent",
    innerWrapper:
      "relative flex items-center outline-none focus:outline-none focus:ring-0 focus:border-transparent",
    input: `w-full px-3 py-2 bg-light-neutral9 dark:bg-dark-neutral9 outline-none focus:outline-none focus:ring-0 focus:border-transparent`,
    inputWrapper: `relative bg-light-neutral9 border-${color} outline-none focus:outline-none focus:ring-0 focus:border-transparent`,
    label: `block mb-1 text-sm font-medium text-textLight-${color} dark:text-textDark-${color} outline-none focus:outline-none focus:ring-0 focus:border-transparent`,
    mainWrapper:
      "space-y-1 outline-none focus:outline-none focus:ring-0 focus:border-transparent",
  };
  return acc;
}, {} as Record<`${Color}`, InputTheme>);

export const InputTheme = InputThemeMap;
