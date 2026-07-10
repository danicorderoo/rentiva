import { useState, useEffect, useCallback } from "react";
import { useDebounce } from "@uidotdev/usehooks";

/**
 * Hook para manejar filtros con debounce
 * @param initialValue - Valor inicial del filtro
 * @param onUpdate - Función callback que se ejecuta después del debounce
 * @param delay - Tiempo de espera en milisegundos (default: 500ms)
 */
export const useDebouncedFilter = <T>(
  initialValue: T,
  onUpdate: (value: T) => void,
  delay: number = 500,
) => {
  const [value, setValue] = useState<T>(initialValue);
  const debouncedValue = useDebounce(value, delay);

  useEffect(() => {
    onUpdate(debouncedValue);
  }, [debouncedValue]);

  const updateValue = useCallback((newValue: T) => {
    setValue(newValue);
  }, []);

  return [value, updateValue] as const;
};
