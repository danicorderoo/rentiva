import { InputProps } from "@heroui/input";

import { Color } from "../../../@types";

export interface AtInputProps extends Omit<InputProps, "color" | "ref"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>>;
}
