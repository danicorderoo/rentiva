import { AtInput, AtInputRules } from "@/atomic";
import React, { useCallback, useState } from "react";
import { MlValidationInputProps } from "./types";
import { Color, EnumType } from "~/lib/@types";
export * from "./types";

const MlValidationInput: React.FC<MlValidationInputProps> = ({
  value,
  successColor = "green2",
  errorColor = "fbRed3",
  rules,
  containerClassName = "",
  inputWrapperClassName = "",
  label = "",
  required,
  color = "neutral6",
  ...props
}: MlValidationInputProps) => {
  const [inputColor, setInputColor] = useState<EnumType<Color> | undefined>(
    color,
  );

  const handleError = useCallback(
    (v: boolean) => {
      return v ? setInputColor(`${errorColor}`) : setInputColor(color);
    },
    [errorColor, color],
  );

  return (
    <div className={`space-y-2 ${containerClassName}`}>
      <div className={inputWrapperClassName}>
        <label className={"text-sm font-medium "}>
          {label} {required && <span className="text-light-fbRed1">*</span>}
        </label>
        <AtInput
          {...props}
          value={value}
          className={`w-full ${props.className || ""} `}
          variant="bordered"
          color={inputColor}
          type="password"
        />
      </div>

      <AtInputRules
        value={value}
        rules={rules}
        successColor={successColor}
        errorColor={errorColor}
        isError={handleError}
      />
    </div>
  );
};

export default MlValidationInput;
