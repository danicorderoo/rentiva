import { RadioGroup } from "@heroui/radio";
import AtRadio from "../../atoms/AtRadio";
import { MlRadioGroupProps } from "./types";
export * from "./types";

const MlRadioGroup = (props: MlRadioGroupProps) => {
  const { options, columns, value, onChange, ...restProps } = props;

  const handleChange = (val: string) => {
    if (val === "true") onChange?.(true);
    else if (val === "false") onChange?.(false);
    else onChange?.(val);
  };

  const gridColsClass = columns ? `grid-cols-${columns}` : "";

  return (
    <RadioGroup
      value={value != null ? String(value) : undefined}
      onValueChange={handleChange}
      {...restProps}
      color={undefined}
    >
      <div
        className={`${
          columns ? "w-full gap-4 grid" : "flex gap-4"
        } ${gridColsClass}`}
      >
        {options?.map((option, i) => (
          <AtRadio
            key={i}
            value={String(option.value)}
            label={option.label}
            color={option.color ?? props.color}
          />
        ))}
      </div>
    </RadioGroup>
  );
};

export default MlRadioGroup;
