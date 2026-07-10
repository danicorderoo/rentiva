import { CalendarDate } from "@internationalized/date";

import { SearchableItem } from "../SearchableChipFilter";
import { RangeValue } from "~/hooks/useOrFilter";

export interface FilterOption {
  label: string;
  value: string;
  icon?: string;
}

export enum FilterTypesEnum {
  CHECKBOX = "checkbox",
  RADIO = "radio",
  DATE = "date",
  SEARCHABLE = "searchable",
  RANGE = "range",
  INPUT = "input",
}

export type FilterTypes =
  (typeof FilterTypesEnum)[keyof typeof FilterTypesEnum];

export interface FilterConfig {
  label: string;
  type: FilterTypesEnum;
  value?: string | string[] | RangeValue | Record<string, string>;
  onChange?: (value: any) => void;
  options?: FilterOption[];
  checkboxColumns?: number;
  checkboxItemsPerColumn?: number;
  dateRange?: {
    startLabel: string;
    endLabel: string;
    startValue: CalendarDate | null;
    endValue: CalendarDate | null;
    onStartChange: (date: CalendarDate | null) => void;
    onEndChange: (date: CalendarDate | null) => void;
  };
  searchable?: {
    items: SearchableItem[];
    placeholder?: string;
    searchFields?: (keyof SearchableItem)[];
    maxHeight?: string;
  };
  rangeSlider?: {
    minLimit?: number;
    maxLimit?: number;
    step?: number;
    minLabel?: string;
    maxLabel?: string;
  };
  inputFields?: {
    label: string;
    key: string;
    placeholder?: string;
  }[];
}

export interface FilterSection {
  title: string;
  filters: (FilterConfig | false)[];
}

export interface OrFilterProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterSection[];
  onClear: () => void;
  title?: string;
  columns?: number;
  heightClass?: string;
  widthClass?: string;
}
