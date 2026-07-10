export const GRANTED_STATUSES = new Set([
  "GRANTED",
  "COMPLETED",
  "ACTIVE",
  "CALIFIED_APPROVED",
  "APPROVED",
]);

export const DENIED_STATUSES = new Set([
  "DENIED",
  "REJECTED",
  "CALIFIED_REJECTED",
]);

export function isGrantedStatus(s?: string | null) {
  return !!s && GRANTED_STATUSES.has(s);
}

export function isDeniedStatus(s?: string | null) {
  return !!s && DENIED_STATUSES.has(s);
}

export function asertaChipColor(
  s?: string | null,
): "green1" | "fbRed2" | "blue4" | "fbYellow1" {
  if (isGrantedStatus(s)) return "green1";
  if (isDeniedStatus(s)) return "fbRed2";
  if (s === "PENDING" || s === "ASERTA_PENDING") return "blue4";
  return "fbYellow1";
}

export const ASERTA_STATUS_LABELS: Record<string, string> = {
  ASERTA_PENDING: "Investigación pendiente",
  PENDING: "Pendiente",
  ACTIVE: "Activo",
  COMPLETED: "Completado",
  GRANTED: "Aprobado",
  CALIFIED_APPROVED: "Aprobado",
  APPROVED: "Aprobado",
  DENIED: "Denegado",
  REJECTED: "Denegado",
  CALIFIED_REJECTED: "Denegado",
  CALIFIED_NEEDS_REVIEW: "En revisión",
};

export function asertaStatusLabel(s?: string | null): string {
  if (!s) return "Requiere obligado solidario";
  return ASERTA_STATUS_LABELS[s] ?? s;
}
