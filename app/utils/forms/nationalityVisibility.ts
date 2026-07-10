// Visibilidad condicional del documento migratorio según la nacionalidad.
// Se reutiliza en los formularios de prospecto, fiador y obligado solidario.
//
// El apartado de documento migratorio solo aplica a extranjeros
// (nacionalidad === "FOREIGN").
//
// - `hideImmigrationDocument` se usa como `hidden` en OrForm cuando la
//   nacionalidad está en el mismo formulario (devuelve `true` para ocultar).
// - `isForeign` se usa para filtrar el campo a nivel de componente cuando la
//   nacionalidad vive en otro paso (se lee desde el store).

const FOREIGN = "FOREIGN";

export const isForeign = (nationality?: string | null): boolean =>
  nationality === FOREIGN;

// Oculta el documento migratorio salvo cuando la nacionalidad es extranjera.
export const hideImmigrationDocument = (values: any): boolean =>
  !isForeign(values?.nationality);
