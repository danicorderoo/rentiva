import type { MlInputCodeProps } from "./types";
import { AtInput } from "../../atoms";
export * from "./types";

const MlInputCode = ({
  code,
  inputRefs,
  handleChange,
  handleKeyDown,
  handlePaste,
  CODE_LENGTH,
}: MlInputCodeProps) => (
  <div className="flex justify-center space-x-2">
    {Array.from({ length: CODE_LENGTH }).map((_, index) => (
      <AtInput
        key={index}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        value={code[index] || ""}
        onChange={(e) => handleChange(index, e.target.value)}
        onKeyDown={(e) => handleKeyDown(index, e)}
        onPaste={index === 0 ? handlePaste : undefined}
        ref={(el) => inputRefs.current && (inputRefs.current[index] = el)}
        classNames={{
          input:
            "text-center text-lg font-medium bg-light-neutral9 border-none outline-none",
          inputWrapper:
            "border-2 border-transparent rounded-md bg-light-neutral9 w-12 h-12 text-center focus-within:border-blue-500",
          innerWrapper: "border-none",
          mainWrapper: "border-none",
        }}
        maxLength={1}
        aria-label={`Dígito ${index + 1} del código de verificación`}
      />
    ))}
  </div>
);

export default MlInputCode;
