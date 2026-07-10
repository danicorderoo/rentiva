import { Color } from "~/lib/@types";

export type LoaderVariant =
  | "spinner"
  | "motion-spinner"
  | "plus-icon"
  | "dots"
  | "pulse"
  | "bounce"
  | "wave"
  | "bars";
export type LoaderSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";
export type LoaderSpeed = "slow" | "medium" | "fast";

export interface AtLoaderProps {
  variant?: LoaderVariant;
  size?: LoaderSize;
  speed?: LoaderSpeed;
  color?: `${Color}`;
  className?: string;
  image?: string;
  text?: string;
  textClassName?: string;
}
