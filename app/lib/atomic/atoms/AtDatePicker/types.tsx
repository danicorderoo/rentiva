import { DatePickerProps } from "@heroui/date-picker";
import { Color } from "../../../@types";

export interface AtDatePickerProps extends Omit<DatePickerProps, "color" | "ref" | "children"> {
  color?: `${Color}`;
  ref?: React.LegacyRef<React.ReactElement<unknown, string | React.JSXElementConstructor<unknown>>>;
}
