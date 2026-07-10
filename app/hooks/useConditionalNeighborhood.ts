/**
 * Hook para manejar campos de colonia condicionales
 * Carga colonias específicas basadas en la demarcación territorial seleccionada
 */

import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import {
  getNeighborhoodsByTerritorialUnit,
  filterNeighborhoods,
  isValidNeighborhood,
  TerritorialDivision,
} from "~/utils/constants/mexicoData";

interface UseConditionalNeighborhoodOptions {
  form: UseFormReturn<any>;
  territorialFieldName: string;
  neighborhoodFieldName: string;
}

export const useConditionalNeighborhood = ({
  form,
  territorialFieldName,
  neighborhoodFieldName,
}: UseConditionalNeighborhoodOptions) => {
  const [neighborhoods, setNeighborhoods] = useState<TerritorialDivision[]>([]);
  const [filteredNeighborhoods, setFilteredNeighborhoods] = useState<
    TerritorialDivision[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [hasPreDefinedNeighborhoods, setHasPreDefinedNeighborhoods] =
    useState(false);

  // Observar cambios en el campo de demarcación territorial
  const territorialValue = form.watch(territorialFieldName);
  const neighborhoodValue = form.watch(neighborhoodFieldName);

  useEffect(() => {
    if (territorialValue) {
      const availableNeighborhoods =
        getNeighborhoodsByTerritorialUnit(territorialValue);

      setNeighborhoods(availableNeighborhoods);
      setFilteredNeighborhoods(availableNeighborhoods);
      setHasPreDefinedNeighborhoods(availableNeighborhoods.length > 0);

      // No limpiar el campo de colonia automáticamente
      // Solo actualizar el searchTerm si no hay valor en el campo
      const currentNeighborhoodValue = form.getValues(neighborhoodFieldName);
      if (!currentNeighborhoodValue) {
        setSearchTerm("");
      }
    } else {
      setNeighborhoods([]);
      setFilteredNeighborhoods([]);
      setHasPreDefinedNeighborhoods(false);
      setSearchTerm("");
    }
  }, [territorialValue, form, neighborhoodFieldName]);

  // Filtrar colonias basado en el valor del input del formulario
  useEffect(() => {
    if (!territorialValue) {
      setFilteredNeighborhoods([]);
      return;
    }

    // Usar el valor actual del campo de colonia para filtrar
    const currentValue = neighborhoodValue || "";

    if (
      currentValue &&
      currentValue.length >= 2 &&
      hasPreDefinedNeighborhoods
    ) {
      const filtered = filterNeighborhoods(territorialValue, currentValue);
      setFilteredNeighborhoods(filtered);
    } else {
      setFilteredNeighborhoods(neighborhoods);
    }
  }, [
    neighborhoodValue,
    neighborhoods,
    territorialValue,
    hasPreDefinedNeighborhoods,
  ]);

  // Función para manejar cambios en el input
  const handleInputChange = (value: string) => {
    setSearchTerm(value);
    form.setValue(neighborhoodFieldName, value, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  // Función para seleccionar una colonia de la lista
  const handleSelectNeighborhood = (neighborhood: TerritorialDivision) => {
    form.setValue(neighborhoodFieldName, neighborhood.value, {
      shouldValidate: true,
      shouldDirty: true,
    });
    setSearchTerm(neighborhood.label);
  };

  // Función para validar la colonia
  const validateNeighborhood = (value: string): boolean => {
    if (!territorialValue) return true; // No se puede validar sin demarcación territorial
    return isValidNeighborhood(territorialValue, value);
  };

  // Función para obtener el tipo de campo apropiado
  const getNeighborhoodFieldType = (): "autocomplete" | "text" => {
    return hasPreDefinedNeighborhoods ? "autocomplete" : "text";
  };

  // Función para obtener el placeholder apropiado
  const getNeighborhoodPlaceholder = (): string => {
    if (!territorialValue) {
      return "Primero seleccione una demarcación territorial";
    }
    return hasPreDefinedNeighborhoods
      ? "Buscar colonia..."
      : "Escriba el nombre de la colonia";
  };

  // Función para determinar si el campo está deshabilitado
  const isNeighborhoodFieldDisabled = (): boolean => {
    return !territorialValue;
  };

  return {
    neighborhoods,
    filteredNeighborhoods,
    searchTerm,
    hasPreDefinedNeighborhoods,
    territorialValue,
    neighborhoodValue,
    handleInputChange,
    handleSelectNeighborhood,
    validateNeighborhood,
    getNeighborhoodFieldType,
    getNeighborhoodPlaceholder,
    isNeighborhoodFieldDisabled,
  };
};

// Hook simplificado para obtener solo las colonias disponibles
export const useNeighborhoodOptions = (
  territorialValue: string
): TerritorialDivision[] => {
  const [neighborhoods, setNeighborhoods] = useState<TerritorialDivision[]>([]);

  useEffect(() => {
    if (territorialValue) {
      const availableNeighborhoods =
        getNeighborhoodsByTerritorialUnit(territorialValue);
      setNeighborhoods(availableNeighborhoods);
    } else {
      setNeighborhoods([]);
    }
  }, [territorialValue]);

  return neighborhoods;
};
