import { AtPagination } from "@/atomic";
import { MlTableProps } from "./types";
import { Skeleton } from "@heroui/skeleton";
import { useState, useEffect } from "react";
import { Checkbox } from "@heroui/checkbox";

export * from "./types";

function MlTable<T>({
  data,
  columns,
  currentPage,
  pageSize,
  totalItems,
  headerColor = "neutral8",
  headerClassName,
  headerBackground = "neutral8",
  bodyColor = "neutral9",
  onPageChange,
  bodyClassName,
  className,
  showHeader,
  isLoading,
  totalPages,
  selectable = false,
  selectedItems = [],
  onSelectionChange,
  onRowClick,
  ...props
}: MlTableProps<T> & {
  selectable?: boolean;
  selectedItems?: T[];
  onSelectionChange?: (selected: T[]) => void;
  headerBackground?: string;
}) {
  const [selected, setSelected] = useState<T[]>(selectedItems);

  useEffect(() => {
    onSelectionChange?.(selected);
  }, [selected]);

  // Determina si todos los elementos visibles están seleccionados
  const allSelected =
    data.length > 0 && data.every((item) => selected.includes(item));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(data);
    }
  };

  const toggleSelectRow = (item: T) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  return (
    <div
      className={`w-full overflow-visible rounded-${props.radius} shadow-none ${className} relative`}
    >
      <table className="rounded-lg min-w-full text-sm text-left">
        {!showHeader && (
          <thead
            className={`mb-4 text-sm font-semibold text-textLight-${headerColor} dark:text-textDark-${headerColor} rounded-lg ${headerClassName}`}
          >
            <tr className={`rounded-lg bg-light-${headerBackground}`}>
              {selectable && (
                <th className="px-4 py-3 text-center">
                  <Checkbox
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    isSelected={allSelected}
                  />
                </th>
              )}
              {columns.map((col, i) => (
                <th
                  key={String(col.key)}
                  className={`px-4 py-3 whitespace-nowrap justify-start items-start ${
                    i === columns.length - 1 && "rounded-e-lg"
                  } ${i === 0 && "rounded-s-lg"}`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
        )}

        <tbody
          className={`text-textLight-${bodyColor} bg-light-${bodyColor} dark:bg-light-${bodyColor} dark:text-textDark-${bodyColor} ${bodyClassName}`}
        >
          {data.length === 0 && !isLoading ? (
            <tr>
              <td
                colSpan={columns.length + (selectable ? 1 : 0)}
                className="px-4 py-6 text-gray-500 text-center"
              >
                {props?.emptyContent || <span>Sin datos</span>}
              </td>
            </tr>
          ) : (
            (isLoading ? Array.from({ length: pageSize || 5 }) : data).map(
              (item, i) => (
                <tr
                  key={`${i}`}
                  onClick={
                    !isLoading && onRowClick
                      ? () => onRowClick(item as T)
                      : undefined
                  }
                  className={`hover:bg-hoverLight-${bodyColor} dark:hover:bg-hoverDark-${bodyColor} transition justify-start items-start ${
                    !isLoading && onRowClick ? "cursor-pointer" : ""
                  }`}
                >
                  {selectable && (
                    <td
                      className="px-4 py-3 text-center"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Checkbox
                        checked={selected.includes(item)}
                        onChange={() => toggleSelectRow(item)}
                        isSelected={selected.includes(item)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={String(col.key)}
                      className="px-4 py-3 whitespace-nowrap"
                    >
                      {isLoading ? (
                        <div className="justify-start items-start px-4 py-3 whitespace-nowrap">
                          <Skeleton className="bg-light-neutral8 rounded-lg w-3/5 h-3" />
                        </div>
                      ) : col.render ? (
                        col.render(item)
                      ) : (
                        String(item[col.key])
                      )}
                    </td>
                  ))}
                </tr>
              ),
            )
          )}
        </tbody>
      </table>
    </div>
  );
}

export default MlTable;
