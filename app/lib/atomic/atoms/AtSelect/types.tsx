/* eslint-disable prettier/prettier */
import { SelectItemProps, SelectProps } from "@heroui/select";

import { Color } from "../../../@types";

export interface AtSelectProps extends Omit<SelectProps, "color" | "ref" | "children"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>>;
  options?: (SelectItemProps & { label: string })[];
  children?: SelectProps['children'];
}
