/**
 * Componente híbrido para demarcación territorial
 * Maneja tanto SELECT (CDMX) como autocompletado (otros estados)
 * Usa Hero UI para mantener consistencia visual
 */

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { AtSelect } from "~/lib/atomic";
import { TerritorialDivision } from "~/utils/constants/mexicoData";
import TerritorialAutocomplete from "./TerritorialAutocomplete";

interface TerritorialFieldProps {
  form: UseFormReturn<any>;
  fieldName: string;
  isCDMXSelected: boolean;
  territorialOptions: TerritorialDivision[];
  filteredSuggestions: TerritorialDivision[];
  label: string;
  placeholder: string;
  required?: boolean;
  variant?: "bordered" | "flat" | "faded" | "underlined";
  color?: string;
  isInvalid?: boolean;
  disabled?: boolean;
}

export const TerritorialField: React.FC<TerritorialFieldProps> = ({
  form,
  fieldName,
  isCDMXSelected,
  territorialOptions,
  filteredSuggestions,
  label,
  placeholder,
  required = false,
  variant = "bordered",
  color = "blue4",
  isInvalid = false,
  disabled = false,
}) => {
  if (isCDMXSelected) {
    // Renderizar SELECT de Hero UI para CDMX
    return (
      <div className="w-full">
        <AtSelect
          variant={variant}
          isRequired={required}
          isDisabled={disabled}
          errorMessage={form.formState.errors[fieldName]?.message as string}
          isInvalid={isInvalid || !!form.formState.errors[fieldName]}
          value={form.watch(fieldName) || ""}
          onChange={async (selectedValue) => {
            form.setValue(fieldName, String(selectedValue), {
              shouldValidate: true,
              shouldDirty: true,
              shouldTouch: true,
            });

            // Forzar re-validación después de un pequeño delay
            setTimeout(async () => {
              await form.trigger(fieldName);
            }, 100);
          }}
          options={territorialOptions}
        />
      </div>
    );
  }

  // Renderizar autocompletado para otros estados
  return (
    <TerritorialAutocomplete
      form={form}
      fieldName={fieldName}
      suggestions={filteredSuggestions}
      required={required}
      isInvalid={isInvalid}
      disabled={disabled}
    />
  );
};

export default TerritorialField;
