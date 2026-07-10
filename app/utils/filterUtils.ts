import {
  FilterSection,
  FilterConfig,
  FilterOption,
  FilterTypesEnum,
} from "~/components/FilterContainer/types";
import { CalendarDate } from "@internationalized/date";
import { RangeValue } from "~/hooks/useOrFilter";

export const createCheckboxFilter = (
  label: string,
  value: string[],
  onChange: (value: string[]) => void,
  options: FilterOption[],
  checkboxColumns?: number,
  checkboxItemsPerColumn?: number,
): FilterConfig => ({
  label,
  type: FilterTypesEnum.CHECKBOX,
  value,
  onChange,
  options,
  checkboxColumns,
  checkboxItemsPerColumn,
});

/**
 * Creates a radio filter configuration
 * @param label - Label for the filter
 * @param value - Current selected value
 * @param onChange - Callback when value changes
 * @param options - Array of options to display (can include icon property)
 * @param radioColumns - Optional: Number of columns to display options (default: 1)
 * @param radioItemsPerColumn - Optional: Number of items per column
 * @example
 * // Single column (default)
 * createRadioFilter("Sort", value, onChange, options)
 *
 * // Multiple columns
 * createRadioFilter("Sort", value, onChange, options, 2, 3)
 *
 * // With icons
 * createRadioFilter("Sort", value, onChange, buildOptions([
 *   { label: "Ascending", value: "asc", icon: "mdi:arrow-up" },
 *   { label: "Descending", value: "desc", icon: "mdi:arrow-down" }
 * ]))
 */
export const createRadioFilter = (
  label: string,
  value: string,
  onChange: (value: string) => void,
  options: FilterOption[],
  radioColumns?: number,
  radioItemsPerColumn?: number,
): FilterConfig => ({
  label,
  type: FilterTypesEnum.RADIO,
  value,
  onChange,
  options,
  checkboxColumns: radioColumns,
  checkboxItemsPerColumn: radioItemsPerColumn,
});

export const createDateFilter = (
  label: string,
  startValue: CalendarDate | null,
  endValue: CalendarDate | null,
  onStartChange: (date: CalendarDate | null) => void,
  onEndChange: (date: CalendarDate | null) => void,
  startLabel: string = "Desde",
  endLabel: string = "Hasta",
): FilterConfig => ({
  label,
  type: FilterTypesEnum.DATE,
  dateRange: {
    startLabel,
    endLabel,
    startValue,
    endValue,
    onStartChange,
    onEndChange,
  },
});

/**
 * Creates an input filter configuration with multiple text input fields
 * @param label - Label for the filter group
 * @param value - Current values as an object with keys matching field keys
 * @param onChange - Callback when any value changes, receives the full object
 * @param inputFields - Array of input field configurations
 * @example
 * createInputFilter(
 *   "Ubicación",
 *   { state: "", district: "", neighborhood: "", postalCode: "" },
 *   (values) => updateFilter("location", values),
 *   [
 *     { label: "Estado", key: "state", placeholder: "Ingresa el estado" },
 *     { label: "Municipio", key: "district", placeholder: "Ingresa el municipio" },
 *     { label: "Alcaldía", key: "neighborhood", placeholder: "Ingresa la alcaldía" },
 *     { label: "Código postal", key: "postalCode", placeholder: "Ingresa el código postal" }
 *   ]
 * )
 */
export const createInputFilter = (
  label: string,
  value: Record<string, string>,
  onChange: (value: Record<string, string>) => void,
  inputFields: Array<{ label: string; key: string; placeholder?: string }>,
): FilterConfig => ({
  label,
  type: FilterTypesEnum.INPUT,
  value,
  onChange,
  inputFields,
});

/**
 * Creates a range filter configuration with min/max slider
 * @param label - Label for the filter
 * @param value - Current range value with min and max
 * @param onChange - Callback when value changes
 * @param minLimit - Minimum limit for the slider
 * @param maxLimit - Maximum limit for the slider
 * @param step - Step increment for the slider
 * @param minLabel - Label for minimum value
 * @param maxLabel - Label for maximum value
 * @example
 * createRangeFilter(
 *   "Rango de renta",
 *   { min: 5000, max: 50000 },
 *   (value) => updateFilter("rentRange", value),
 *   0,
 *   100000,
 *   1000,
 *   "Mínimo",
 *   "Máximo"
 * )
 */
export const createRangeFilter = (
  label: string,
  value: RangeValue,
  onChange: (value: RangeValue) => void,
  minLimit: number,
  maxLimit: number,
  step: number = 1,
  minLabel: string = "Mínimo",
  maxLabel: string = "Máximo",
): FilterConfig => ({
  label,
  type: FilterTypesEnum.RANGE,
  value,
  onChange,
  rangeSlider: {
    minLimit,
    maxLimit,
    step,
    minLabel,
    maxLabel,
  },
});

export const createFilterSection = (
  title: string,
  filters: (FilterConfig | false)[],
): FilterSection => ({
  title,
  filters,
});

// Helper to build common filter options
export const buildOptions = (
  items: Array<{ label: string; value: string; icon?: string }>,
): FilterOption[] =>
  items.map((item) => ({
    label: item.label,
    value: item.value,
    icon: item.icon,
  }));

// Helper to apply filters to data
export const applyFilters = <T>(
  data: T[],
  filters: Record<string, any>,
  filterMappings: Record<string, (item: T, value: any) => boolean>,
): T[] => {
  return data.filter((item) => {
    return Object.entries(filters).every(([key, value]) => {
      if (!value || (Array.isArray(value) && value.length === 0)) return true;

      const filterFn = filterMappings[key];
      if (!filterFn) return true;

      return filterFn(item, value);
    });
  });
};
