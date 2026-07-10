import { Icon } from "@iconify/react";
import {
  type CountryCode,
  getExampleNumber,
  parsePhoneNumberFromString,
} from "libphonenumber-js";
import examples from "libphonenumber-js/examples.mobile.json";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  COUNTRIES,
  Country,
  DEFAULT_COUNTRY,
  findCountryByIso,
  flagIcon,
  normalizeDigits,
} from "~/utils/countries";
import { MlPhoneInputProps, MlPhoneInputValue } from "./types";
export * from "./types";

const buildValue = (country: Country, national: string): MlPhoneInputValue => ({
  iso2: country.iso2,
  dialCode: country.dialCode,
  national,
  e164: national ? `+${country.dialCode}${national}` : "",
});

const getMaxDigits = (iso2: CountryCode): number => {
  const example = getExampleNumber(iso2, examples);
  const len = example?.nationalNumber?.length;
  return len && len > 0 ? len : 15;
};

const Flag = ({ iso2 }: { iso2: string }) => (
  <Icon
    icon={flagIcon(iso2)}
    className="size-5 shrink-0 rounded-full"
    aria-hidden
  />
);

const MlPhoneInput = ({
  value,
  onChange,
  onBlur,
  name,
  placeholder,
  defaultCountryIso2 = DEFAULT_COUNTRY.iso2,
  isInvalid,
  isDisabled,
  countries = COUNTRIES,
  className,
}: MlPhoneInputProps) => {
  const initialCountry =
    findCountryByIso(value?.iso2 ?? defaultCountryIso2) ?? DEFAULT_COUNTRY;

  const [country, setCountry] = useState<Country>(initialCountry);
  const [national, setNational] = useState<string>(value?.national ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  // Sincronizar con cambios externos (reset del form).
  useEffect(() => {
    if (!value) {
      setNational("");
      return;
    }
    if (value.iso2 && value.iso2 !== country.iso2) {
      const next = findCountryByIso(value.iso2);
      if (next) setCountry(next);
    }
    setNational(value.national ?? "");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value?.iso2, value?.national]);

  // Cerrar al hacer click fuera.
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  // Focus al input de búsqueda al abrir.
  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setHighlight(0);
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [isOpen]);

  const maxDigits = useMemo(
    () => getMaxDigits(country.iso2 as CountryCode),
    [country.iso2],
  );

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return countries;
    return countries.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.iso2.toLowerCase().includes(term) ||
        c.dialCode.includes(term.replace("+", "")),
    );
  }, [query, countries]);

  // Mantener el highlight dentro de los resultados visibles.
  useEffect(() => {
    setHighlight((h) => Math.min(h, Math.max(0, filtered.length - 1)));
  }, [filtered.length]);

  const emit = (next: Country, digits: string) => {
    onChange?.(buildValue(next, digits));
  };

  const selectCountry = (next: Country) => {
    setCountry(next);
    emit(next, national);
    setIsOpen(false);
  };

  const handlePhone = (raw: string) => {
    const digits = normalizeDigits(raw).slice(0, maxDigits);
    setNational(digits);
    emit(country, digits);
  };

  const handleSearchKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlight((h) => Math.min(h + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlight((h) => Math.max(h - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[highlight];
      if (item) selectCountry(item);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
    }
  };

  // Scrollear el item resaltado a la vista.
  useEffect(() => {
    if (!isOpen) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-idx="${highlight}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [highlight, isOpen]);

  const phonePlaceholder = useMemo(() => {
    if (placeholder) return placeholder;
    const example = getExampleNumber(country.iso2 as CountryCode, examples);
    return example?.nationalNumber?.toString() ?? "";
  }, [placeholder, country.iso2]);

  const wrapperBorder = isInvalid
    ? "border-light-fbRed1"
    : "border-light-neutral6";

  return (
    <div
      ref={containerRef}
      className={`relative flex gap-2 w-full ${className ?? ""}`}
    >
      <button
        type="button"
        disabled={isDisabled}
        onClick={() => setIsOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Seleccionar país"
        className={`w-[120px] shrink-0 flex items-center justify-between gap-2 h-[40px] px-3 bg-light-neutral9 border rounded-lg text-sm text-light-neutral1 hover:bg-light-neutral8 transition-colors ${wrapperBorder} disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        <span className="flex items-center gap-2 truncate">
          <Flag iso2={country.iso2} />
          <span className="font-medium">+{country.dialCode}</span>
        </span>
        <Icon
          icon="material-symbols:keyboard-arrow-down-rounded"
          className={`size-4 text-light-neutral4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div
          role="dialog"
          className="absolute left-0 top-[calc(100%+4px)] z-50 w-[300px] bg-light-neutral9 border border-light-neutral7 rounded-xl shadow-lg overflow-hidden"
        >
          <div className="p-2 border-b border-light-neutral7">
            <div className="flex items-center gap-2 px-2 py-1.5 bg-light-neutral8 rounded-lg">
              <Icon
                icon="material-symbols:search-rounded"
                className="size-4 text-light-neutral4"
              />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearchKey}
                placeholder="Buscar país o prefijo"
                className="flex-1 bg-transparent text-sm text-light-neutral1 placeholder:text-light-neutral5 outline-none"
              />
            </div>
          </div>

          <ul
            ref={listRef}
            role="listbox"
            className="max-h-64 overflow-y-auto py-1"
          >
            {filtered.length === 0 && (
              <li className="px-3 py-2 text-sm text-light-neutral5">
                Sin resultados
              </li>
            )}
            {filtered.map((c, idx) => {
              const isSelected = c.iso2 === country.iso2;
              const isHighlighted = idx === highlight;
              return (
                <li
                  key={c.iso2}
                  data-idx={idx}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlight(idx)}
                  onClick={() => selectCountry(c)}
                  className={`flex items-center justify-between gap-2 px-3 py-2 cursor-pointer select-none ${
                    isHighlighted ? "bg-light-blue7/30" : ""
                  } ${isSelected ? "font-semibold" : ""}`}
                >
                  <span className="flex items-center gap-2 text-sm text-light-neutral1 truncate">
                    <Flag iso2={c.iso2} />
                    <span className="truncate">{c.name}</span>
                  </span>
                  <span className="text-xs text-light-neutral4 shrink-0">
                    +{c.dialCode}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <input
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        name={name}
        value={national}
        onChange={(e) => handlePhone(e.target.value)}
        onBlur={onBlur}
        placeholder={phonePlaceholder}
        disabled={isDisabled}
        aria-invalid={isInvalid}
        className={`flex-1 h-[40px] px-3 bg-light-neutral9 border rounded-lg text-sm text-light-neutral1 placeholder:text-light-neutral5 outline-none focus:border-light-blue4 ${wrapperBorder}`}
      />
    </div>
  );
};

export default MlPhoneInput;

export const validatePhoneValue = (value?: MlPhoneInputValue | null): boolean => {
  if (!value?.e164) return false;
  const parsed = parsePhoneNumberFromString(value.e164);
  return !!parsed?.isValid();
};
