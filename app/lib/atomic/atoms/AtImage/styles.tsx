import { AtImageProps } from "./types";

const Glow: AtImageProps = {
  className: "shadow-[0_0_0_4px_rgba(255,255,255,0.3)] ring-2 ring-primary",
  radius: "full",
};

const SquareBordered: AtImageProps = {
  radius: "none",
  className: "border border-gray-400",
};

export const Variants = {
  Glow,
  SquareBordered,
};