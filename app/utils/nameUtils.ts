/**
 * Utilidades para repartir y reconstruir nombres y apellidos compuestos.
 *
 * El backend almacena el nombre completo en `name` y los apellidos en
 * `surename`, pero los formularios los muestran en campos separados
 * (primer/segundo nombre, primer/segundo apellido). Estos helpers convierten
 * entre ambas representaciones dividiendo/uniendo por espacios.
 */

/**
 * Divide un texto en `[primera palabra, resto]`.
 * Ej: "Juan Carlos Alberto" => ["Juan", "Carlos Alberto"].
 * Si no hay segunda palabra, el resto es "".
 */
export const splitFirstAndRest = (
  value?: string | null
): [string, string] => {
  const parts = String(value ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return ["", ""];

  const [first, ...rest] = parts;
  return [first, rest.join(" ")];
};
