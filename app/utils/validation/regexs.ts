/**
 * Expresiones regulares reutilizables para validaciones
 * Centralizadas para mantener consistencia en toda la aplicación
 */

// ==================== DATOS PERSONALES ====================

/**
 * Email: Validación estándar de correo electrónico
 * Permite letras, números, puntos, guiones y símbolos comunes
 */
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/**
 * Teléfono México: 10 dígitos exactos
 * Acepta solo números, sin espacios ni caracteres especiales
 */
export const PHONE_MX_REGEX = /^\d{10}$/;

/**
 * Teléfono México con formato: Permite diferentes formatos comunes
 * Ejemplos: 5512345678, 55-1234-5678, 55 1234 5678, (55) 1234-5678
 */
export const PHONE_MX_FORMATTED_REGEX =
  /^(\(?\d{2}\)?[-.\s]?)?\d{4}[-.\s]?\d{4}$/;

/**
 * Teléfono internacional: Permite código de país opcional
 * Ejemplos: +52 55 1234 5678, +1 555 123 4567
 */
export const PHONE_INTERNATIONAL_REGEX =
  /^(\+\d{1,3}[-.\s]?)?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;

/**
 * RFC Persona Física: 13 caracteres (CURP sin dígito verificador)
 * Formato: 4 letras + 6 números + 3 caracteres alfanuméricos
 */
export const RFC_PERSON_REGEX = /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/;

/**
 * RFC Persona Moral: 12 caracteres
 * Formato: 3 letras + 6 números + 3 caracteres alfanuméricos
 */
export const RFC_COMPANY_REGEX = /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/;

/**
 * RFC General: Acepta tanto persona física como moral
 */
export const RFC_GENERAL_REGEX = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{2,3}$/;

/**
 * CURP: 18 caracteres exactos
 * Formato completo de Clave Única de Registro de Población
 */
export const CURP_REGEX =
  /^[A-Z]{1}[AEIOU]{1}[A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HM](AS|BC|BS|CC|CL|CM|CS|CH|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[A-Z0-9]{1}\d{1}$/;

/**
 * Nombre: Solo letras, espacios, acentos y algunos caracteres especiales
 * Permite nombres con acentos, diéresis y apostrofes
 */
export const NAME_REGEX = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s'.-]+$/;

/**
 * Nombre simple: Solo letras y espacios (más restrictivo)
 */
export const NAME_SIMPLE_REGEX = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s]+$/;

/**
 * Nombre comercial: Letras, números, espacios, acentos y puntuación común en
 * nombres de negocios (& . , ' # ( ) / -)
 * Ejemplos: Grupo R&G, Farmacias 24/7, Inmobiliaria 3B
 */
export const COMMERCIAL_NAME_REGEX =
  /^[a-zA-Z0-9À-ÿ\s&.,'#()/-]+$/;

// ==================== DIRECCIONES ====================

/**
 * Código Postal México: 5 dígitos exactos
 */
export const POSTAL_CODE_MX_REGEX = /^\d{5}$/;

/**
 * Número exterior: Números y letras (para direcciones como 123A, 45-B)
 */
export const EXTERIOR_NUMBER_REGEX = /^[0-9]+[A-Za-z]?(-[A-Za-z0-9]+)?$/;

/**
 * Número interior: Números, letras y algunos caracteres especiales
 * Ejemplos: 1, A, 2B, Depto 3, PH-1
 */
export const INTERIOR_NUMBER_REGEX = /^[A-Za-z0-9\s\-\.]+$/;

/**
 * Calle/Dirección: Letras, números, espacios y caracteres comunes en direcciones
 */
export const STREET_REGEX = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s0-9\.\,\-\#]+$/;

// ==================== DATOS BANCARIOS ====================

/**
 * CLABE: 18 dígitos exactos
 * Clave Bancaria Estandarizada para transferencias
 */
export const CLABE_REGEX = /^\d{18}$/;

/**
 * Número de cuenta bancaria: Entre 10 y 20 dígitos
 */
export const BANK_ACCOUNT_REGEX = /^\d{10,20}$/;

/**
 * Tarjeta de crédito: Formatos comunes (Visa, MasterCard, American Express)
 */
export const CREDIT_CARD_REGEX =
  /^(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|3[0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12})$/;

// ==================== INMOBILIARIO ====================

/**
 * Superficie/Área: Números decimales con hasta 2 decimales
 * Ejemplos: 120, 120.5, 120.50
 */
export const AREA_REGEX = /^\d+(\.\d{1,2})?$/;

/**
 * Precio/Monto: Números con hasta 2 decimales, permite comas como separadores de miles
 * Ejemplos: 1000, 1,000, 1000.50, 1,000.50
 */
export const PRICE_REGEX = /^\d{1,3}(,\d{3})*(\.\d{2})?$/;

/**
 * Porcentaje: Números del 0 al 100 con hasta 2 decimales
 * Ejemplos: 15, 15.5, 100, 0.25
 */
export const PERCENTAGE_REGEX = /^(100(\.00?)?|[1-9]?\d(\.\d{1,2})?)$/;

// ==================== DOCUMENTOS Y IDENTIFICACIÓN ====================

/**
 * Pasaporte mexicano: Formato estándar
 * Ejemplos: G12345678, A12345678
 */
export const PASSPORT_MX_REGEX = /^[A-Z]\d{8}$/;

/**
 * INE/IFE: Formato de credencial de elector
 * Ejemplos: ABCD123456H700, WXYZ987654M200
 */
export const INE_REGEX = /^[A-Z]{4}\d{6}[HM]\d{3}$/;

/**
 * Licencia de conducir: Formato general alfanumérico
 */
export const DRIVER_LICENSE_REGEX = /^[A-Z0-9]{8,15}$/;

// ==================== FECHAS Y TIEMPO ====================

/**
 * Fecha formato DD/MM/YYYY
 */
export const DATE_DD_MM_YYYY_REGEX =
  /^(0[1-9]|[12]\d|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

/**
 * Fecha formato YYYY-MM-DD (ISO)
 */
export const DATE_YYYY_MM_DD_REGEX =
  /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;

/**
 * Hora formato HH:MM (24 horas)
 */
export const TIME_24H_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

/**
 * Hora formato HH:MM AM/PM (12 horas)
 */
export const TIME_12H_REGEX = /^(0?[1-9]|1[0-2]):([0-5]\d)\s?(AM|PM)$/i;

// ==================== TEXTO Y CONTENIDO ====================

/**
 * Solo números: Enteros positivos
 */
export const NUMBERS_ONLY_REGEX = /^\d+$/;

/**
 * Solo letras: Sin números ni caracteres especiales
 */
export const LETTERS_ONLY_REGEX = /^[a-zA-ZÀ-ÿ\u00f1\u00d1]+$/;

/**
 * Alfanumérico: Solo letras y números
 */
export const ALPHANUMERIC_REGEX = /^[a-zA-Z0-9À-ÿ\u00f1\u00d1]+$/;

/**
 * Alfanumérico con espacios: Letras, números y espacios
 */
export const ALPHANUMERIC_SPACES_REGEX = /^[a-zA-Z0-9À-ÿ\u00f1\u00d1\s]+$/;

/**
 * URL: Validación básica de URLs
 */
export const URL_REGEX =
  /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
/**
 *
 * WWW_URL: Validación básica de URLs
 */
export const WWW_URL_REGEX = /^www\.[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

/**
 * Contraseña fuerte: Al menos 8 caracteres, una mayúscula, una minúscula, un número
 * Permite letras, números y caracteres especiales comunes
 */
export const STRONG_PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&.#_-]{8,}$/;

// ==================== EXPORT DEFAULT ====================

/**
 * Objeto con todas las expresiones regulares para fácil importación
 */
export const REGEX_PATTERNS = {
  // Datos personales
  EMAIL: EMAIL_REGEX,
  PHONE_MX: PHONE_MX_REGEX,
  PHONE_MX_FORMATTED: PHONE_MX_FORMATTED_REGEX,
  PHONE_INTERNATIONAL: PHONE_INTERNATIONAL_REGEX,
  RFC_PERSON: RFC_PERSON_REGEX,
  RFC_COMPANY: RFC_COMPANY_REGEX,
  RFC_GENERAL: RFC_GENERAL_REGEX,
  CURP: CURP_REGEX,
  NAME: NAME_REGEX,
  NAME_SIMPLE: NAME_SIMPLE_REGEX,
  COMMERCIAL_NAME: COMMERCIAL_NAME_REGEX,

  // Direcciones
  POSTAL_CODE_MX: POSTAL_CODE_MX_REGEX,
  EXTERIOR_NUMBER: EXTERIOR_NUMBER_REGEX,
  INTERIOR_NUMBER: INTERIOR_NUMBER_REGEX,
  STREET: STREET_REGEX,

  // Datos bancarios
  CLABE: CLABE_REGEX,
  BANK_ACCOUNT: BANK_ACCOUNT_REGEX,
  CREDIT_CARD: CREDIT_CARD_REGEX,

  // Inmobiliario
  AREA: AREA_REGEX,
  PRICE: PRICE_REGEX,
  PERCENTAGE: PERCENTAGE_REGEX,

  // Documentos
  PASSPORT_MX: PASSPORT_MX_REGEX,
  INE: INE_REGEX,
  DRIVER_LICENSE: DRIVER_LICENSE_REGEX,

  // Fechas y tiempo
  DATE_DD_MM_YYYY: DATE_DD_MM_YYYY_REGEX,
  DATE_YYYY_MM_DD: DATE_YYYY_MM_DD_REGEX,
  TIME_24H: TIME_24H_REGEX,
  TIME_12H: TIME_12H_REGEX,

  // Texto general
  NUMBERS_ONLY: NUMBERS_ONLY_REGEX,
  LETTERS_ONLY: LETTERS_ONLY_REGEX,
  ALPHANUMERIC: ALPHANUMERIC_REGEX,
  ALPHANUMERIC_SPACES: ALPHANUMERIC_SPACES_REGEX,
  URL: URL_REGEX,
  STRONG_PASSWORD: STRONG_PASSWORD_REGEX,
};

export default REGEX_PATTERNS;
