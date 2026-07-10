/**
 * Componente de autocompletado para demarcación territorial
 * Ahora usa el componente genérico AutocompleteField
 */

import React from "react";
import { UseFormReturn } from "react-hook-form";
import AutocompleteField from "./AutocompleteField";
import { TerritorialDivision } from "~/utils/constants/mexicoData";

interface TerritorialAutocompleteProps {
  form: UseFormReturn<any>;
  fieldName: string;
  suggestions: TerritorialDivision[];
  placeholder?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  isInvalid?: boolean;
}

export const TerritorialAutocomplete: React.FC<
  TerritorialAutocompleteProps
> = ({
  form,
  fieldName,
  suggestions,
  placeholder = "Escriba o seleccione un municipio",
  label = "Demarcación territorial",
  required = false,
  disabled = false,
  isInvalid = false,
}) => {
  return (
    <AutocompleteField
      form={form}
      fieldName={fieldName}
      suggestions={suggestions}
      placeholder={placeholder}
      label={label}
      required={required}
      disabled={disabled}
      isInvalid={isInvalid}
      variant="bordered"
    />
  );
};

export default TerritorialAutocomplete;
