import React from "react";
import { Icon } from "@iconify/react";
import { AtIconProps } from "./types";
import * as OutlineIcons from "@heroicons/react/24/outline";
import * as SolidIcons from "@heroicons/react/24/solid";
export * from "./types";

const AtIcon: React.FC<AtIconProps> = ({
  name,
  library = "iconify",
  variant = "outline",
  size = 24,
  color = "currentColor",
  className = "",
  style,
  onClick,
  onMouseEnter,
  onMouseLeave,
  fontWeight,
  colorSource = "text-color",
  ...props
}) => {
  const textColorClass =
    colorSource === "text-color"
      ? `text-light-${color} dark:text-light-${color}`
      : `bg-light-${color} dark:bg-light-${color} rounded-md`;

  if (library === "heroicons") {
    // Get the appropriate icon library for Heroicons
    const iconLibrary = variant === "solid" ? SolidIcons : OutlineIcons;

    // Get the specific icon component
    const IconComponent = iconLibrary[name as keyof typeof iconLibrary];

    if (!IconComponent) {
      return null;
    }

    return (
      <IconComponent
        width={size}
        height={size}
        className={`icon ${className} ${textColorClass}`}
        style={{
          display: "inline-block",
          flexShrink: 0,
          fontWeight,
          ...style,
        }}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        {...props}
      />
    );
  }

  // Handle Iconify icons
  if (library === "iconify") {
    return (
      <Icon
        name={name}
        icon={name}
        width={size}
        height={size}
        color={color}
        className={`icon ${className} ${textColorClass} ${className}`}
        style={{
          display: "inline-block",
          flexShrink: 0,
          fontWeight,
          ...style,
        }}
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        {...props}
      />
    );
  }

  return null;
};

export default AtIcon;
