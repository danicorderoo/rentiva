import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import clsx from "clsx";
import { useState } from "react";

import { AtInput, AtTooltip } from "@/atomic/atoms";
import { MlInputLabelProps } from "./types";
export * from "./types";

const InputLabel = ({
  label,
  name,
  required = false,
  type,
  helperText,
  error,
  className = "",
  tooltip,
  errorMessage,
  ...props
}: MlInputLabelProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputClasses = clsx(
    "transition-colors duration-200",
    {
      "border-danger-500": error,
      "focus:border-primary-500": !error,
    },
    className
  );

  return (
    <div className={clsx("flex flex-col gap-2 w-full", className)}>
      <label
        htmlFor={name}
        className={clsx(
          "text-sm font-medium",
          error ? "text-light-fbRed1" : ""
        )}
      >
        {label} {required && <span className="text-light-fbRed1">*</span>}{" "}
        {tooltip && <AtTooltip {...tooltip} />}
      </label>

      <AtInput
        classNames={{
          base: "mb-4 rounded-[8px]", // Contenedor principal con border-radius de 8px
          inputWrapper: `
      bg-white 
      border-light-neutral4 
      border-[1px] 
      focus:bg-light-neutral4
      rounded-[8px] // Añade border-radius de 8px al wrapper
      overflow-hidden // Importante para que los hijos respeten el border-radius
    `,
          input: `
      rounded-[8px] // Añade border-radius de 8px al input
      autofill:text-light-neutral4 
      autofill:shadow-[inset_0_0_0px_1000px_white]
      [-webkit-text-fill-color:#747986]
      [-webkit-box-shadow:0_0_0px_1000px_white_inset]
      ${error && "border-light-fbRed1 text-light-fbRed1"}
      ${inputClasses}
    `,
          errorMessage: "text-light-fbRed1-600",
        }}
        isRequired={required}
        id={name}
        name={name}
        {...props}
        type={type !== "password" ? type : showPassword ? "text" : "password"}
        endContent={
          type === "password" && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="focus:outline-none"
            >
              {showPassword ? (
                <EyeIcon className="text-DeepVioletGray w-6 h-6" />
              ) : (
                <EyeSlashIcon className="text-DeepVioletGray w-6 h-6" />
              )}
            </button>
          )
        }
      />
      {error && (
        <p className="max-w-[435px] text-sm text-light-fbRed1-500 -mt-4">
          {errorMessage}
        </p>
      )}

      {helperText && !error && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default InputLabel;
