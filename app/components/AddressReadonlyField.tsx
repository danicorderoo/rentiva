/**
 * Campo de solo lectura autocompletado por el código postal.
 *
 * Se usa para Estado y Municipio/Demarcación territorial: su valor lo escribe
 * `usePostalCode` en el formulario tras una consulta exitosa del CP. El usuario
 * no lo edita directamente (cambia el CP para cambiarlo).
 *
 * Se usa como input de tipo `component` en OrForm.
 */

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { AtInput } from "~/lib/atomic";

interface AddressReadonlyFieldProps {
  form: UseFormReturn<any>;
  /** Nombre del campo (inyectado por OrForm). */
  fieldName: string;
  isInvalid?: boolean;
  placeholder?: string;
  variant?: "flat" | "bordered" | "faded" | "underlined";
}

const AddressReadonlyField: React.FC<AddressReadonlyFieldProps> = ({
  form,
  fieldName,
  isInvalid = false,
  placeholder = "Se completa con el código postal",
  variant = "bordered",
}) => {
  const value = String(form.watch(fieldName) ?? "");

  return (
    <AtInput
      type="text"
      value={value}
      placeholder={placeholder}
      variant={variant}
      isReadOnly
      isDisabled
      isInvalid={isInvalid}
    />
  );
};

export default AddressReadonlyField;
