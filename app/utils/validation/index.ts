/**
 * Barrel export para utilidades de validación
 * Facilita las importaciones desde otros archivos
 */

// Exportar todas las expresiones regulares
export * from "./regexs";

// Exportar todas las funciones helper
export * from "./validation-helpers";

// Re-exportar el objeto REGEX_PATTERNS como default
export { default as REGEX_PATTERNS } from "./regexs";
