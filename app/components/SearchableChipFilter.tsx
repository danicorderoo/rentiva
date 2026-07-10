import { useState, useMemo } from "react";
import { AtChip, AtInput, AtTypographic } from "~/lib/atomic";
import { AtIcon } from "~/lib/atomic/atoms";

export interface SearchableItem {
  _id: string;
  name: string;
  surename: string;
  email: string;
  [key: string]: any;
}

export interface SearchableChipFilterProps {
  items: SearchableItem[];
  selectedIds: string[];
  onChange: (selectedIds: string[]) => void;
  placeholder?: string;
  searchFields?: (keyof SearchableItem)[];
  maxHeight?: string;
}

const SearchableChipFilter: React.FC<SearchableChipFilterProps> = ({
  items,
  selectedIds,
  onChange,
  placeholder = "Buscar...",
  searchFields = ["name", "surename", "email"],
  maxHeight = "200px",
}) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter items based on search term
  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return items;

    const lowerSearch = searchTerm.toLowerCase();
    return items.filter((item) =>
      searchFields.some((field) => {
        const value = item[field];
        return value && String(value).toLowerCase().includes(lowerSearch);
      }),
    );
  }, [items, searchTerm, searchFields]);

  // Get selected items
  const selectedItems = useMemo(() => {
    return items.filter((item) => selectedIds.includes(item._id));
  }, [items, selectedIds]);

  const handleToggleItem = (itemId: string) => {
    if (selectedIds.includes(itemId)) {
      onChange(selectedIds.filter((id) => id !== itemId));
    } else {
      onChange([...selectedIds, itemId]);
    }
  };

  const handleRemoveChip = (itemId: string) => {
    onChange(selectedIds.filter((id) => id !== itemId));
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Search Input */}
      <AtInput
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        startContent={
          <AtIcon
            name="material-symbols:search"
            color="neutral4"
            colorSource="text-color"
            size={20}
            library="iconify"
          />
        }
        classNames={{
          input: "text-sm",
          inputWrapper: "h-10",
        }}
      />

      {/* Filtered Items List */}
      <div
        className="flex flex-col gap-2 [&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg-light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2 overflow-y-auto"
        style={{ maxHeight }}
      >
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => {
            const isSelected = selectedIds.includes(item._id);
            return (
              <div
                key={item._id}
                onClick={() => handleToggleItem(item._id)}
                className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${
                  isSelected
                    ? "bg-light-blue8 border border-light-blue6"
                    : "hover:bg-light-neutral8"
                }`}
              >
                <div className="flex-1">
                  <AtTypographic level="p" color="neutral1">
                    {item.name} {item.surename}
                  </AtTypographic>
                  <AtTypographic level="p" color="neutral4">{item.email}</AtTypographic>
                </div>
                {isSelected && (
                  <AtIcon
                    library="iconify"
                    name="material-symbols:check-circle"
                    colorSource="text-color"
                    color="blue1"
                    size={20}
                  />
                )}
              </div>
            );
          })
        ) : (
          <AtTypographic level="p" color="neutral4" className="py-4 text-center">
            No se encontraron resultados
          </AtTypographic>
        )}
      </div>

      {/* Selected Chips */}
      {selectedItems.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2 border-light-neutral7 border-t">
          {selectedItems.map((item) => (
            <AtChip
              key={item._id}
              onClose={() => handleRemoveChip(item._id)}
              variant="flat"
              color="blue5"
              size="sm"
            >
              {item.name} {item.surename}
            </AtChip>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchableChipFilter;
