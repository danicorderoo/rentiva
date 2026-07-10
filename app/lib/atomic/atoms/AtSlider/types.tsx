import { SliderProps } from "@heroui/slider";
import { Color } from "../../../@types";

export interface AtSliderProps extends Omit<SliderProps, "color"> {
  color?: `${Color}`;
}
