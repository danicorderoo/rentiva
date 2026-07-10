/**
 * Campo de código postal con validación contra la API de CPs de México.
 *
 * Reemplaza al input de texto `zip`. Al ingresar 5 dígitos consulta la API y,
 * mediante `usePostalCode`, autocompleta estado y municipio (demarcación) y
 * deja disponibles las colonias para el campo de colonia.
 *
 * Se usa como input de tipo `component` en OrForm.
 */

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { AtInput, AtTypographic } from "~/lib/atomic";
import { usePostalCode } from "~/hooks/usePostalCode";

interface PostalCodeFieldProps {
  form: UseFormReturn<any>;
  /** Nombre del campo de CP (inyectado por OrForm). */
  fieldName: string;
  isInvalid?: boolean;
  /** Clave única del grupo de dirección. */
  groupKey: string;
  stateFieldName: string;
  municipalityFieldName: string;
  neighborFieldName: string;
  variant?: "flat" | "bordered" | "faded" | "underlined";
}

const PostalCodeField: React.FC<PostalCodeFieldProps> = ({
  form,
  fieldName,
  isInvalid = false,
  groupKey,
  stateFieldName,
  municipalityFieldName,
  neighborFieldName,
  variant = "bordered",
}) => {
  const entry = usePostalCode({
    form,
    groupKey,
    zipFieldName: fieldName,
    stateFieldName,
    municipalityFieldName,
    neighborFieldName,
  });

  const value = String(form.watch(fieldName) ?? "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Solo dígitos, máximo 5.
    const digits = e.target.value.replace(/\D/g, "").slice(0, 5);
    form.setValue(fieldName, digits, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  // El mensaje de error de un CP inválido lo muestra MlLabeled (regla de
  // validación); aquí solo se reporta el estado de la consulta en curso.
  const isApiInvalid = entry.status === "notFound" || entry.status === "error";

  const renderStatus = () => {
    switch (entry.status) {
      case "loading":
        return (
          <AtTypographic level="span" className="text-gray-500">
            Validando código postal...
          </AtTypographic>
        );
      case "success":
        return (
          <AtTypographic level="span" className="text-green-600">
            {[entry.data?.estado, entry.data?.ciudad]
              .filter(Boolean)
              .join(" · ")}
          </AtTypographic>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-1">
      <AtInput
        type="text"
        inputMode="numeric"
        maxLength={5}
        placeholder="Ej: 03100"
        value={value}
        onChange={handleChange}
        variant={variant}
        isInvalid={isInvalid || isApiInvalid}
      />
      {renderStatus()}
    </div>
  );
};

export default PostalCodeField;
