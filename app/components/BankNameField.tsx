import { useEffect, useRef } from "react";
import { FieldValues, UseFormReturn } from "react-hook-form";
import { AtInput } from "~/lib/atomic";
import { getBankNameFromCLABE } from "~/utils/banks/bankCatalog";

export interface BankNameFieldProps {
  /** Nombre del campo del banco. Lo inyecta `OrForm` automáticamente. */
  fieldName?: string;
  /** Instancia del formulario. La inyecta `OrForm` automáticamente. */
  form?: UseFormReturn<FieldValues>;
  isInvalid?: boolean;
  /** Ruta del campo CLABE hermano del que se deriva el banco. */
  clabeField: string;
  placeholder?: string;
  variant?: "bordered" | "flat" | "faded" | "underlined";
}

/**
 * Campo de banco que se autocompleta a partir de la CLABE.
 *
 * Observa el campo CLABE hermano y, en cuanto hay código de institución
 * (primeros 3 dígitos), escribe el nombre del banco en su propio campo y lo
 * mantiene de solo lectura: la CLABE es la fuente de verdad.
 *
 * Caso "Otro": si el código de institución no está en el catálogo, el campo
 * se desbloquea como input de texto para que el usuario escriba el banco al
 * que se deposita la renta.
 */
const BankNameField = ({
  fieldName,
  form,
  isInvalid,
  clabeField,
  placeholder = "Se completa con la CLABE",
  variant = "bordered",
}: BankNameFieldProps) => {
  const clabe = form?.watch(clabeField) as string | undefined;
  const value = (form && fieldName ? form.watch(fieldName) : "") as string;

  const digits = String(clabe ?? "").replace(/\D/g, "");
  const resolvedBank =
    digits.length >= 3 ? getBankNameFromCLABE(digits) : undefined;
  // "Otro": hay código de institución pero no está en el catálogo
  const isOtherBank = digits.length >= 3 && !resolvedBank;

  // Último valor autocompletado, para distinguirlo de lo escrito a mano
  const lastAutoFilled = useRef<string | null>(null);

  useEffect(() => {
    if (!form || !fieldName) return;
    if (digits.length < 3) return;

    if (resolvedBank) {
      if (form.getValues(fieldName) !== resolvedBank) {
        form.setValue(fieldName, resolvedBank, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }
      lastAutoFilled.current = resolvedBank;
    } else if (
      lastAutoFilled.current &&
      form.getValues(fieldName) === lastAutoFilled.current
    ) {
      // La CLABE cambió a una institución no catalogada: limpiar el valor
      // autocompletado para que el usuario escriba el banco manualmente.
      form.setValue(fieldName, "", {
        shouldValidate: true,
        shouldDirty: true,
      });
      lastAutoFilled.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clabe, fieldName, resolvedBank]);

  return (
    <AtInput
      value={value ?? ""}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
        if (!form || !fieldName || !isOtherBank) return;
        form.setValue(fieldName, e.target.value, {
          shouldValidate: true,
          shouldDirty: true,
        });
      }}
      variant={variant}
      placeholder={
        isOtherBank ? "Escribe el nombre del banco" : placeholder
      }
      isReadOnly={!isOtherBank}
      isInvalid={isInvalid}
    />
  );
};

export default BankNameField;
