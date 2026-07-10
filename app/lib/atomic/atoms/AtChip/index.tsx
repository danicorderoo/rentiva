import { Chip } from "@heroui/chip";

import { extendVariants } from "@heroui/system";
import "~/tailwind.css";

import { Compound } from "../../utils/Compound";

import { Variants } from "./styles";
import { ChipTheme } from "./theme";
import { AtChipProps } from "./types";
export * from "./types";

const VariantChip = extendVariants(Chip, {
  variants: {
    color: ChipTheme,
  },
});

const variantClassName: Record<
  Exclude<AtChipProps["variant"], undefined>,
  string
> = {
  bordered:
    "bg-transparent border-light-{color} text-light-{color} hover:bg-light-{color} hover:text-light-{color} dark:hover:bg-light-{color} dark:bg-light-{color} dark:text-light-{color} dark:hover:text-light-{color}",
  light:
    "bg-light-{color}/20 text-light-{color} hover:bg-light-{color}/30 dark:bg-light-{color}/30 dark:text-light-{color} dark:hover:bg-light-{color}/40",
  flat: "bg-transparent text-light-{color} hover:bg-light-{color}/10 dark:hover:bg-light-{color}/20",
  faded:
    "bg-light-{color}/10 text-light-{color} hover:bg-light-{color}/20 dark:bg-light-{color}/20 dark:text-light-{color} dark:hover:bg-light-{color}/30",
  shadow:
    "bg-light-{color} text-white shadow-md hover:shadow-lg dark:bg-light-{color} dark:text-white",
  dot: "bg-light-{color} text-white shadow-md hover:shadow-lg dark:bg-light-{color} dark:text-white",
  solid:
    "bg-light-{color} text-xs text-light-neutral9 dark:bg-light-{color} dark:text-textDark-{color}",
} as const;

const AtChip = (props: AtChipProps) => {
  const extraClassName =
    props.variant && variantClassName[props.variant]
      ? variantClassName[props.variant].replace(/{color}/gi, props.color ?? "")
      : props.className;

  return (
    <VariantChip {...props} className={extraClassName}>
      {props.children ?? props.title}
    </VariantChip>
  );
};

export default Compound(AtChip, Variants);
