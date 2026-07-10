import React from "react";
import { CheckboxGroup } from "@heroui/checkbox";
import { RadioGroup } from "@heroui/radio";
import { AtButton, AtCheckBox, AtDivider, AtIcon, AtRadio } from "../../atoms";
import { MlDateRange } from "~/lib/atomic/molecules";
import { MlFilterPanelProps } from "./types";
export * from "./types";

const MlFilterPanel: React.FC<MlFilterPanelProps> = ({
  filters,
  columns = 3,
  clearText = "Limpiar todo",
  onClear,
  title = "Filtros aplicados:",
  className = "",
  columnWidth = "",
}) => {
  return (
    <div className={`flex flex-col gap-0 ${className}`}>
      <AtDivider color="blue7" />
      <div className="flex justify-between items-center">
        <p className="font-normal text-light-neutral4 text-xs">{title}</p>
        <AtButton
          variant="flat"
          color="blue6"
          className="font-semibold text-light-blue1"
          onClick={onClear}
        >
          {clearText}
        </AtButton>
      </div>
      <AtDivider color="blue7" />
      {/* Contenedor de filas */}
      <div className="flex flex-col gap-8 [&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 my-4 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[521px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
        {filters.map((row, rowIndex) => (
          <div key={rowIndex} className="flex flex-col gap-2">
            {row.title && (
              <span className="font-semibold text-light-neutral1 text-base">
                {row.title}
              </span>
            )}
            <div
              key={rowIndex}
              className={`grid gap-6 justify-between `}
              style={{
                gridTemplateColumns: `repeat(${row.filters.length}, minmax(0, 1fr))`,
              }}
            >
              {row.filters.map((filter, colIndex) => (
                <div
                  key={colIndex}
                  className={`flex flex-row gap-4 ${columnWidth}`}
                >
                  <div className="flex flex-col items-start gap-2 py-4 w-full">
                    {filter.label && (
                      <span className="font-semibold text-light-neutral1 text-sm">
                        {filter.label}
                      </span>
                    )}

                    {filter.type === "radio" && filter.options && (
                      <>
                        {filter.checkboxColumns &&
                        filter.checkboxColumns > 1 ? (
                          <RadioGroup
                            value={filter.value as string}
                            onValueChange={(v) => filter.onChange?.(v)}
                          >
                            <div
                              className="gap-4 grid"
                              style={{
                                gridTemplateColumns: `repeat(${filter.checkboxColumns}, minmax(0, 1fr))`,
                              }}
                            >
                              {Array.from({
                                length: filter.checkboxColumns,
                              }).map((_, colIdx) => {
                                const itemsPerCol =
                                  filter.checkboxItemsPerColumn ||
                                  Math.ceil(
                                    filter.options!.length /
                                      filter.checkboxColumns!,
                                  );
                                const startIdx = colIdx * itemsPerCol;
                                const endIdx = startIdx + itemsPerCol;
                                const columnOptions = filter.options!.slice(
                                  startIdx,
                                  endIdx,
                                );

                                return (
                                  <div key={colIdx} className="flex flex-col">
                                    {columnOptions.map((opt) => {
                                      const option = opt as {
                                        label: string;
                                        value: string;
                                        icon?: string;
                                      };
                                      return (
                                        <AtRadio
                                          key={option.value}
                                          value={option.value}
                                        >
                                          <div className="flex items-center gap-2">
                                            <span>{option.label}</span>
                                            {option.icon && (
                                              <AtIcon
                                                library="iconify"
                                                name={option.icon}
                                                size={16}
                                                color="neutral3"
                                                colorSource="text-color"
                                              />
                                            )}
                                          </div>
                                        </AtRadio>
                                      );
                                    })}
                                  </div>
                                );
                              })}
                            </div>
                          </RadioGroup>
                        ) : (
                          <RadioGroup
                            value={filter.value as string}
                            onValueChange={(v) => filter.onChange?.(v)}
                          >
                            {filter.options.map((opt) => {
                              const option = opt as {
                                label: string;
                                value: string;
                                icon?: string;
                              };
                              return (
                                <AtRadio
                                  key={option.value}
                                  value={option.value}
                                >
                                  <div className="flex items-center gap-2">
                                    <span>{option.label}</span>
                                    {option.icon && (
                                      <AtIcon
                                        library="iconify"
                                        name={option.icon}
                                        size={16}
                                        color="neutral3"
                                        colorSource="text-color"
                                      />
                                    )}
                                  </div>
                                </AtRadio>
                              );
                            })}
                          </RadioGroup>
                        )}
                      </>
                    )}

                    {filter.type === "checkbox" && filter.options && (
                      <>
                        {filter.checkboxColumns &&
                        filter.checkboxColumns > 1 ? (
                          <div
                            className="gap-4 grid"
                            style={{
                              gridTemplateColumns: `repeat(${filter.checkboxColumns}, minmax(0, 1fr))`,
                            }}
                          >
                            {Array.from({
                              length: filter.checkboxColumns,
                            }).map((_, colIdx) => {
                              const itemsPerCol =
                                filter.checkboxItemsPerColumn ||
                                Math.ceil(
                                  filter.options!.length /
                                    filter.checkboxColumns!,
                                );
                              const startIdx = colIdx * itemsPerCol;
                              const endIdx = startIdx + itemsPerCol;
                              const columnOptions = filter.options!.slice(
                                startIdx,
                                endIdx,
                              );

                              return (
                                <CheckboxGroup
                                  key={colIdx}
                                  value={filter.value as string[]}
                                  onValueChange={(v) => filter.onChange?.(v)}
                                >
                                  {columnOptions.map((opt) => (
                                    <AtCheckBox
                                      key={opt.value}
                                      value={opt.value}
                                    >
                                      {opt.label}
                                    </AtCheckBox>
                                  ))}
                                </CheckboxGroup>
                              );
                            })}
                          </div>
                        ) : (
                          <CheckboxGroup
                            value={filter.value as string[]}
                            onValueChange={(v) => filter.onChange?.(v)}
                          >
                            {filter.options.map((opt) => (
                              <AtCheckBox key={opt.value} value={opt.value}>
                                {opt.label}
                              </AtCheckBox>
                            ))}
                          </CheckboxGroup>
                        )}
                      </>
                    )}

                    {filter.type === "date" && (
                      <MlDateRange
                        startLabel={filter?.dateRange?.startLabel}
                        endLabel={filter?.dateRange?.endLabel}
                        startValue={filter?.dateRange?.startValue}
                        endValue={filter?.dateRange?.endValue}
                        onStartChange={filter?.dateRange?.onStartChange}
                        onEndChange={filter?.dateRange?.onEndChange}
                        maxValue={filter?.dateRange?.maxValue}
                      />
                    )}

                    {filter.type === "custom" && filter.component}
                  </div>
                  {colIndex < row.filters.length - 1 && (
                    <AtDivider
                      color="blue7"
                      orientation="vertical"
                      className="mx-4"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MlFilterPanel;
