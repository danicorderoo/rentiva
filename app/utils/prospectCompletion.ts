// Determina si una parte de la operación (inquilino, fiador u obligado
// solidario) tiene su información completa.
//
// `missingFields` es la fuente de verdad: el backend la llena con lo que falta y
// la deja vacía cuando ya no falta nada. El flag `isCompletedInformation` no
// siempre se calcula para el fiador/obligado (puede llegar `false`/`null` aun
// cuando `missingFields` está vacío), por eso NO se puede usar solo. Una parte
// se considera completa si el backend la marcó como completa O si no reporta
// campos faltantes.
export function isPartyComplete(
  party?: {
    isCompletedInformation?: boolean | null;
    missingFields?: string[] | null;
  } | null,
): boolean {
  if (!party) return false;
  return Boolean(party.isCompletedInformation) || !hasMissingFields(party);
}

// Verdadero solo si la parte tiene campos faltantes reportados por el backend.
export function hasMissingFields(party?: {
  missingFields?: string[] | null;
} | null): boolean {
  return (party?.missingFields?.length ?? 0) > 0;
}
