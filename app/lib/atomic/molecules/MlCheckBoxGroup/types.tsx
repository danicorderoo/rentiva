import { CheckboxGroupProps } from "@heroui/checkbox";
import { AtCheckBoxProps } from "../../atoms";

export interface MlCheckBoxGroupProps extends CheckboxGroupProps {
  options?: AtCheckBoxProps[];
  columns?: number;
}
