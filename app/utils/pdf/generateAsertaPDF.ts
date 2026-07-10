import type { Transaction } from "~/api/transactions/types";
import {
  drawDivider,
  drawField,
  drawHeader,
  drawSection,
  drawSubHeader,
  fmt,
  fmtCurrency,
  MARGIN,
} from "./pdfHelpers";

const ASERTA_STATUS_LABEL: Record<string, string> = {
  ASERTA_PENDING: "Pendiente Fidenza",
  PENDING: "Pendiente",
  BIOMETRY_PENDING: "Biometría pendiente",
  FACTURACION_PENDING: "Facturación pendiente",
  CONTRACT_REVIEW: "Revisión de contrato",
  SIGNATURE: "Firma",
  SEND_POLICY: "Enviar póliza",
  ACTIVE: "Activo",
  COMPLETED: "Completado",
};

const ASERTA_STEPS = [
  "Datos renta",
  "Datos inquilino",
  "Investigación",
  "Biometría",
  "Facturación",
  "Revisión contrato",
  "Firma",
  "Enviar póliza",
  "Vigente",
];

function getStepIndex(status?: string | null): number {
  switch (status) {
    case "ASERTA_PENDING":
    case "PENDING":
      return 1;
    case "BIOMETRY_PENDING":
      return 2;
    case "FACTURACION_PENDING":
      return 3;
    case "CONTRACT_REVIEW":
      return 4;
    case "SIGNATURE":
      return 5;
    case "SEND_POLICY":
      return 6;
    case "ACTIVE":
    case "COMPLETED":
      return 7;
    default:
      return 0;
  }
}

export async function generateAsertaPDF(
  operation: Transaction,
  asertaCaseData?: any,
  prospects?: any[] | null
): Promise<void> {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const asertaCase = (operation as any).asertaCase;
  const caseId = asertaCase?._id ? `Caso: ${asertaCase._id}` : undefined;

  let y = drawHeader(doc, "Resumen de Caso Fidenza", caseId);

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
    y += 4;
  }

  // ── Caso Aserta ──────────────────────────────────────────────────────────────
  if (asertaCase) {
    y = drawSection(doc, "CASO FIDENZA", y);
    const statusLabel =
      ASERTA_STATUS_LABEL[asertaCase.status ?? ""] ?? fmt(asertaCase.status);
    y = drawField(doc, "Estado", statusLabel, y);

    const stepIdx = getStepIndex(asertaCase.status);
    if (stepIdx > 0) {
      const stepLabel = ASERTA_STEPS[stepIdx - 1] ?? "";
      y = drawField(doc, "Etapa actual", `${stepIdx}. ${stepLabel}`, y);
    }

    y = drawField(doc, "Email del prospecto", fmt(asertaCase.prospectEmail), y);

    if (asertaCase.rent)
      y = drawField(doc, "Renta", fmtCurrency(asertaCase.rent), y);
    if (asertaCase.capacidadRenta)
      y = drawField(doc, "Capacidad de renta", fmtCurrency(asertaCase.capacidadRenta), y);
    if (asertaCase.buroScore)
      y = drawField(doc, "Score Buró", fmt(asertaCase.buroScore), y);
    y += 4;
  }

  // ── Cotización Aserta ────────────────────────────────────────────────────────
  const cotizacion =
    asertaCaseData?.getAsertaCaseById?.asertaCotizacion ??
    asertaCase?.asertaCotizacion;
  if (cotizacion) {
    y = drawSection(doc, "COTIZACIÓN", y);
    if (cotizacion.meses)
      y = drawField(doc, "Duración", `${cotizacion.meses} meses`, y);
    if (cotizacion.monto)
      y = drawField(doc, "Monto asegurado", fmtCurrency(cotizacion.monto), y);
    if (cotizacion.primaNeta)
      y = drawField(doc, "Prima neta", fmtCurrency(cotizacion.primaNeta), y);
    if (cotizacion.iva)
      y = drawField(doc, "IVA", fmtCurrency(cotizacion.iva), y);
    if (cotizacion.primaTotal)
      y = drawField(doc, "Prima total", fmtCurrency(cotizacion.primaTotal), y);
    if (cotizacion.sumaAsegurada)
      y = drawField(doc, "Suma asegurada", fmtCurrency(cotizacion.sumaAsegurada), y);
    if (cotizacion.coberturas?.length)
      y = drawField(doc, "Coberturas", cotizacion.coberturas.join(", "), y);
    y += 4;
  }

  // ── Prospectos / inquilinos ──────────────────────────────────────────────────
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
      if (p.guarantor) {
        const g = p.guarantor;
        const gName = [g.name, g.surename].filter(Boolean).join(" ");
        if (gName) y = drawField(doc, "Fiador", gName, y);
      }
      if (i < validProspects.length - 1) y = drawDivider(doc, y);
    });
    y += 4;
  }

  // ── Estado de formularios ────────────────────────────────────────────────────
  if (asertaCase?.prospectData || asertaCase?.obligadoSolidarioData) {
    y = drawSection(doc, "ESTADO DE FORMULARIOS", y);
    if (asertaCase.prospectData?.statusForm)
      y = drawField(doc, "Formulario prospecto", asertaCase.prospectData.statusForm === "COMPLETED" ? "Completado" : "Pendiente", y);
    if (asertaCase.obligadoSolidarioData?.statusForm)
      y = drawField(doc, "Formulario obl. solidario", asertaCase.obligadoSolidarioData.statusForm === "COMPLETED" ? "Completado" : "Pendiente", y);
  }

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

  const filename = `caso-aserta-${asertaCase?._id ?? "resumen"}.pdf`;
  doc.save(filename);
}
