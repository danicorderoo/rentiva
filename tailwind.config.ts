import { heroui } from "@heroui/theme";
import type { Config } from "tailwindcss";
import {
  ColorHexDark,
  ColorHex,
  ColorHoverDarkSolid,
  ColorHoverSolid,
  SafeList,
  TextColorHex,
  TextColorHexDark,
} from "./app/lib/@types";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/components/(avatar|badge|breadcrumbs|button|card|checkbox|chip|date-picker|drawer|dropdown|input|modal|navbar|radio|scroll-shadow|select|toggle|tabs|popover|ripple|spinner|form|calendar|date-input|menu|divider|listbox).js",
  ],
  safelist: [...SafeList],
  theme: {
    extend: {
      animation: {
        "slow-ping": "ping 2s cubic-bezier(0, 0, 0.2, 1) infinite",
        "spin-bezier-fast":
          "spin-bezier 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite",
        "spin-bezier-medium":
          "spin-bezier 1.2s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite",
        "spin-bezier-slow":
          "spin-bezier 2s cubic-bezier(0.68, -0.55, 0.27, 1.55) infinite",
      },
      keyframes: {
        "spin-bezier": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      fontFamily: {
        sans: [
          "Plus Jakarta Sans",
          "Open Sans",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
          "Segoe UI Symbol",
          "Noto Color Emoji",
        ],
        heading: [
          "Fraunces",
          "ui-serif",
          "Georgia",
          "Cambria",
          "Times New Roman",
          "serif",
        ],
      },
      colors: {
        light: ColorHex,
        dark: ColorHexDark,
        hoverDark: ColorHoverDarkSolid,
        hoverLight: ColorHoverSolid,
        textLight: TextColorHex,
        textDark: TextColorHexDark,
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      // addCommonColors: true,
      themes: {
        light: ColorHex as Record<string, string>,
        dark: ColorHexDark as Record<string, string>,
        hoverDark: ColorHoverDarkSolid as Record<string, string>,
        hoverLight: ColorHoverSolid as Record<string, string>,
        textLight: TextColorHex as Record<string, string>,
        textDark: TextColorHexDark as Record<string, string>,
      },
    }),
  ],
} satisfies Config;
