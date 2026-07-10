import { CotizacionFiltersInput } from "~/api/cotizacion/types";
import { CalendarDate } from "@internationalized/date";

/**
 * Transforma los filtros del formato OrFilter al formato CotizacionFiltersInput
 */
export const transformOrFiltersToCotizacionFilters = (
  orFilters: any,
): CotizacionFiltersInput | null => {
  if (!orFilters) return null;

  const filters: CotizacionFiltersInput = {};

  // Cuenta responsable
  if (
    orFilters.responsibleAccounts &&
    Array.isArray(orFilters.responsibleAccounts) &&
    orFilters.responsibleAccounts.length > 0
  ) {
    filters.responsibleAccounts = orFilters.responsibleAccounts;
  }

  // Cobertura (IDs de productos)
  if (
    orFilters.coverageIds &&
    Array.isArray(orFilters.coverageIds) &&
    orFilters.coverageIds.length > 0
  ) {
    filters.coverageIds = orFilters.coverageIds;
  }

  // Tipo de inmueble
  if (
    orFilters.propertyTypes &&
    Array.isArray(orFilters.propertyTypes) &&
    orFilters.propertyTypes.length > 0
  ) {
    filters.propertyTypes = orFilters.propertyTypes;
  }

  // Rango de renta
  if (orFilters.rentRange) {
    const { min, max } = orFilters.rentRange;
    if (min !== null || max !== null) {
      filters.rentRange = {
        min: min !== null ? Number(min) : null,
        max: max !== null ? Number(max) : null,
      };
    }
  }

  // Es renovación
  if (orFilters.isRenewal !== null && orFilters.isRenewal !== undefined) {
    filters.isRenewal = orFilters.isRenewal;
  }

  // Fecha de creación
  if (orFilters.createdAtRange) {
    const { start, end } = orFilters.createdAtRange;
    if (start || end) {
      filters.createdAtRange = {
        from: start ? calendarDateToISO(start) : null,
        to: end ? calendarDateToISO(end) : null,
      };
    }
  }

  // Motivos de archivo
  if (
    orFilters.archiveReasons &&
    Array.isArray(orFilters.archiveReasons) &&
    orFilters.archiveReasons.length > 0
  ) {
    filters.archiveReasons = orFilters.archiveReasons;
  }

  // Fecha de archivo
  if (orFilters.archivedAtRange) {
    const { start, end } = orFilters.archivedAtRange;
    if (start || end) {
      filters.archivedAtRange = {
        from: start ? calendarDateToISO(start) : null,
        to: end ? calendarDateToISO(end) : null,
      };
    }
  }

  // Si no hay filtros activos, retornar null
  if (Object.keys(filters).length === 0) {
    return null;
  }

  return filters;
};

/**
 * Convierte un CalendarDate a string ISO
 */
const calendarDateToISO = (date: CalendarDate | null): string | null => {
  if (!date) return null;
  return `${date.year}-${String(date.month).padStart(2, "0")}-${String(
    date.day,
  ).padStart(2, "0")}`;
};
