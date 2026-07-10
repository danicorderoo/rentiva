import { Color } from '../../../@types';

const RadioThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    const colorClasses = {
      text: `text-${color} dark:text-${color}`,
      focusRing: `focus:ring-${color}-500 dark:focus:ring-${color}-600`,
      bg: `bg-${color} dark:bg-${color}`,
      border: `border-${color} dark:border-${color}`,
    };

    acc[color] = {
      base: `bg-transparent dark:bg-transparent cursor-pointer peer`,
      control: undefined, // Mantenido pero no implementado
      description: undefined, // Mantenido pero no implementado
      hiddenInput: `sr-only peer`,
      icon: `absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-full h-full p-1 text-white transition-opacity opacity-0 peer-checked:opacity-100 ${colorClasses.bg} ${colorClasses.border}`,
      label: `ml-2 text-sm font-medium ${colorClasses.text} cursor-pointer`,
      labelWrapper: undefined, // Mantenido pero no implementado
      wrapper: `relative flex items-center bg-white dark:bg-${color}`,
    };
    return acc;
  },
  {} as Record<
    `${Color}`,
    {
      base: string;
      control?: string;
      description?: string;
      hiddenInput: string;
      icon: string;
      label: string;
      labelWrapper?: string;
      wrapper: string;
    }
  >
);

export const RadioTheme = RadioThemeMap;