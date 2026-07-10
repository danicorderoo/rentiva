import { useState, useCallback } from "react";
import { CalendarDate } from "@internationalized/date";

export interface RangeValue {
  min: number | null;
  max: number | null;
}

export interface FilterState {
  [key: string]:
    | string
    | string[]
    | CalendarDate
    | RangeValue
    | Record<string, string>
    | null;
}

export interface UseOrFilterProps {
  initialState?: FilterState;
  onFilterChange?: (filters: FilterState) => void;
}

export const useOrFilter = ({
  initialState = {},
  onFilterChange,
}: UseOrFilterProps = {}) => {
  const [filters, setFilters] = useState<FilterState>(initialState);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const updateFilter = useCallback(
    (key: string, value: any) => {
      setFilters((prev) => {
        const newFilters = { ...prev, [key]: value };
        onFilterChange?.(newFilters);
        return newFilters;
      });
    },
    [onFilterChange],
  );

  const clearFilters = useCallback(() => {
    setFilters(initialState);
    onFilterChange?.(initialState);
  }, [initialState, onFilterChange]);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  const getFilterValue = useCallback(
    (key: string) => {
      return filters[key];
    },
    [filters],
  );

  const hasActiveFilters = useCallback(() => {
    return Object.values(filters).some((value) => {
      if (Array.isArray(value)) return value.length > 0;
      if (value === null || value === undefined) return false;
      if (typeof value === "string") return value !== "";
      // Check if it's a RangeValue object
      if (
        typeof value === "object" &&
        "min" in value &&
        "max" in value &&
        value !== null
      ) {
        return value.min !== null || value.max !== null;
      }
      return true;
    });
  }, [filters]);

  return {
    filters,
    isModalOpen,
    updateFilter,
    clearFilters,
    openModal,
    closeModal,
    getFilterValue,
    hasActiveFilters,
  };
};
