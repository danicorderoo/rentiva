import { AvatarProps } from "@heroui/avatar";

const Glow: Partial<AvatarProps> = {
  className: "shadow-[0_0_0_4px_rgba(255,255,255,0.3)] ring-2 ring-primary",
  isBordered: true,
  radius: "full",
};

const SquareBordered: Partial<AvatarProps> = {
  radius: "none",
  isBordered: true,
  className: "border border-gray-400",
};

export const Variants = {
  Glow,
  SquareBordered,
};
