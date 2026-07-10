import { Button } from "@heroui/button";
import { extendVariants } from "@heroui/system";

import "~/tailwind.css";

import { Compound } from "../../utils/Compound";
import { ButtonTheme } from "./theme";

import { AtButtonProps } from "./types";
import { Styles } from "./styles";
import AtTypographic, { AtTypographicProps } from "../AtTypographic";
import AtIcon from "../AtIcon";
export * from "./types";

const VariantButton = extendVariants(Button, {
  variants: {
    color: ButtonTheme,
  },
});

const TypographicSourceColor: Record<
  NonNullable<AtButtonProps["variant"]>,
  AtTypographicProps["colorSource"]
> = {
  bordered: "color",
  solid: "text-color",
  light: "text-color",
  flat: "text-color",
  faded: "text-color",
  shadow: "text-color",
  ghost: "text-color",
};

const variantClassName: Record<
  Exclude<AtButtonProps["variant"], undefined>,
  string
> = {
  solid:
    "bg-light-{color} text-textLight-{color} dark:bg-light-{color} dark:text-textDark-{color}",
  bordered:
    "rounded-lg border-solid bg-transparent border-light-{color} text-textLight-{color} hover:bg-light-{color} hover:text-textDark-{color} dark:hover:bg-light-{color} dark:bg-light-{color} dark:text-textDark-{color} dark:hover:text-textDark-{color}",
  light:
    "bg-light-{color}/20 bg-transparent p-0 border-none text-sm hover:underline font-semibold  text-light-{color} hover:bg-light-{color}/30 dark:bg-light-{color}/30 dark:text-textDark-{color} dark:hover:bg-light-{color}/40",
  flat: "bg-transparent text-light-{color} hover:bg-light-{color}/10 dark:hover:bg-light-{color}/20",
  faded:
    "bg-light-{color}/10 text-textLight-{color} hover:bg-light-{color}/20 dark:bg-light-{color}/20 dark:text-textDark-{color} dark:hover:bg-light-{color}/30",
  shadow:
    "bg-light-{color} text-textLight-{color} shadow-md shadow-light-{color} dark:bg-light-{color} dark:text-textDark-{color} dark:shadow-light-{color}",
  ghost:
    "bg-transparent text-textLight-{color} hover:bg-light-{color}/10 border border-transparent dark:hover:bg-light-{color}/20",
} as const;

const AtButton = (props: AtButtonProps) => {
  const extraClassName =
    props.variant && variantClassName[props.variant]
      ? variantClassName[props.variant].replace(/{color}/gi, props.color ?? "")
      : "";

  return (
    <VariantButton
      {...props}
      className={[extraClassName, props.className].filter(Boolean).join(" ")}
    >
      {props.children}
      {props?.title && (
        <AtTypographic
          level="p"
          color={props.color}
          colorSource={TypographicSourceColor[props.variant ?? "solid"]}
          className="text-md"
        >
          {props.title}
        </AtTypographic>
      )}
      {props.isIconOnly && <AtIcon {...props.icon} />}
    </VariantButton>
  );
};

export default Compound(AtButton, Styles);
