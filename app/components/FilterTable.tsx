import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import { useMemo, useState } from "react";
import { AtIcon } from "~/lib/atomic/atoms";
import { AtTypographic } from "~/lib/atomic";
import { DropdownItemProps } from "~/pages/dashboard/utils";
import { useDashboardStore } from "~/store/dashboardStore";

interface FilterTableProps {
  title: string;
  dropdown: DropdownItemProps[];
}

// Mapeo entre los labels del dropdown y los valores del store
const labelToPeriodMap: Record<
  string,
  "daily" | "weekly" | "monthly" | "Anual"
> = {
  Anual: "Anual",
  Mensual: "monthly",
  Semanal: "weekly",
  Diario: "daily",
};

const FilterTable = ({ title, dropdown }: FilterTableProps) => {
  const { selectedPeriod, setSelectedPeriod } = useDashboardStore();
  const [selected, setSelected] = useState<Set<string>>(
    new Set([dropdown[0].label]),
  );

  const selectedValue = useMemo(
    () => Array.from(selected).join(", ").replace(/_/g, ""),
    [selected],
  );

  const handleChange = (keys: any) => {
    const keysArray = Array.from(keys) as string[];
    const keysSet = new Set(keysArray);
    setSelected(keysSet);
    const selectedLabel = keysArray[0]; // Tomar el primer elemento ya que es selección única
    const mappedPeriod = labelToPeriodMap[selectedLabel];
    if (mappedPeriod) {
      setSelectedPeriod(mappedPeriod);
    }
  };

  return (
    <div className="flex justify-between items-center gap-4 w-full">
      <AtTypographic level="p" color="neutral1">{title}</AtTypographic>
      <div className="flex items-center gap-2">
        <AtTypographic level="p" color="neutral1">
          {selectedPeriod}
        </AtTypographic>
        <Dropdown>
          <DropdownTrigger>
            <AtIcon
              library="iconify"
              name="material-symbols:keyboard-arrow-down-rounded"
              color="neutral1"
              colorSource="text-color"
              className="text-xl cursor-pointer"
            />
          </DropdownTrigger>
          <DropdownMenu
            disallowEmptySelection
            aria-label="Single selection example"
            selectedKeys={selected}
            selectionMode="single"
            variant="flat"
            onSelectionChange={handleChange}
          >
            {dropdown.map((item: DropdownItemProps, index: number) => (
              <DropdownItem key={item.label} value={item.label}>
                <AtTypographic level="p">{item.label}</AtTypographic>
              </DropdownItem>
            ))}
          </DropdownMenu>
        </Dropdown>
      </div>
    </div>
  );
};

export default FilterTable;
