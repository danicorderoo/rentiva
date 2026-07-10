import { FC, useState, useEffect } from "react";
import { VisuallyHidden } from "@react-aria/visually-hidden";
import { SwitchProps, useSwitch } from "@heroui/switch";
import { useTheme } from "@heroui/use-theme";
import clsx from "clsx";
import React from "react";

import { SunFilledIcon, MoonFilledIcon } from "../../assets/icons";

export interface AtThemeSwitchProps extends Omit<SwitchProps, "onChange"> {
  lightIcon?: React.ReactNode;
  darkIcon?: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

const ThemeSwitch: FC<AtThemeSwitchProps> = ({
  lightIcon = <SunFilledIcon />,
  darkIcon = <MoonFilledIcon />,
  size = "md",
  className,
  ...props
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  const iconSize = {
    sm: 16,
    md: 20,
    lg: 24,
  }[size];

  const switchSize = {
    sm: "w-11 h-6",
    md: "w-14 h-7",
    lg: "w-16 h-8",
  }[size];

  const {
    Component,
    slots,
    isSelected,
    getBaseProps,
    getInputProps,
    getWrapperProps,
  } = useSwitch({
    ...props,
    isSelected: theme === "dark",
    onChange: () => setTheme(theme === "light" ? "dark" : "light"),
    "aria-label":
      theme === "light" ? "Switch to dark mode" : "Switch to light mode",
  });

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return <div className={switchSize} />;
  }

  return (
    <Component
      {...getBaseProps({
        className: clsx(
          "inline-flex relative items-center rounded-full cursor-pointer",
          switchSize,
          "transition-all duration-300 ease-in-out",
          "bg-gradient-to-r from-amber-400 to-amber-500", // Fondo amarillo/naranja para light
          "dark:bg-gradient-to-r dark:from-blue-600 dark:to-indigo-700", // Fondo azul/índigo para dark
          "focus:outline-none focus:ring-2 focus:ring-primary-500",
          className
        ),
      })}
    >
      <VisuallyHidden>
        <input {...getInputProps()} />
      </VisuallyHidden>
      <span
        className={clsx(
          "absolute flex justify-center items-center",
          "rounded-full shadow-lg transform transition-all duration-300 ease-in-out",
          "bg-white dark:bg-light-neutral8",
          "flex items-center justify-center",
          "border-2 border-transparent",
          "group-hover:border-amber-200 dark:group-hover:border-blue-200",
          size === "sm" ? "w-5 h-5" : size === "md" ? "w-6 h-6" : "w-7 h-7",
          isSelected
            ? size === "sm"
              ? "translate-x-6"
              : size === "md"
              ? "translate-x-8"
              : "translate-x-9"
            : "translate-x-1"
        )}
      >
        {isSelected
          ? React.cloneElement(lightIcon as React.ReactElement, {
              size: iconSize,
              className: "text-yellow-500", // Amarillo vibrante para el sol
            })
          : React.cloneElement(darkIcon as React.ReactElement, {
              size: iconSize,
              className: "text-blue-400", // Azul claro para la luna
            })}
      </span>
    </Component>
  );
};

export default ThemeSwitch;
