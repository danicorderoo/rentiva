import { Slider } from "@heroui/slider";
import "~/tailwind.css";
import { Compound } from "../../utils/Compound";
import { Variants } from "./styles";
import { AtSliderProps } from "./types";
export * from "./types";

const AtSliderBase = (props: AtSliderProps) => {
  const { color = "blue4", classNames, ...restProps } = props;

  const colorClasses = {
    filler: `bg-light-${color} dark:bg-light-${color}`,
    thumb: `bg-light-${color} dark:bg-light-${color}`,
  };

  const mergedClassNames = {
    ...classNames,
    filler: [classNames?.filler, colorClasses.filler].filter(Boolean).join(" "),
    thumb: [classNames?.thumb, colorClasses.thumb].filter(Boolean).join(" "),
  };

  return <Slider {...restProps} classNames={mergedClassNames} />;
};

const AtSlider = Compound(AtSliderBase, Variants);

export default AtSlider;
