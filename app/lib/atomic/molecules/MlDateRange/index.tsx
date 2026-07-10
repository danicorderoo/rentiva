import React from "react";
import { DatePicker } from "@heroui/date-picker";
import { today, getLocalTimeZone } from "@internationalized/date";
import { MlDateRangeProps } from "./types";
export * from "./types";

const MlDateRange: React.FC<MlDateRangeProps> = ({
  startLabel = "Fecha inicial",
  endLabel = "Fecha final",
  startValue = null,
  endValue = null,
  onStartChange,
  onEndChange,
  maxValue = today(getLocalTimeZone()),
  variant = "bordered",
  className = "",
}) => {
  return (
    <div className={`w-full max-w-xl flex flex-col gap-4 ${className} pr-6`}>
      <div className="w-full flex flex-col gap-1">
        <DatePicker
          label={startLabel}
          value={startValue ?? undefined}
          onChange={onStartChange}
          maxValue={endValue ?? maxValue}
          variant={variant}
        />
      </div>
      <div className="w-full flex flex-col gap-1">
        <DatePicker
          label={endLabel}
          value={endValue ?? undefined}
          onChange={onEndChange}
          minValue={startValue ?? undefined}
          maxValue={maxValue}
          variant={variant}
        />
      </div>
    </div>
  );
};

export default MlDateRange;
