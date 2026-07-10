import React, { useMemo } from "react";
import { AtTypographicProps } from "./types";
export * from "./types";

const TextColor = (
  source: AtTypographicProps["colorSource"],
  color: AtTypographicProps["color"]
) => {
  if (source === "color") {
    return `text-light-${color} dark:text-light-${color}`;
  } else if (source === "text-color") {
    return `text-light-${color} dark:text-light-${color}`;
  }
};

/**
 * Estilos por nivel.
 * - Títulos (h1–h6) y subtitle-1 → `font-heading` (Fraunces, serif).
 * - Cuerpo (p, span, text-*, button-1) → `font-sans` (Plus Jakarta Sans).
 */
const LEVEL_STYLES: Record<
  NonNullable<AtTypographicProps["level"]>,
  { tag: keyof JSX.IntrinsicElements; className: string }
> = {
  h1: { tag: "h1", className: "font-heading text-3xl font-bold" },
  h2: { tag: "h2", className: "font-heading text-2xl font-bold" },
  h3: { tag: "h3", className: "font-heading text-2xl font-bold" },
  h4: { tag: "h4", className: "font-heading text-xl font-bold" },
  h5: { tag: "h5", className: "font-heading text-lg font-bold" },
  h6: { tag: "h6", className: "font-heading text-base font-bold" },
  p: { tag: "p", className: "font-sans text-base font-normal" },
  span: { tag: "span", className: "font-sans text-base font-normal" },
  "subtitle-1": {
    tag: "span",
    className: "font-heading text-base font-bold",
  },
  "text-1": { tag: "span", className: "font-sans text-sm font-normal" },
  "text-1-semibold": {
    tag: "span",
    className: "font-sans text-sm font-semibold",
  },
  "button-1": { tag: "span", className: "font-sans text-sm font-semibold" },
};

const AtTypographic: React.FC<AtTypographicProps> = ({
  level = "p",
  colorSource = "text-color",
  color = "sova",
  ...props
}) => {
  const { tag, className: baseClassName } = LEVEL_STYLES[level] ?? LEVEL_STYLES.p;

  const className = useMemo(() => {
    return `${baseClassName} ${TextColor(colorSource, color)} ${
      props.className ?? ""
    }`.trim();
  }, [baseClassName, props.className, colorSource, color]);

  return React.createElement(
    tag,
    { ...props, className },
    props.title ?? props.children
  );
};

export default AtTypographic;
