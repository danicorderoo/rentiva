import type { Transaction } from "~/api/transactions/types";
import {
  drawDivider,
  drawField,
  drawHeader,
  drawSection,
  drawSubHeader,
  fmt,
  fmtCurrency,
  fmtDate,
  MARGIN,
} from "./pdfHelpers";

const PROPERTY_USE_LABEL: Record<string, string> = {
  HOUSE: "Casa habitación",
  LOCAL: "Local comercial",
  GARAGE: "Garage",
  OFFICE: "Oficina",
  LAND: "Terreno",
  OTHER: "Otro",
};

const STATUS_LABEL: Record<string, string> = {
  DRAFT: "Borrador",
  NEW: "Nuevo",
  DATA: "Datos",
  RESEARCH: "Investigación",
  UNSIGNED: "Sin firma",
  SIGNED: "Firmado",
  ACTIVE: "Activo",
  RENEWAL_PENDING: "Renovación pendiente",
  CONTRACT_REVIEW: "Revisión de contrato",
  EXPIRED: "Expirado",
  LAWSUIT: "Litigio",
  ARCHIVED: "Archivado",
  CLAIM: "Reclamación",
  DELETED: "Eliminado",
  ASERTA_PENDING: "Fidenza pendiente",
};

export async function generateTransactionPDF(
  operation: Transaction,
  prospects?: any[] | null
): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const internalId = (operation as any).internalId
    ? `ID: ${(operation as any).internalId}`
    : undefined;

  let y = drawHeader(doc, "Resumen de Transacción", internalId);

  // ── Propietario ─────────────────────────────────────────────────────────────
  const owner = (operation as any)?.owner?.owner ?? (operation as any)?.owner;
  if (owner) {
    y = drawSection(doc, "PROPIETARIO", y);
    const fullName = [owner.name, owner.surename || owner.legalName]
      .filter(Boolean)
      .join(" ");
    y = drawField(doc, "Nombre", fmt(fullName), y);
    y = drawField(doc, "Correo electrónico", fmt(owner.email), y);
    y = drawField(doc, "Teléfono", fmt(owner.phone), y);
    if (owner.localPhone) y = drawField(doc, "Tel. local", fmt(owner.localPhone), y);
    y += 4;
  }

  // ── Propiedad ────────────────────────────────────────────────────────────────
  const prop = (operation as any).rentalProperty;
  if (prop) {
    y = drawSection(doc, "PROPIEDAD EN RENTA", y);
    const addressLine = [prop.street, prop.exteriorNumber, prop.interiorNumber]
      .filter(Boolean)
      .join(" ");
    y = drawField(doc, "Dirección", fmt(addressLine), y);
    y = drawField(doc, "Colonia", fmt(prop.neighborhood || prop.colonia), y);
    y = drawField(doc, "Estado", fmt(prop.state), y);
    y = drawField(doc, "Municipio", fmt(prop.municipality || prop.city), y);
    y = drawField(doc, "Código postal", fmt(prop.postalCode || prop.zip), y);
    if (prop.area) y = drawField(doc, "Superficie", `${prop.area} m²`, y);
    if (prop.rooms) y = drawField(doc, "Habitaciones", String(prop.rooms), y);
    if (prop.bathrooms) y = drawField(doc, "Baños", String(prop.bathrooms), y);
    y += 4;
  }

  // ── Detalles del arrendamiento ───────────────────────────────────────────────
  const lease = (operation as any).leaseDetails;
  if (lease) {
    y = drawSection(doc, "DETALLES DEL ARRENDAMIENTO", y);
    if (lease.monthlyRent) y = drawField(doc, "Renta mensual", fmtCurrency(lease.monthlyRent), y);
    if (lease.amount) y = drawField(doc, "Monto póliza", fmtCurrency(lease.amount), y);
    if (lease.startDate) y = drawField(doc, "Fecha inicio", fmtDate(lease.startDate), y);
    if (lease.endDate) y = drawField(doc, "Fecha fin", fmtDate(lease.endDate), y);
    if (lease.durationInMonths) y = drawField(doc, "Duración", `${lease.durationInMonths} meses`, y);
    if (lease.propertyUse)
      y = drawField(doc, "Uso del inmueble", PROPERTY_USE_LABEL[lease.propertyUse] ?? lease.propertyUse, y);
    y += 4;
  }

  // ── Inquilinos / prospectos ──────────────────────────────────────────────────
  const validProspects = (prospects ?? []).filter(Boolean);
  if (validProspects.length > 0) {
    y = drawSection(doc, "INQUILINOS / PROSPECTOS", y);
    validProspects.forEach((p: any, i: number) => {
      const prospect = p.prospect ?? p;
      const name = [prospect.name, prospect.surename]
        .filter(Boolean)
        .join(" ");
      y = drawSubHeader(
        doc,
        `${i + 1}. ${name || prospect.legalName || "Sin nombre"}`,
        y
      );
      y = drawField(doc, "Correo", fmt(prospect.email), y);
      y = drawField(doc, "Teléfono", fmt(prospect.phone), y);
      y = drawField(
        doc,
        "Información",
        p.isCompletedInformation ? "Completa" : "Incompleta",
        y
      );
      if (i < validProspects.length - 1) y = drawDivider(doc, y);
    });
    y += 4;
  }

  // ── Estado ───────────────────────────────────────────────────────────────────
  y = drawSection(doc, "ESTADO DE LA TRANSACCIÓN", y);
  y = drawField(doc, "Estado", STATUS_LABEL[(operation as any).status] ?? fmt((operation as any).status), y);
  y = drawField(doc, "Producto", fmt((operation as any).product?.name), y);

  // ── Footer ───────────────────────────────────────────────────────────────────
  const pageCount = (doc.internal as any).getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    const pageH = doc.internal.pageSize.getHeight();
    doc.setFontSize(8);
    doc.setTextColor(180, 180, 180);
    doc.text(
      `Página ${i} de ${pageCount}  ·  Generado por Rentiva`,
      MARGIN,
      pageH - 8
    );
  }

  const filename = `transaccion-${(operation as any).internalId ?? (operation as any).id ?? "resumen"}.pdf`;
  doc.save(filename);
}
