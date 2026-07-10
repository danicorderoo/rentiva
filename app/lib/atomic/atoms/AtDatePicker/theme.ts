import { Color } from "../../../@types";

const DatePickerThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    acc[color] = {
      base: "focus:outline-none group-data-[focus=true]:outline-none",
      calendar: "bg-white dark:bg-dark-background text-textLight-foreground dark:text-textDark-foreground",
      calendarContent: "bg-white dark:bg-dark-background text-textLight-foreground dark:text-textDark-foreground border border-light-border dark:border-dark-border rounded-lg shadow-lg",
      description: `text-textLight-${color} dark:text-textDark-${color}`,
      errorMessage: "text-textLight-error dark:text-textDark-error",
      helperWrapper: `text-textLight-${color} dark:text-textDark-${color}`,
      innerWrapper: "",
      input: "text-textLight-foreground dark:text-textDark-foreground placeholder:text-textLight-muted dark:placeholder:text-textDark-muted",
      inputWrapper: `flex items-center gap-2 border border-light-${color} dark:border-dark-${color} rounded-lg focus-within:ring-2 focus-within:ring-light-${color} dark:focus-within:ring-dark-${color}`,
      label: `text-textLight-${color} dark:text-textDark-${color}`,
      popoverContent: "bg-white dark:bg-dark-background border border-light-border dark:border-dark-border rounded-lg shadow-lg",
      segment: `bg-light-${color} dark:bg-dark-${color} text-textLight-${color} dark:text-textDark-${color} hover:bg-hoverLight-${color} dark:hover:bg-hoverDark-${color} focus:ring-2 focus:ring-light-${color} dark:focus:ring-dark-${color}`,
      selectorButton: `bg-textLight-${color} text-textLight-on${color} hover:bg-hoverLight-${color} focus:ring-2 focus:ring-light-${color} dark:focus:ring-dark-${color} rounded-lg`,
      selectorIcon: `text-${color} dark:text-textDark-${color} hover:text-textLight-on${color} dark:hover:text-textDark-on${color}`,
      timeInput: "text-textLight-foreground dark:text-textDark-foreground placeholder:text-textLight-muted dark:placeholder:text-textDark-muted",
      timeInputLabel: `text-textLight-${color} dark:text-textDark-${color}`,
    };
    return acc;
  },
  {} as Record<
    Color,
    {
      base: string;
      calendar: string;
      calendarContent: string;
      description: string;
      errorMessage: string;
      helperWrapper: string;
      innerWrapper: string;
      input: string;
      inputWrapper: string;
      label: string;
      popoverContent: string;
      segment: string;
      selectorButton: string;
      selectorIcon: string;
      timeInput: string;
      timeInputLabel: string;
    }
  >
);

export const DatePickerTheme = DatePickerThemeMap;