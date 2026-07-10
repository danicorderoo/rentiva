import { Select, SelectItem, SelectSection } from "@heroui/select";
import clsx from "clsx";
import { useState } from "react";
import { MlSelectLabelProps } from "./types";
export * from "./types";

const SelectLabel = ({
  label,
  name,
  required = false,
  helperText,
  error,
  className = "",
  options,
  placeholder,
  ...props
}: MlSelectLabelProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={clsx("flex flex-col gap-2 w-full", className)}>
      <label htmlFor={name} className={`text-sm font-medium text-gray-700 `}>
        {label} {required && <span className="text-light-fbRed1-500">*</span>}
      </label>

      <Select
        id={name}
        name={name}
        placeholder={placeholder}
        isRequired={required}
        onOpenChange={setIsOpen}
        classNames={{
          base: "mb-1 w-full",
          label: `text-sm font-medium text-gray-700 mb-1 `,
          trigger: `bg-white border-light-neutral4 border-[1px] focus:bg-light-neutral4 focus:bg-white`,
          value: "text-light-neutral4",
          selectorIcon: "text-gray-500",
          description: "text-xs text-gray-500 mt-1",
        }}
        {...props}
      >
        <SelectSection
          classNames={{
            heading: "text-sm font-medium text-gray-700",
            divider: "text-gray-300",
            base: "text-sm font-medium text-gray-700 w-full bg-white cursor-pointer",
            group: "text-sm font-medium text-gray-700 p-2 cursor-pointer",
          }}
        >
          {options.map((option) => (
            <SelectItem key={option.key} className="p-2">
              {option.label}
            </SelectItem>
          ))}
        </SelectSection>
      </Select>

      {error && <p className="text-sm text-light-fbRed1-500">{error}</p>}
      {helperText && !error && (
        <p className="text-sm text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export default SelectLabel;
