import { DividerProps } from "@heroui/divider";

import { Color } from "../../../@types/colors";

export interface AtDividerProps extends Omit<DividerProps, "color" | "ref"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
}
