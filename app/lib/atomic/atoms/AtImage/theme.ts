import { Color, TextColorHex, TextColorHexDark } from "../../../@types";

// Precalculamos todas las combinaciones posibles una sola vez
const ImageThemeMap = Object.values(Color).reduce(
  (acc, color) => {
    const colorHex = TextColorHex[color as keyof typeof TextColorHex];
    const colorHexDark = TextColorHexDark[color as keyof typeof TextColorHexDark];
    acc[color] = {
      blurredImg: `blurred-${colorHex}`,
      img: colorHex,
      wrapper: `wrapper-${colorHex}`,
      zoomedWrapper: `zoomed-wrapper-${colorHexDark}`,
    };
    return acc;
  },
  {} as Record<`${Color}`, 
  {
    blurredImg: string,
        img: string,
        wrapper: string,
        zoomedWrapper: string,
  }
  >,
);

export const ImageTheme = ImageThemeMap;
