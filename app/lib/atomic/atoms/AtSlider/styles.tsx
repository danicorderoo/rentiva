import { AtSliderProps } from "./types";

const Default: Partial<AtSliderProps> = {
  classNames: {
    base: "gap-3",
    track: "h-1 bg-light-neutral7 dark:bg-dark-neutral7",
    filler: "h-1",
    thumb: "w-5 h-5",
  },
};

const Thin: Partial<AtSliderProps> = {
  classNames: {
    base: "gap-2",
    track: "h-0.5 bg-light-neutral7 dark:bg-dark-neutral7",
    filler: "h-0.5",
    thumb: "w-4 h-4",
  },
};

const Thick: Partial<AtSliderProps> = {
  classNames: {
    base: "gap-4",
    track: "h-2 bg-light-neutral7 dark:bg-dark-neutral7",
    filler: "h-2",
    thumb: "w-6 h-6",
  },
};

export const Variants = {
  Default,
  Thin,
  Thick,
};
