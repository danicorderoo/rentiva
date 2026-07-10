import { RadioGroup } from "@heroui/radio";
import { useEffect, useState } from "react";
import { AtRadio, AtSlider } from "~/lib/atomic/atoms";
import { MlRangeSliderProps } from "./types";
export * from "./types";

const MlRangeSlider: React.FC<MlRangeSliderProps> = ({
  value,
  onChange,
  minLimit = 0,
  maxLimit = 100,
  step = 1,
  minLabel = "Mínimo",
  maxLabel = "Máximo",
}) => {
  const [isActive, setIsActive] = useState(
    value.min !== null || value.max !== null,
  );
  const [sliderValue, setSliderValue] = useState<[number, number]>([
    value.min ?? minLimit,
    value.max ?? maxLimit,
  ]);

  useEffect(() => {
    if (!isActive) {
      onChange({ min: null, max: null });
    } else {
      onChange({ min: sliderValue[0], max: sliderValue[1] });
    }
  }, [isActive]);

  const handleSliderChange = (newValue: number | number[]) => {
    const rangeValue = Array.isArray(newValue)
      ? newValue
      : [newValue, newValue];
    setSliderValue([rangeValue[0], rangeValue[1]]);
    if (isActive) {
      onChange({ min: rangeValue[0], max: rangeValue[1] });
    }
  };

  const handleRadioChange = (selectedValue: string) => {
    const active = selectedValue === "range";
    setIsActive(active);
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Radio Group */}
      <RadioGroup
        value={isActive ? "range" : "all"}
        onValueChange={handleRadioChange}
      >
        <AtRadio value="all">Todas</AtRadio>
        <AtRadio value="range">Rango personalizado</AtRadio>
      </RadioGroup>

      <div className="flex flex-col gap-3 mr-4 pt-2">
        <AtSlider
          color="blue4"
          step={step}
          minValue={minLimit}
          maxValue={maxLimit}
          value={sliderValue}
          onChange={handleSliderChange}
          className="w-full"
          classNames={{
            base: "gap-3",
            track: "h-1 bg-light-neutral7",
            filler: "h-1 bg-light-blue4",
            thumb: "w-5 h-5 bg-light-blue4",
          }}
        />

        {/* Min/Max Labels */}
        <div className="flex justify-between items-center text-light-neutral4 text-xs">
          <span>
            {minLabel}: {sliderValue[0]}
          </span>
          <span>
            {maxLabel}: {sliderValue[1]}
          </span>
        </div>
      </div>
    </div>
  );
};

export default MlRangeSlider;
