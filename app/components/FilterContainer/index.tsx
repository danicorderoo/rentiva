import { Icon } from "@iconify/react";
import { useMemo } from "react";
import { ModalCustom } from "~/components";
import { MlFilterPanel, MlRangeSlider } from "~/lib/atomic/molecules";
import {
  FilterRow,
  FilterOption as MlFilterOption,
} from "~/lib/atomic/molecules/MlFilterPanel/types";
import SearchableChipFilter from "../SearchableChipFilter";
import { InputFilter } from "../InputFilter";
import { FilterConfig, OrFilterProps, FilterTypesEnum } from "./types";
import { RangeValue } from "~/hooks/useOrFilter";
import { AtIcon, AtTypographic } from "~/lib/atomic";

const OrFilter = ({
  isOpen,
  onClose,
  filters,
  onClear,
  title = "Filtros",
  columns = 3,
  heightClass = "min-h-[588px]",
  widthClass = "max-w-[848px]",
}: OrFilterProps) => {
  const appliedFiltersText = useMemo(() => {
    let activeFiltersCount = 0;

    filters.forEach((section) => {
      section.filters.forEach((filter) => {
        if (filter === false) return;

        const { type, value, dateRange } = filter;

        if (
          type === FilterTypesEnum.CHECKBOX &&
          Array.isArray(value) &&
          value.length > 0
        ) {
          // Count each selected chip individually
          activeFiltersCount += value.length;
        } else if (
          type === FilterTypesEnum.SEARCHABLE &&
          Array.isArray(value) &&
          value.length > 0
        ) {
          // Count each selected item individually
          activeFiltersCount += value.length;
        } else if (
          type === FilterTypesEnum.RANGE &&
          value &&
          typeof value === "object" &&
          "min" in value &&
          "max" in value
        ) {
          // Count range filter if min or max is set
          const rangeValue = value as RangeValue;
          if (rangeValue.min !== null || rangeValue.max !== null) {
            activeFiltersCount++;
          }
        } else if (
          type === FilterTypesEnum.RADIO &&
          value &&
          value !== "all" &&
          value !== ""
        ) {
          activeFiltersCount++;
        } else if (type === FilterTypesEnum.DATE && dateRange) {
          const { startValue, endValue } = dateRange;
          if (startValue || endValue) {
            activeFiltersCount++;
          }
        } else if (
          type === FilterTypesEnum.INPUT &&
          value &&
          typeof value === "object" &&
          !Array.isArray(value)
        ) {
          // Count input filter if any field has a value
          const inputValues = value as Record<string, string>;
          const hasValue = Object.values(inputValues).some(
            (val) => val && val.trim() !== "",
          );
          if (hasValue) {
            activeFiltersCount++;
          }
        }
      });
    });

    return activeFiltersCount > 0
      ? `Filtros aplicados: ${activeFiltersCount}`
      : "Filtros aplicados: Ninguno";
  }, [filters]);

  // Transform FilterSection[] to FilterRow[] format expected by MlFilterPanel
  const transformedFilters = useMemo((): FilterRow[] => {
    return filters.map((section) => ({
      title: section.title,
      filters: section.filters
        .filter((filter): filter is FilterConfig => filter !== false)
        .map((filter): MlFilterOption => {
          // Handle searchable type
          if (filter.type === FilterTypesEnum.SEARCHABLE && filter.searchable) {
            return {
              label: filter.label,
              type: "custom",
              component: (
                <SearchableChipFilter
                  items={filter.searchable.items}
                  selectedIds={(filter.value as string[]) || []}
                  onChange={filter.onChange || (() => {})}
                  placeholder={filter.searchable.placeholder}
                  searchFields={filter.searchable.searchFields}
                  maxHeight={filter.searchable.maxHeight}
                />
              ),
            };
          }
          if (filter.type === FilterTypesEnum.RANGE && filter.rangeSlider) {
            return {
              label: filter.label,
              type: "custom",
              component: (
                <MlRangeSlider
                  value={
                    (filter.value as RangeValue) || { min: null, max: null }
                  }
                  onChange={filter.onChange || (() => {})}
                  minLimit={filter.rangeSlider.minLimit}
                  maxLimit={filter.rangeSlider.maxLimit}
                  step={filter.rangeSlider.step}
                  label={filter.label}
                  minLabel={filter.rangeSlider.minLabel}
                  maxLabel={filter.rangeSlider.maxLabel}
                />
              ),
            };
          }

          // Handle input type
          if (filter.type === FilterTypesEnum.INPUT && filter.inputFields) {
            return {
              label: filter.label,
              type: "custom",
              component: (
                <InputFilter
                  value={(filter.value as Record<string, string>) || {}}
                  onChange={filter.onChange || (() => {})}
                  inputFields={filter.inputFields}
                />
              ),
            };
          }

          return {
            label: filter.label,
            type: filter.type as "checkbox" | "radio" | "date",
            value: filter.value as string | string[],
            onChange: filter.onChange,
            options: filter.options,
            dateRange: filter.dateRange as any,
            checkboxColumns: filter.checkboxColumns,
            checkboxItemsPerColumn: filter.checkboxItemsPerColumn,
          };
        }),
    }));
  }, [filters]);

  return (
    <ModalCustom
      isOpen={isOpen}
      onClose={onClose}
      heightClass={heightClass}
      widthClass={widthClass}
      border={false}
      fullSteps={[
        {
          id: "1",
          header: (
            <div className="flex justify-between items-center gap-2 w-full">
              <div className="flex gap-2">
                <AtIcon
                  name="material-symbols:page-info-outline-rounded"
                  size={24}
                  color="neutral2"
                />
                <AtTypographic level="p" color="neutral2">
                  {title}
                </AtTypographic>
              </div>
            </div>
          ),
          body: (
            <MlFilterPanel
              columns={columns}
              onClear={onClear}
              filters={transformedFilters}
              title={appliedFiltersText}
            />
          ),
          footer: <></>,
        },
      ]}
    />
  );
};

export default OrFilter;
