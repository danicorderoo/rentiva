/**
 * Hook para manejar campos de dirección condicionales
 * Cambia entre SELECT (CDMX) y TEXT (otros estados) para demarcación territorial
 */

import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import {
  isCDMX,
  CDMX_ALCALDIAS,
  VALID_CDMX_ALCALDIAS,
  getMunicipalitySuggestions,
  filterMunicipalities,
  TerritorialDivision,
} from "~/utils/constants/mexicoData";

interface UseConditionalAddressOptions {
  form: UseFormReturn<any>;
  stateFieldName?: string;
  territorialFieldName?: string;
}

export const useConditionalAddress = ({
  form,
  stateFieldName = "data.address.state",
  territorialFieldName = "data.address.territorialUnit",
}: UseConditionalAddressOptions) => {
  const [isCDMXSelected, setIsCDMXSelected] = useState<boolean | undefined>(
    undefined
  );
  const [territorialOptions, setTerritorialOptions] =
    useState<TerritorialDivision[]>(CDMX_ALCALDIAS);
  const [municipalitySuggestions, setMunicipalitySuggestions] = useState<
    TerritorialDivision[]
  >([]);
  const [filteredSuggestions, setFilteredSuggestions] = useState<
    TerritorialDivision[]
  >([]);

  // Observar cambios en el campo de estado
  const selectedState = form.watch(stateFieldName);
  const territorialValue = form.watch(territorialFieldName);

  useEffect(() => {
    const isCurrentlyCDMX = isCDMX(selectedState);

    // Si cambia de CDMX a otro estado o viceversa, limpiar el campo territorial
    // Solo limpiar si ya había un valor previo de isCDMXSelected (no en la primera carga)
    if (isCurrentlyCDMX !== isCDMXSelected && isCDMXSelected !== undefined) {
      const currentValue = form.getValues(territorialFieldName);
      // Solo limpiar si hay un valor actual
      if (currentValue) {
        form.setValue(territorialFieldName, "", {
          shouldValidate: true,
          shouldDirty: true,
        });
      }
    }

    setIsCDMXSelected(isCurrentlyCDMX);

    // Actualizar opciones según el estado
    if (isCurrentlyCDMX) {
      setTerritorialOptions(CDMX_ALCALDIAS);
      setMunicipalitySuggestions([]);
    } else {
      // Para otros estados, obtener municipios sugeridos
      const suggestions = getMunicipalitySuggestions(selectedState);
      setMunicipalitySuggestions(suggestions);
      setTerritorialOptions([]);
    }
  }, [selectedState, form, territorialFieldName, isCDMXSelected]);

  // Filtrar sugerencias basado en el texto ingresado
  useEffect(() => {
    if (!isCDMXSelected && selectedState && territorialValue) {
      const filtered = filterMunicipalities(selectedState, territorialValue);
      setFilteredSuggestions(filtered);
    } else {
      setFilteredSuggestions(municipalitySuggestions);
    }
  }, [
    territorialValue,
    selectedState,
    isCDMXSelected,
    municipalitySuggestions,
  ]);

  // Función para validar demarcación territorial
  const validateTerritorialField = (value: string): boolean => {
    if (!value || value.trim() === "") return false;

    if (isCDMXSelected) {
      return VALID_CDMX_ALCALDIAS.includes(value);
    } else {
      return value.trim().length >= 2;
    }
  };

  // Función para obtener el tipo de campo apropiado
  const getTerritorialFieldType = (): "select" | "text" => {
    return isCDMXSelected ? "select" : "text";
  };

  // Función para obtener las opciones del select
  const getTerritorialOptions = () => {
    return isCDMXSelected ? territorialOptions : municipalitySuggestions;
  };

  // Función para obtener el label apropiado
  const getTerritorialLabel = (): string => {
    return isCDMXSelected ? "Alcaldía" : "Demarcación territorial";
  };

  // Función para obtener el placeholder apropiado
  const getTerritorialPlaceholder = (): string => {
    if (!selectedState) {
      return "Primero seleccione un estado";
    }
    return isCDMXSelected
      ? "Seleccione una alcaldía"
      : "Ingrese la demarcación territorial";
  };

  // Función para determinar si el campo está deshabilitado
  const isTerritorialFieldDisabled = (): boolean => {
    return !selectedState;
  };

  return {
    isCDMXSelected: isCDMXSelected ?? false,
    territorialOptions,
    municipalitySuggestions,
    filteredSuggestions,
    validateTerritorialField,
    getTerritorialFieldType,
    getTerritorialOptions,
    getTerritorialLabel,
    getTerritorialPlaceholder,
    isTerritorialFieldDisabled,
    selectedState,
  };
};

// Hook simplificado para componentes que solo necesitan saber si es CDMX
export const useIsCDMXSelected = (
  form: UseFormReturn<any>,
  stateFieldName = "data.address.state"
) => {
  const selectedState = form.watch(stateFieldName);
  return isCDMX(selectedState);
};
