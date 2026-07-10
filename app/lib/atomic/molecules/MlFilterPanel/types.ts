import { CalendarDate } from "@internationalized/date";

export interface FilterOption {
  label?: string;
  type: "radio" | "checkbox" | "custom" | "date";
  options?: { label: string; value: string; icon?: string }[];
  value?: string[] | string;
  onChange?: (value: string | string[]) => void;
  component?: React.ReactNode;
  dateRange?: {
    startLabel?: string;
    endLabel?: string;
    startValue?: CalendarDate | null;
    endValue?: CalendarDate | null;
    onStartChange?: (value: CalendarDate | null) => void;
    onEndChange?: (value: CalendarDate | null) => void;
    maxValue?: CalendarDate;
  };
  checkboxColumns?: number;
  checkboxItemsPerColumn?: number;
}

export interface FilterRow {
  /** Filtros de la fila */
  filters: FilterOption[];

  columnWidth?: string;
  title?: string;
}

export interface MlFilterPanelProps {
  filters: FilterRow[];

  columns?: number;
  clearText?: string;
  onClear?: () => void;
  title?: string;
  className?: string;
  columnWidth?: string;
}
