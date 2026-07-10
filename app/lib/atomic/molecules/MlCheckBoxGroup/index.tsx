import { CheckboxGroup } from "@heroui/checkbox";
import { AtCheckBox } from "../../atoms";
import { MlCheckBoxGroupProps } from "./types";
export * from "./types";

const MlCheckboxGroup = (props: MlCheckBoxGroupProps) => {
  const { options, columns, ...restProps } = props;
  const gridColsClass = columns ? `grid-cols-${columns}` : "";

  return (
    <CheckboxGroup {...restProps}>
      <div className={`w-full gap-4 grid ${gridColsClass}`}>
        {options?.map((option) => (
          <AtCheckBox key={option.key} {...option} />
        ))}
      </div>
    </CheckboxGroup>
  );
};

export default MlCheckboxGroup;
