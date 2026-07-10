import { useState, useEffect } from "react";
import { useDebounce } from "@uidotdev/usehooks";
import { AtInput } from "~/lib/atomic/atoms";

interface InputField {
  label: string;
  key: string;
  placeholder?: string;
}

interface InputFilterProps {
  value: Record<string, string>;
  onChange: (value: Record<string, string>) => void;
  inputFields: InputField[];
}

const InputFilter = ({ value, onChange, inputFields }: InputFilterProps) => {
  const [localValue, setLocalValue] = useState<Record<string, string>>(value);
  const debouncedValue = useDebounce(localValue, 500);

  // Update local value when external value changes
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  // Trigger onChange when debounced value changes
  useEffect(() => {
    if (JSON.stringify(debouncedValue) !== JSON.stringify(value)) {
      onChange(debouncedValue);
    }
  }, [debouncedValue]);

  const handleInputChange = (
    key: string,
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    e.stopPropagation();
    setLocalValue({
      ...localValue,
      [key]: e.target.value,
    });
  };

  return (
    <div
      className="flex flex-col gap-4 w-full"
      onClick={(e) => e.stopPropagation()}
    >
      {inputFields.map((field) => (
        <div key={field.key} className="flex flex-col gap-2 w-full">
          <AtInput
            label={field.label}
            id={field.key}
            variant="bordered"
            name={field.key}
            type="text"
            value={localValue[field.key] || ""}
            onChange={(e) => handleInputChange(field.key, e)}
            placeholder={field.placeholder}
            classNames={{
              base: "rounded-[8px]",
              inputWrapper: `
                bg-white 
                border-light-neutral4 
                border-[1px] 
                focus:bg-light-neutral4
                rounded-[8px]
                overflow-hidden
              `,
              input: `
                rounded-[8px]
                autofill:text-light-neutral4 
                autofill:shadow-[inset_0_0_0px_1000px_white]
                [-webkit-text-fill-color:#747986]
                [-webkit-box-shadow:0_0_0px_1000px_white_inset]
              `,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default InputFilter;
