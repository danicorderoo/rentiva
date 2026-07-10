import {
  AtInput,
  AtInputProps,
  AtTooltip,
  AtTooltipProps,
} from "@/atomic/atoms";
import clsx from "clsx";
import { AtTypographic } from "~/lib/atomic";
interface InputLabelProps extends AtInputProps {
  label: string;
  required?: boolean;
  helperText?: string;
  error?: boolean;
  errorMessage?: string;
  tooltip?: AtTooltipProps;
}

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
}: InputLabelProps) => {
  return (
    <div className={clsx("flex flex-col gap-2 w-full", className)}>
      <label
        htmlFor={name}
        className={clsx(
          "font-medium text-sm",
          error ? "text-light-fbRed1" : "",
        )}
      >
        {label} {required && <AtTypographic level="span" className="text-light-fbRed1">*</AtTypographic>}{" "}
        {tooltip && <AtTooltip {...tooltip} />}
      </label>

      <AtInput
        isRequired={required}
        id={name}
        name={name}
        {...props}
        type={type}
        className="mb-4"
      />
      {error && (
        <AtTypographic level="p" className="-mt-4 max-w-[435px] text-light-fbRed1-500">
          {errorMessage}
        </AtTypographic>
      )}

      {helperText && !error && (
        <AtTypographic level="p" className="mt-1 text-gray-500 dark:text-gray-400">
          {helperText}
        </AtTypographic>
      )}
    </div>
  );
};

export default InputLabel;
