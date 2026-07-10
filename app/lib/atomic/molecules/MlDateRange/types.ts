import { CalendarDate } from "@internationalized/date";

export interface MlDateRangeProps {
  startLabel?: string;

  endLabel?: string;
  /** Valor seleccionado del inicio */
  startValue?: CalendarDate | null;
  /** Valor seleccionado del fin */
  endValue?: CalendarDate | null;
  /** Callback al cambiar la fecha inicial */
  onStartChange?: (value: CalendarDate | null) => void;
  /** Callback al cambiar la fecha final */
  onEndChange?: (value: CalendarDate | null) => void;
  /** Valor máximo permitido en ambos DatePickers */
  maxValue?: CalendarDate;
  /** Estilo visual del componente */
  variant?: "bordered" | "flat" | "faded" | "underlined";
  /** Clase personalizada */
  className?: string;
}
