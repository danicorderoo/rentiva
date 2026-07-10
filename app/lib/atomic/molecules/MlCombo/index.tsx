import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
} from "@headlessui/react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { MlComboProps } from "./types";
import { OptionSelect } from "~/components/ComboInput";
export * from "./types";

const ComboInput = ({
  placeholder,
  searchQuery,
  selected,
  setSelected,
  setQuery,
  filteredItems,
  label,
  required,
  className,
  noExistsMenssage,
}: MlComboProps) => {
  const noResults = filteredItems?.length === 0;

  return (
    <div className={`flex gap-2 flex-col w-full ${className}`}>
      {label && (
        <h3 className="flex gap-2 font-semibold text-light-neutral1 text-sm">
          {label && label}{" "}
          {required ? <p className="text-light-fbRed2">*</p> : ""}
        </h3>
      )}
      <Combobox
        value={selected}
        onChange={(value) => {
          setSelected(value);
        }}
      >
        <div className="relative">
          <ComboboxInput
            placeholder={placeholder}
            value={
              searchQuery && !selected ? searchQuery : selected?.name ?? ""
            }
            className="bg-light-neutral9 py-1.5 pr-8 pl-3 border border-light-neutral7 rounded-lg data-focus:outline-2 data-focus:outline-light-neutral9/25 focus:not-data-focus:outline-none data-focus:-outline-offset-2 w-full text-black text-sm/6"
            displayValue={(option: OptionSelect | null) => option?.name || ""}
            onChange={(event) => !selected && setQuery(event.target.value)}
          />
          <ComboboxButton className="group right-0 absolute inset-y-0 px-2.5">
            {searchQuery !== "" && selected ? (
              <Icon
                icon={"material-symbols:close-small-outline-rounded"}
                className="fill-light-neutral1/60 group-data-hover:fill-black size-4"
                onClick={() => {
                  setQuery("");
                  setSelected(null);
                }}
              />
            ) : (
              <Icon
                icon={"material-symbols:keyboard-arrow-down-rounded"}
                className="fill-light-neutral1/60 group-data-hover:fill-black size-4"
              />
            )}
          </ComboboxButton>
        </div>

        <ComboboxOptions
          anchor="bottom"
          className="empty:invisible z-50 absolute bg-light-neutral8 mt-1 p-1 border border-light-neutral1/5 rounded-xl w-[var(--input-width)] max-h-60 overflow-y-auto [--anchor-gap:var(--spacing-1)]"
        >
          {noResults && searchQuery !== "" && noExistsMenssage ? (
            <div className="relative px-4 py-2 text-light-neutral1 cursor-default select-none">
              {noExistsMenssage}
            </div>
          ) : (
            filteredItems?.map((option) => (
              <ComboboxOption
                key={option.id}
                value={option}
                className="group flex items-center gap-2 data-[focus]:bg-light-neutral9/10 px-3 py-1.5 rounded-lg cursor-pointer select-none"
              >
                <div className="text-light-neutral1 text-sm/6">
                  {option.name}
                </div>
                <span className="invisible group-data-[selected]:visible fill-light-neutral1 size-4">
                  <Icon
                    icon={"material-symbols:check-rounded"}
                    className="size-4 text-light-neutral1"
                  />
                </span>
              </ComboboxOption>
            ))
          )}
        </ComboboxOptions>
      </Combobox>
    </div>
  );
};

export default ComboInput;
