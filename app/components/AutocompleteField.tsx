/**
 * Componente de autocompletado híbrido
 * Permite tanto selección de opciones predefinidas como entrada libre de texto
 * Usa AtInput con dropdown personalizado optimizado
 */

import React, { useState, useRef, useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { AtInput } from "~/lib/atomic";
import { TerritorialDivision } from "~/utils/constants/mexicoData";

interface AutocompleteFieldProps {
  form: UseFormReturn<any>;
  fieldName: string;
  suggestions: TerritorialDivision[];
  placeholder?: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  isInvalid?: boolean;
  variant?: "flat" | "bordered" | "faded" | "underlined";
}

export const AutocompleteField: React.FC<AutocompleteFieldProps> = ({
  form,
  fieldName,
  suggestions,
  placeholder = "Escriba o seleccione una opción",
  label,
  required = false,
  disabled = false,
  isInvalid = false,
  variant = "bordered",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState(suggestions);
  const inputRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sincronizar con el valor del formulario
  const formValue = form.watch(fieldName);

  useEffect(() => {
    // Asegurarse de que el valor sea siempre un string
    const stringValue =
      typeof formValue === "string" ? formValue : formValue || "";
    if (stringValue !== inputValue) {
      setInputValue(stringValue);
    }
  }, [formValue, inputValue]);

  // Actualizar sugerencias filtradas cuando cambian las sugerencias
  useEffect(() => {
    setFilteredSuggestions(suggestions);
  }, [suggestions]);

  // Filtrar sugerencias basado en el input
  useEffect(() => {
    // Asegurarse de que inputValue sea un string
    const stringInput =
      typeof inputValue === "string" ? inputValue : String(inputValue || "");

    if (!stringInput || stringInput.length < 2) {
      setFilteredSuggestions(suggestions);
      return;
    }

    const normalizedInput = stringInput.toLowerCase().trim();
    const filtered = suggestions.filter(
      (item) =>
        item.label.toLowerCase().includes(normalizedInput) ||
        item.value.toLowerCase().includes(normalizedInput),
    );
    setFilteredSuggestions(filtered);
  }, [inputValue, suggestions]);

  // Manejar cambios en el input
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    form.setValue(fieldName, value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    // Mostrar dropdown cuando hay sugerencias y el usuario está escribiendo
    if (suggestions.length > 0 && !disabled) {
      setIsOpen(true);
    }
  };

  // Seleccionar una sugerencia
  const handleSelectSuggestion = async (suggestion: TerritorialDivision) => {
    setInputValue(suggestion.label);
    form.setValue(fieldName, suggestion.label, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });

    // Forzar re-validación
    setTimeout(async () => {
      await form.trigger(fieldName);
    }, 100);

    setIsOpen(false);
  };

  // Manejar focus - mostrar todas las opciones
  const handleFocus = () => {
    if (suggestions.length > 0 && !disabled) {
      setIsOpen(true);
    }
  };

  // Manejar clic en el botón de dropdown
  const handleToggleDropdown = () => {
    if (suggestions.length > 0 && !disabled) {
      setIsOpen(!isOpen);
    }
  };

  // Manejar blur
  const handleBlur = (e: React.FocusEvent) => {
    setTimeout(() => {
      if (!dropdownRef.current?.contains(e.relatedTarget as Node)) {
        setIsOpen(false);
      }
    }, 150);
  };

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative w-full">
      {/* Input principal con dropdown arrow */}
      <div className="relative">
        <AtInput
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          isDisabled={disabled}
          isRequired={required}
          variant={variant}
          errorMessage={form.formState.errors[fieldName]?.message as string}
          isInvalid={isInvalid || !!form.formState.errors[fieldName]}
          endContent={
            suggestions.length > 0 &&
            !disabled && (
              <button
                type="button"
                onClick={handleToggleDropdown}
                className="focus:outline-none text-gray-400 hover:text-gray-600 transition-colors"
                tabIndex={-1}
              >
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            )
          }
        />
      </div>

      {/* Dropdown de sugerencias */}
      {isOpen && suggestions.length > 0 && (
        <div
          ref={dropdownRef}
          className="z-50 absolute bg-white shadow-lg mt-1 border border-gray-300 rounded-md w-full max-h-60 overflow-y-auto"
        >
          {filteredSuggestions.length > 0
            ? filteredSuggestions.map((suggestion, index) => (
                <button
                  key={`${suggestion.value}-${index}`}
                  type="button"
                  onClick={() => handleSelectSuggestion(suggestion)}
                  className="hover:bg-blue-50 focus:bg-blue-50 px-3 py-2 border-gray-100 border-b last:border-b-0 focus:outline-none w-full text-left transition-colors"
                >
                  <div className="font-medium text-gray-900">
                    {suggestion.label}
                  </div>
                </button>
              ))
            : inputValue.length >= 2 && (
                <div className="px-3 py-2 text-gray-500 text-sm">
                  No se encontraron coincidencias. Puede escribir el nombre
                  manualmente.
                </div>
              )}
        </div>
      )}
    </div>
  );
};

export default AutocompleteField;
