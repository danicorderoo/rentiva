import { ColorHex, ColorHexDark } from '../../@types';

export const injectColor = (props: Record<string, any>, theme: string) => {
  const color = props?.color;
  const colorHex = theme === 'dark' ? ColorHexDark : ColorHex;
  const colorValue =
    colorHex[color as keyof typeof ColorHex] ||
    colorHex[color as keyof typeof ColorHexDark];

  return {
    ...props,
    style: {
      ...props.style,
      backgroundColor: colorValue,
    },
  };
};
