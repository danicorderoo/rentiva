import { ButtonProps } from "@heroui/button";

import { Color } from "@/@types/colors";
import { AtIconProps } from "../AtIcon/types";

export interface AtButtonProps extends Omit<ButtonProps, "color" | "ref"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
  className?: string;
  icon?: AtIconProps;
}
