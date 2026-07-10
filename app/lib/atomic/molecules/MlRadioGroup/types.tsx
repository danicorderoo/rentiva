import { RadioGroupProps } from "@heroui/radio";
import { AtRadioProps } from "../../atoms/AtRadio";
import { Color } from "~/lib/@types";

export interface MlRadioGroupProps
  extends Omit<RadioGroupProps, "color" | "onChange"> {
  options?: AtRadioProps[];
  color?: `${Color}`;
  columns?: number;
  onChange?: (value: any) => void;
}
