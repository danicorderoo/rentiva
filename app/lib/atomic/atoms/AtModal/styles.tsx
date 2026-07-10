import { AtModalProps } from "./types";

const Glow: AtModalProps = {
  className: "shadow-[0_0_0_4px_rgba(255,255,255,0.3)] ring-2 ring-primary",
  children: <></>
};

const SquareBordered: AtModalProps = {
  radius: "none",
  className: "border border-gray-400",
  children: <></>
};

export const Variants = {
  Glow,
  SquareBordered,
};