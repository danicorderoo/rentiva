// Visibilidad condicional de la sección del cónyuge según el estado civil.
// Se reutiliza en los formularios de prospecto, fiador y obligado solidario.
//
// - Los "Datos del cónyuge" se muestran solo cuando existe pareja actual:
//   casado (MARRIED) o unión libre (DOMESTIC_PARTNERSHIP).
// - El acta de matrimonio se muestra únicamente cuando está casado (MARRIED).
//
// Las funciones devuelven `true` para OCULTAR el campo (contrato de `hidden`
// en OrForm), por lo que campos ocultos no se renderizan ni se validan.

const MARRIED = "MARRIED";
const DOMESTIC_PARTNERSHIP = "DOMESTIC_PARTNERSHIP";

export const isMarried = (status?: string | null): boolean =>
  status === MARRIED;

export const hasSpouse = (status?: string | null): boolean =>
  status === MARRIED || status === DOMESTIC_PARTNERSHIP;

// Las funciones de `hidden` reciben los valores del formulario (FieldValues).
// Se tipa el parámetro como `any` para coincidir con la firma esperada por
// OrForm sin romper la varianza de funciones de strictFunctionTypes.

// Oculta los datos del cónyuge salvo en casado o unión libre.
export const hideSpouseFields = (values: any): boolean =>
  !hasSpouse(values?.maritalStatus);

// Oculta el acta de matrimonio salvo cuando está casado.
export const hideMarriageCertificate = (values: any): boolean =>
  !isMarried(values?.maritalStatus);
