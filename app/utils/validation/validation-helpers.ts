/**
 * Funciones helper para validaciones
 * Utilidades reutilizables para procesamiento y validación de datos
 */

import {
  EMAIL_REGEX,
  PHONE_MX_REGEX,
  RFC_PERSON_REGEX,
  RFC_COMPANY_REGEX,
  RFC_GENERAL_REGEX,
  CLABE_REGEX,
} from "./regexs";

// ==================== MENSAJES DE VALIDACIÓN ====================

/**
 * Mensajes de validación estandarizados
 */
export const VALIDATION_MESSAGES = {
  REQUIRED: "Este campo es requerido",
  INVALID_EMAIL: "Ingrese un correo electrónico válido",
  INVALID_PHONE: "Ingrese un teléfono válido de 10 dígitos",
  INVALID_RFC: "Ingrese un RFC válido",
  INVALID_CLABE: "Ingrese una CLABE válida de 18 dígitos",
  INVALID_POSTAL_CODE: "Ingrese un código postal válido de 5 dígitos",
  PASSWORD_STRONG:
    "La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula y un número",
  MIN_LENGTH: (length: number) => `Debe tener al menos ${length} caracteres`,
  MAX_LENGTH: (length: number) => `No debe exceder ${length} caracteres`,
  INVALID_FORMAT: "Formato inválido",
  SELECT_OPTION: "Debe seleccionar una opción",
  INVALID_OPTION: "Seleccione una opción válida",
};

// ==================== FUNCIONES HELPER BÁSICAS ====================

/**
 * Función helper para validar si un string coincide con un regex
 */
export const validateWithRegex = (value: string, regex: RegExp): boolean => {
  if (!value || typeof value !== "string") return false;
  return regex.test(value.trim());
};

/**
 * Función helper para limpiar un string antes de validar
 */
export const cleanString = (value: string): string => {
  if (!value || typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ");
};

/**
 * Función helper para limpiar números (quitar espacios, comas, etc.)
 */
export const cleanNumber = (value: string): string => {
  if (!value || typeof value !== "string") return "";
  return value.replace(/[\s,]/g, "");
};

/**
 * Función helper para formatear teléfono mexicano
 */
export const formatPhoneMX = (phone: string): string => {
  const cleaned = cleanNumber(phone);
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
};

/**
 * Función helper para formatear RFC (convertir a mayúsculas)
 */
export const formatRFC = (rfc: string): string => {
  return rfc.toUpperCase().trim();
};

// ==================== VALIDACIONES PARA CAMPOS SELECT ====================

/**
 * Validar que un campo select tenga un valor seleccionado
 */
export const isSelectEmpty = (value: any): boolean => {
  return (
    value == null ||
    value === "" ||
    value === undefined ||
    (Array.isArray(value) && value.length === 0) ||
    (typeof value === "string" && value.trim() === "")
  );
};

/**
 * Validar que el valor seleccionado esté en las opciones válidas
 */
export const isValidSelectOption = (
  value: any,
  validOptions: string[]
): boolean => {
  if (isSelectEmpty(value)) return false;
  return validOptions.includes(value);
};

/**
 * Crear validación para campo select requerido
 */
export const createSelectValidation = (
  fieldName: string,
  validOptions?: string[]
) => ({
  required: `${fieldName} es requerido`,
  validate: {
    notEmpty: (value: any) => {
      if (isSelectEmpty(value)) {
        return `Debe seleccionar ${fieldName.toLowerCase()}`;
      }
      return true;
    },
    ...(validOptions && {
      validOption: (value: any) => {
        if (value && !isValidSelectOption(value, validOptions)) {
          return "Seleccione una opción válida";
        }
        return true;
      },
    }),
  },
});

// ==================== VALIDACIONES COMPUESTAS ====================

/**
 * Validar email con múltiples criterios
 */
export const isValidEmail = (email: string): boolean => {
  return validateWithRegex(email, EMAIL_REGEX) && email.length <= 254;
};

/**
 * Validar teléfono mexicano (acepta diferentes formatos)
 */
export const isValidPhoneMX = (phone: string): boolean => {
  const cleaned = cleanNumber(phone);
  return validateWithRegex(cleaned, PHONE_MX_REGEX);
};

/**
 * Validar RFC según tipo (persona física o moral)
 */
export const isValidRFC = (
  rfc: string,
  type: "person" | "company" | "any" = "any"
): boolean => {
  const formatted = formatRFC(rfc);

  switch (type) {
    case "person":
      return validateWithRegex(formatted, RFC_PERSON_REGEX);
    case "company":
      return validateWithRegex(formatted, RFC_COMPANY_REGEX);
    case "any":
    default:
      return validateWithRegex(formatted, RFC_GENERAL_REGEX);
  }
};

// ==================== VALIDACIONES DE DINERO ====================

/**
 * Monto mínimo aceptado en campos de dinero.
 * Son pesos mexicanos, por lo que se exige un mínimo de 4 dígitos (>= 1000).
 */
export const MONEY_MIN_AMOUNT = 1000;

/**
 * Convierte el valor de un campo de dinero a número, removiendo el símbolo de
 * moneda, separadores de miles y espacios. Devuelve NaN si está vacío o no es
 * numérico.
 */
export const parseMoney = (value: unknown): number => {
  const cleaned = String(value ?? "").replace(/[\s,$]/g, "");
  if (cleaned === "") return NaN;
  return Number(cleaned);
};

/**
 * Validar que un valor sea un monto de dinero válido (>= MONEY_MIN_AMOUNT).
 */
export const isValidMoney = (
  value: unknown,
  min: number = MONEY_MIN_AMOUNT
): boolean => {
  const num = parseMoney(value);
  return !isNaN(num) && num >= min;
};

/**
 * Crear reglas de validación (react-hook-form) para un campo de dinero.
 * Exige un mínimo de 4 dígitos (>= $1,000) por tratarse de pesos mexicanos.
 *
 * - Si `required` es `true`, un valor vacío falla con el mensaje de requerido.
 * - Si `required` es `false`, un valor vacío es válido, pero si se ingresa algo
 *   debe ser un monto >= `min`.
 */
export const moneyRules = (
  options: { required?: boolean; min?: number } = {}
) => {
  const { required = true, min = MONEY_MIN_AMOUNT } = options;
  const minMessage = `El monto debe ser de al menos $${min.toLocaleString(
    "es-MX"
  )} (mínimo ${String(min).length} dígitos)`;

  return {
    ...(required && { required: VALIDATION_MESSAGES.REQUIRED }),
    validate: {
      validMoney: (value: unknown) => {
        const raw = String(value ?? "").trim();
        if (raw === "") return required ? VALIDATION_MESSAGES.REQUIRED : true;
        const num = parseMoney(raw);
        if (isNaN(num)) return "Ingrese un monto válido";
        if (num < min) return minMessage;
        return true;
      },
    },
  };
};

/**
 * Validar CLABE con dígito verificador
 */
export const isValidCLABE = (clabe: string): boolean => {
  if (!validateWithRegex(clabe, CLABE_REGEX)) return false;

  // Algoritmo de validación del dígito verificador de CLABE
  const weights = [3, 7, 1, 3, 7, 1, 3, 7, 1, 3, 7, 1, 3, 7, 1, 3, 7];
  let sum = 0;

  for (let i = 0; i < 17; i++) {
    sum += parseInt(clabe[i]) * weights[i];
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === parseInt(clabe[17]);
};
