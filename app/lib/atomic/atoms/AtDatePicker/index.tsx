import { DatePicker } from "@heroui/date-picker";

import { extendVariants } from "@heroui/system";
import "~/tailwind.css";

import { Compound } from "../../utils/Compound";

import { Variants } from "./styles";
import { DatePickerTheme } from "./theme";
import { AtDatePickerProps } from "./types";
export * from "./types";
import "./styles.css";

const VariantDatePicker = extendVariants(DatePicker, {
  variants: {
    color: DatePickerTheme,
  },
});

const AtDatePicker = (props: AtDatePickerProps) => {
  return (
    <VariantDatePicker
      className={`custom-date-input ${props.className}`}
      {...props}
    />
  );
};

export default Compound(AtDatePicker, Variants);
