export interface RangeValue {
  min: number | null;
  max: number | null;
}

export interface MlRangeSliderProps {
  value: RangeValue;
  onChange: (value: RangeValue) => void;
  minLimit?: number;
  maxLimit?: number;
  step?: number;
  label?: string;
  minLabel?: string;
  maxLabel?: string;
}
