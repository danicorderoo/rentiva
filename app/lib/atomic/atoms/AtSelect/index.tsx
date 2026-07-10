import { Select, SelectItem } from "@heroui/select";
import { extendVariants } from "@heroui/system";
import "~/tailwind.css";
import { Compound } from "../../utils/Compound";
import { Variants } from "./styles";
import { SelectTheme } from "./theme";
import { AtSelectProps } from "./types";
export * from "./types";

const VariantSelect = extendVariants(Select, {
  variants: {
    color: SelectTheme,
  },
});

const AtSelect = (props: AtSelectProps) => {
  const { value, onChange, options, children, ...rest } = props;

  const selectedKeys =
    value !== undefined && value !== null && value !== ""
      ? [String(value)]
      : [];

  return (
    <VariantSelect
      {...rest}
      selectedKeys={selectedKeys}
      onSelectionChange={(keys) => {
        const selected = Array.from(keys)[0];
        onChange?.(selected);
      }}
      className="bg-light-neutral9"
    >
      {children ||
        options?.map((option) => (
          <SelectItem key={String(option.value)}>{option.label}</SelectItem>
        ))}
    </VariantSelect>
  );
};

export default Compound(AtSelect, Variants);
