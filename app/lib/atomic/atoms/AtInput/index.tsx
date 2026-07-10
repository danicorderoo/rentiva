import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline";
import { Input } from "@heroui/input";
import { extendVariants } from "@heroui/system";
import { forwardRef, useEffect, useRef, useState } from "react";
import "~/tailwind.css";
import { Compound } from "../../utils/Compound";
import { Variants } from "./styles";
import { InputTheme } from "./theme";
import { AtInputProps } from "./types";
import "./styles.css";
import { ColorHex } from "~/lib/@types";
export * from "./types";

export const VariantInput = extendVariants(Input, {
  variants: {
    color: InputTheme,
  },
});

const AtInputBase = forwardRef<HTMLInputElement, AtInputProps>((props, ref) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputRef = useRef<HTMLDivElement | null>(null);

  // Callback para capturar el input element del DOM
  const handleBaseRef = (element: HTMLDivElement | null) => {
    inputRef.current = element;

    // Buscar el input HTML dentro del componente y asignarlo al ref externo
    if (element && ref) {
      const inputElement = element.querySelector(
        "input",
      ) as HTMLInputElement | null;
      if (typeof ref === "function") {
        ref(inputElement);
      } else {
        ref.current = inputElement;
      }
    } else if (!element && ref) {
      if (typeof ref === "function") {
        ref(null);
      } else {
        ref.current = null;
      }
    }
  };

  useEffect(() => {
    const target = inputRef.current?.querySelector(
      ":scope>div>div",
    ) as HTMLElement | null;
    if (!target) return;

    const setColor = () => {
      if (props.variant === "bordered") {
        target.style.borderColor = ColorHex[props.color!] ?? "";
      }
    };

    const clearColor = () => {
      target.style.borderColor = "";
    };

    // Solo usar eventos de foco
    const onFocusIn = () => setColor();
    const onFocusOut = () => clearColor();

    target.addEventListener("focusin", onFocusIn);
    target.addEventListener("focusout", onFocusOut);

    // Limpiar estilo al desmontar
    return () => {
      target.removeEventListener("focusin", onFocusIn);
      target.removeEventListener("focusout", onFocusOut);
      clearColor(); // Limpiar cualquier estilo aplicado
    };
  }, [props.variant, props.color]);

  return (
    <VariantInput
      {...props}
      className={`custom-input ${props.className}  outline-none focus:outline-none`}
      type={
        props.type !== "password"
          ? props.type
          : showPassword
          ? "text"
          : "password"
      }
      endContent={
        props.type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="focus:outline-none"
          >
            {showPassword ? (
              <EyeIcon className="w-6 h-6 text-light-none7" />
            ) : (
              <EyeSlashIcon className="w-6 h-6 text-light-none7" />
            )}
          </button>
        )
      }
      baseRef={handleBaseRef}
    />
  );
});

AtInputBase.displayName = "AtInput";

const AtInput = Compound(AtInputBase, Variants);

export default AtInput;
