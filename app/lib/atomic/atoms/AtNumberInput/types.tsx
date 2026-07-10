import { NumberInputProps } from "@heroui/number-input";

import { Color } from "../../../@types";

export interface AtNumberInputProps
  extends Omit<NumberInputProps, "color" | "ref"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<
    React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>
  >;
  numberType: "int" | "float";
}
