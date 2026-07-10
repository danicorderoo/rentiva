// Opciones de ocupación (por situación laboral en México) y visibilidad
// condicional de los datos de empresa.
//
// Se reutiliza en los formularios de prospecto, fiador y obligado solidario.
// Cuando la ocupación es "Jubilado / Pensionado" se ocultan los campos de
// empresa y teléfono de empresa (no aplican a un jubilado).

/** Valor de ocupación "jubilado": oculta los datos de empresa. */
export const RETIRED_OCCUPATION = "Jubilado / Pensionado";

/**
 * Opciones de ocupación por situación laboral. El `value` se guarda tal cual
 * (texto legible) para mantener consistencia con cómo se muestra la ocupación
 * en resúmenes, PDFs, etc.
 */
export const OCCUPATION_OPTIONS = [
  {
    value: "Empleado (relación de dependencia)",
    label: "Empleado (relación de dependencia)",
  },
  {
    value: "Independiente / Por cuenta propia",
    label: "Independiente / Por cuenta propia",
  },
  {
    value: "Empresario / Dueño de negocio",
    label: "Empresario / Dueño de negocio",
  },
  { value: RETIRED_OCCUPATION, label: "Jubilado / Pensionado" },
  { value: "Estudiante", label: "Estudiante" },
  { value: "Labores del hogar", label: "Labores del hogar" },
  { value: "Desempleado", label: "Desempleado" },
  { value: "Otro", label: "Otro" },
];

/** Indica si la ocupación corresponde a jubilado/pensionado. */
export const isRetired = (occupation?: string | null): boolean =>
  occupation === RETIRED_OCCUPATION;

/**
 * `hidden` para OrForm: oculta los datos de empresa cuando la ocupación
 * (`workData.occupation`) es jubilado/pensionado.
 */
export const hideCompanyIfRetired = (values: any): boolean =>
  isRetired(values?.workData?.occupation);
