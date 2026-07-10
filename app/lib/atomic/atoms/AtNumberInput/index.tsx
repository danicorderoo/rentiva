import { useEffect, useRef } from "react";
import "~/tailwind.css";
import "./styles.css";
import { Compound } from "../../utils/Compound";
import { Variants } from "./styles";
import { AtNumberInputProps } from "./types";
import { ColorHex } from "~/lib/@types";
export * from "./types";

const variantClassName: Record<
  Exclude<AtNumberInputProps["variant"], undefined>,
  string
> = {
  bordered:
    "border rounded-[12px] border-light-neutral6 px-3 py-[6px] bg-transparent ",
  flat: "bg-gray-100 dark:bg-gray-800 px-3 py-2 rounded",
  faded: "bg-gray-200 dark:bg-gray-700 px-3 py-2 rounded",
  underlined:
    "border-b px-1 py-2 focus:border-b-2 focus:outline-none rounded-none",
};

const AtNumberInput = (props: AtNumberInputProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;

    const onFocus = () => {
      if (props.variant === "bordered") {
        // Si hay error, usar color rojo con ring, sino usar el color normal
        if (props.isInvalid) {
          input.style.borderColor = "#ef4444"; // red-500
          input.style.boxShadow = "0 0 0 2px rgba(239, 68, 68, 0.2)"; // ring-red-200
          input.style.outline = "none";
        } else {
          input.style.borderColor = ColorHex[props.color!] ?? "";
          input.style.boxShadow = "";
        }
      }
    };

    const onBlur = () => {
      // Si hay error, mantener el borde rojo pero quitar el ring, sino limpiar
      if (props.isInvalid && props.variant === "bordered") {
        input.style.borderColor = "#ef4444"; // red-500
        input.style.boxShadow = "";
      } else {
        input.style.borderColor = "";
        input.style.boxShadow = "";
      }
    };

    // Aplicar color de error inmediatamente si isInvalid es true
    if (props.isInvalid && props.variant === "bordered") {
      input.style.borderColor = "#ef4444"; // red-500
    }

    input.addEventListener("focus", onFocus);
    input.addEventListener("blur", onBlur);

    return () => {
      input.removeEventListener("focus", onFocus);
      input.removeEventListener("blur", onBlur);
    };
  }, [props.variant, props.color, props.isInvalid]);

  const extraClassName =
    props.variant && variantClassName[props.variant]
      ? variantClassName[props.variant]
      : "";

  // Agregar clases de error si isInvalid es true
  const errorClassName = props.isInvalid
    ? "!border-red-500 border-2 focus:!border-red-500 focus:!ring-3 focus:!ring-red-200 text-red-600 focus:!outline-none"
    : "";

  return (
    <input
      ref={inputRef}
      type="text"
      inputMode={props.numberType === "int" ? "numeric" : "decimal"}
      pattern="\d*"
      value={props.value}
      defaultValue={props.defaultValue}
      placeholder={props.placeholder}
      onChange={(e) => {
        const rawOriginal = e.target.value;
        let raw = rawOriginal;

        // 🟦 INT → solo números
        if (props.numberType === "int") {
          const parsed = raw.replace(/\D/g, "");
          props.onChange?.({
            ...e,
            target: { ...e.target, value: parsed },
          });
          return;
        }

        // 🟧 FLOAT
        if (props.numberType === "float") {
          // permitir solo números y coma
          raw = raw.replace(/[^\d,]/g, "");

          // evitar dos comas
          raw = raw.replace(/,(?=.*,)/g, "");

          const [intPart, decPart] = raw.split(",");

          // ❗ SIN FORMATO DE MILES
          const formattedInt = intPart; // ← así queda 1221212

          const formatted =
            decPart !== undefined ? `${formattedInt},${decPart}` : formattedInt;

          props.onChange?.({
            ...e,
            target: { ...e.target, value: formatted },
          });

          return;
        }

        // fallback
        const parsed = raw.replace(/\D/g, "");
        props.onChange?.({
          ...e,
          target: { ...e.target, value: parsed },
        });
      }}
      className={`
        custom-number-input
        ${extraClassName}
        ${errorClassName}
        ${props.className ?? ""}
      `}
    />
  );
};

export default Compound(AtNumberInput, Variants);
