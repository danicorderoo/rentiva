import React, { useEffect, useMemo, useState } from "react";
import "~/tailwind.css";
import { AtInputRulesProps } from "./types";
import AtTypographic from "../AtTypographic";
export * from "./types";

const AtInputRules: React.FC<AtInputRulesProps> = ({
  successColor = "green1",
  errorColor = "fbRed3",
  ...props
}: AtInputRulesProps) => {
  const value = useMemo(() => props.value, [props.value]);
  const validations = useMemo(() => props.rules, [props.rules]);
  const [hasErrors, setHasErrors] = useState(false);

  useEffect(() => {
    const errors = validations
      .map((rule) => rule.validator(value))
      .some((error) => error === false);
    if (props.isError) {
      props.isError(errors);
      setHasErrors(errors);
    }
  }, [props, validations, value]);

  return (
    <div className="w-full max-w-md">
      <div className="flex space-x-1">
        {validations.map((rule, index) => {
          const passed = rule.validator(value);
          return (
            <div
              key={index}
              className={`flex-1 h-1 rounded-full ${
                passed ? `bg-light-${successColor}` : `bg-light-${errorColor}`
              }`}
            />
          );
        })}
      </div>

      <div className="space-y-1 mt-3">
        {hasErrors ? (
          validations.map((rule, index) => (
            <div key={index} className="flex items-center gap-0">
              <AtTypographic
                level="span"
                colorSource="color"
                className={`text-sm`}
                color={
                  validations[index].validator(value)
                    ? successColor
                    : errorColor
                }
                style={{
                  lineHeight: 0.9,
                }}
              >
                {rule.label}
              </AtTypographic>
            </div>
          ))
        ) : (
          <AtTypographic
            level="span"
            className={`text-sm text-light-${successColor}`}
          >
            ¡Excelente! Tu contraseña es segura y cumple con los requisitos
          </AtTypographic>
        )}
      </div>
    </div>
  );
};

export default AtInputRules;
