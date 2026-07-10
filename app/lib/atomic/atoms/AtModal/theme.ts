import { Color, TextColorHex, TextColorHexDark, TransparencyColorHoverTransparent } from "../../../@types";

// Precalculamos todas las combinaciones posibles una sola vez
const ModalThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    const colorHex = TextColorHex[color as keyof typeof TextColorHex];
    const colorHexDark = TextColorHexDark[color as keyof typeof TextColorHexDark];
    const transparentHex = TransparencyColorHoverTransparent[color as keyof typeof TransparencyColorHoverTransparent];

    acc[color] = {
      backdrop: `bg-${colorHex} dark:bg-${colorHexDark} ${transparentHex}`,
      base: `bg-${colorHex} dark:bg-${colorHexDark} text-textLight-foreground dark:text-textDark-foreground`,
      header: `bg-${colorHex} dark:bg-${colorHexDark} text-textLight-${color} dark:text-textDark-${color}`,
      body: `text-textLight-foreground dark:text-textDark-foreground`,
      footer: `bg-${colorHex} dark:bg-${colorHexDark} text-textLight-${color} dark:text-textDark-${color}`,
      closeButton: `text-textLight-${color} dark:text-textDark-${color}`,
      wrapper: `wrapper-${colorHex}`,
    };

    return acc;
  },
  {} as Record<`${Color}`, 
  {
    backdrop: string,
        base: string,
        header: string,
        body: string,
        footer: string,
        closeButton: string,
        wrapper: string,
  }
  >,
);

export const ModalTheme = ModalThemeMap;
