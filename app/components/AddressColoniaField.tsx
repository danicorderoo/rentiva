/**
 * Campo de colonia: select alimentado por las colonias del código postal.
 *
 * Lee las colonias del store (`usePostalCodeStore`) según el groupKey. Mientras
 * no haya un CP válido el select está deshabilitado. El usuario debe elegir una
 * de las colonias devueltas por la API (sin texto libre).
 *
 * Se usa como input de tipo `component` en OrForm.
 */

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { AtSelect } from "~/lib/atomic";
import { usePostalCodeEntry } from "~/store/postalCodeStore";

interface AddressColoniaFieldProps {
  form: UseFormReturn<any>;
  /** Nombre del campo de colonia (inyectado por OrForm). */
  fieldName: string;
  isInvalid?: boolean;
  /** Clave única del grupo de dirección. */
  groupKey: string;
  variant?: "flat" | "bordered" | "faded" | "underlined";
}

const AddressColoniaField: React.FC<AddressColoniaFieldProps> = ({
  form,
  fieldName,
  isInvalid = false,
  groupKey,
  variant = "bordered",
}) => {
  const entry = usePostalCodeEntry(groupKey);
  const value = String(form.watch(fieldName) ?? "");

  const colonias =
    entry.status === "success" ? entry.data?.colonias ?? [] : [];
  const options = colonias.map((colonia) => ({
    value: colonia,
    label: colonia,
  }));

  const isDisabled = colonias.length === 0;

  return (
    <AtSelect
      options={options}
      value={value}
      onChange={(selected: unknown) => {
        form.setValue(fieldName, selected ? String(selected) : "", {
          shouldValidate: true,
          shouldDirty: true,
          shouldTouch: true,
        });
      }}
      placeholder={
        isDisabled
          ? "Ingrese un código postal válido"
          : "Seleccione una colonia"
      }
      variant={variant}
      isDisabled={isDisabled}
      isInvalid={isInvalid}
    />
  );
};

export default AddressColoniaField;
