import { ChipProps } from "@heroui/chip";

import { Color } from "../../../@types/colors";

export interface AtChipProps extends Omit<ChipProps, "color" | "ref"> {
  color?: `${Color}`;
  variant?:
    | "bordered"
    | "light"
    | "flat"
    | "faded"
    | "shadow"
    | "dot"
    | "solid";
  radius?: "none" | "sm" | "md" | "lg" | "full";
  size?: "sm" | "md" | "lg";
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
}
