import { LoaderSize, LoaderSpeed } from "./types";

export const sizeClasses: Record<LoaderSize, string> = {
  xs: "w-3 h-3",
  sm: "w-4 h-4",
  md: "w-6 h-6",
  lg: "w-8 h-8",
  xl: "w-12 h-12",
  "2xl": "w-16 h-16",
  "3xl": "w-24 h-24",
};

export const speedClasses: Record<LoaderSpeed, string> = {
  slow: "animate-spin-bezier-slow",
  medium: "animate-spin-bezier-medium",
  fast: "animate-spin-bezier-fast",
};

export const textSizeClasses: Record<LoaderSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
};

export const Styles = {};
