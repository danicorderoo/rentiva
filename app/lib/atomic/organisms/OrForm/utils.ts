/**
 * Construye el path completo para un campo dentro de un field array
 * @param arrayName - Nombre del array en el formulario
 * @param index - Índice del elemento en el array
 * @param fieldName - Nombre del campo dentro del elemento
 * @returns Path completo en formato "arrayName.index.fieldName"
 */
export const buildFieldPath = (
  arrayName: string,
  index: number,
  fieldName: string,
): string => {
  if (!arrayName || arrayName.trim() === "") {
    throw new Error("arrayName cannot be empty");
  }
  if (index < 0) {
    throw new Error("index must be non-negative");
  }
  if (!fieldName || fieldName.trim() === "") {
    throw new Error("fieldName cannot be empty");
  }

  return `${arrayName}.${index}.${fieldName}`;
};

/**
 * Evalúa defaultValues, ejecutándolo si es una función
 */
export const evaluateDefaultValues = <T>(defaultValues: T | (() => T)): T => {
  return typeof defaultValues === "function"
    ? (defaultValues as () => T)()
    : defaultValues;
};
