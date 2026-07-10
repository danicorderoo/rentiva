import {
  Combobox,
  ComboboxInput,
  ComboboxButton,
  ComboboxOptions,
  ComboboxOption,
  Transition,
} from "@headlessui/react";

import { Fragment } from "react";
import { AtIcon, AtTypographic } from "~/lib/atomic/atoms";

export interface OptionSelect {
  id: string;
  name: string;
}

export interface ComboboxComponentProps {
  selected: OptionSelect | null;
  filteredItems: OptionSelect[] | null;
  setSelected: (item: OptionSelect | null) => void;
  setQuery: (query: string) => void;
  searchQuery: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
  isError?: boolean;
}

const ComboInput = ({
  searchQuery,
  selected,
  setSelected,
  setQuery,
  filteredItems,
  label,
  required,
  isError = false,
  placeholder = "Escribe para buscar...",
}: ComboboxComponentProps) => {
  const noResults = filteredItems?.length === 0;

  return (
    <div className="flex flex-col gap-2">
      {label && (
        <AtTypographic level="h3" color="neutral1" className="flex gap-2">
          {label} {required ? <AtTypographic level="p" color="fbRed2">*</AtTypographic> : ""}
        </AtTypographic>
      )}
      <Combobox
        value={selected}
        onChange={(value) => {
          setSelected(value);
        }}
      >
        <div className="relative">
          <ComboboxInput
            className={`bg-light-neutral9 py-1.5 pr-8 pl-3 border ${
              isError ? "border-light-fbRed1" : "border-light-neutral7"
            } rounded-xl data-focus:outline-2 data-focus:outline-light-neutral9/25 focus:not-data-focus:outline-none data-focus:-outline-offset-2 w-full text-light-neutral1 text-sm/6 placeholder:text-light-neutral5`}
            displayValue={() => searchQuery}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={placeholder}
          />

          {selected ? (
            <div
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setSelected(null);
              }}
              className="group right-0 z-100 absolute inset-y-0 flex justify-center items-center hover:bg-light-neutral8 px-2.5 rounded-r-xl transition-colors cursor-pointer"
            >
              <AtIcon
                library="iconify"
                name={"material-symbols:close-rounded"}
                className="fill-light-neutral1/60 group-hover:fill-light-fbRed2 size-4"
              />
            </div>
          ) : (
            filteredItems && (
              <ComboboxButton className="group right-0 z-100 absolute inset-y-0 px-2.5">
                <AtIcon
                  library="iconify"
                  name={"material-symbols:keyboard-arrow-down-rounded"}
                  className="fill-light-neutral1/60 group-data-hover:fill-black size-4"
                />
              </ComboboxButton>
            )
          )}
        </div>

        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <ComboboxOptions
            anchor="bottom"
            className="empty:invisible z-[9999] bg-light-neutral9 shadow-lg mt-1 p-1 border border-light-neutral1/5 rounded-xl w-[var(--input-width)] max-h-60 overflow-y-auto [--anchor-gap:var(--spacing-1)]"
          >
            {noResults && searchQuery !== "" ? (
              <div className="relative px-4 py-2 text-light-neutral1 cursor-default select-none">
                No se encontraron resultados.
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
                  <span className="invisible group-data-[selected]:visible flex items-center fill-light-neutral1 size-4">
                    <AtIcon
                      library="iconify"
                      name={"material-symbols:check-rounded"}
                      size={14}
                      color="neutral1"
                    />
                  </span>
                </ComboboxOption>
              ))
            )}
          </ComboboxOptions>
        </Transition>
      </Combobox>
    </div>
  );
};

export default ComboInput;
