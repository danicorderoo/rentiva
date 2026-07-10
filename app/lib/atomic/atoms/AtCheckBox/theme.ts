import { Color } from '../../../@types';

 const CheckboxThemeMap = Object.values(Color).reduce(
   (acc, color) => {
     const colorClasses = {
       text: `text-${color} dark:text-${color}`,
       focusRing: `focus:ring-${color}-500 dark:focus:ring-${color}-600`,
       bg: `bg-${color} dark:bg-${color}`,
       border: `border-${color} dark:border-${color}`,
     };

     
     acc[color] = {
       base: `bg-transparent dark:bg-transparent cursor-pointer peer`,
       hiddenInput: `sr-only peer`,
       icon: `absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 w-full h-full p-1 text-white transition-opacity opacity-0 peer-checked:opacity-100 ${colorClasses.bg} ${colorClasses.border}`,
       label: `ml-2 text-sm font-medium ${colorClasses.text} cursor-pointer`,
       wrapper: `relative flex items-center bg-white dark:bg-${color}`,
     };
     return acc;
   },
   {} as Record<
     `${Color}`,
     {
       base: string;
       hiddenInput: string;
       label: string;
       icon: string;
       wrapper: string;
     }
   >,
 );



export const CheckboxTheme = CheckboxThemeMap