import { Divider } from "@heroui/divider";
import { extendVariants } from "@heroui/system";
import "~/tailwind.css";

import { Compound } from "../../utils/Compound";

import { Variants } from "./styles";
import { AtDividerProps } from "./types";
import { DividerTheme } from "./theme";
export * from "./types";

const VariantDivider = extendVariants(Divider, {
  variants: {
    color: DividerTheme,
  },
});

const AtDivider = (props: AtDividerProps) => {
  const colorClassName = props.color
    ? `bg-light-${props.color} dark:bg-light-${props.color}`
    : "";

  const combinedClassName = [colorClassName, props.className]
    .filter(Boolean)
    .join(" ");

  return <VariantDivider {...props} className={combinedClassName} />;
};

export default Compound(AtDivider, Variants);
