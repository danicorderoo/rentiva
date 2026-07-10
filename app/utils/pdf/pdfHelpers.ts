// Shared helpers for PDF generation via jsPDF.
// All functions accept a jsPDF instance and a current Y position,
// and return the next available Y position.

export type JsPDFDoc = InstanceType<
  Awaited<typeof import("jspdf")>["jsPDF"]
>;

// ─── Layout constants ────────────────────────────────────────────────────────
export const MARGIN = 20;
export const PAGE_WIDTH = 210; // A4 mm
export const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2;

// ─── Colour palette ──────────────────────────────────────────────────────────
export const C_PRIMARY: [number, number, number] = [30, 64, 175];
export const C_PRIMARY_LIGHT: [number, number, number] = [219, 234, 254];
export const C_TEXT: [number, number, number] = [30, 30, 30];
export const C_MUTED: [number, number, number] = [120, 120, 120];
export const C_DIVIDER: [number, number, number] = [220, 220, 220];

// ─── Page break guard ────────────────────────────────────────────────────────
export function ensureSpace(doc: JsPDFDoc, y: number, needed = 10): number {
  const pageHeight = doc.internal.pageSize.getHeight();
  if (y + needed > pageHeight - MARGIN) {
    doc.addPage();
    return MARGIN;
  }
  return y;
}

// ─── Header ──────────────────────────────────────────────────────────────────
export function drawHeader(
  doc: JsPDFDoc,
  title: string,
  subtitle?: string
): number {
  let y = MARGIN;

  // Company name (top-left)
  doc.setFontSize(10);
  doc.setTextColor(...C_MUTED);
  doc.text("Rentiva", MARGIN, y);

  // Date (top-right)
  const today = new Date().toLocaleDateString("es-MX", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  doc.text(today, PAGE_WIDTH - MARGIN, y, { align: "right" });

  y += 5;
  // Divider
  doc.setDrawColor(...C_PRIMARY);
  doc.setLineWidth(0.5);
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);

  y += 8;
  // Title
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C_PRIMARY);
  doc.text(title, MARGIN, y);

  y += 6;
  if (subtitle) {
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...C_MUTED);
    doc.text(subtitle, MARGIN, y);
    y += 5;
  }

  y += 4;
  // Thick divider under header
  doc.setDrawColor(...C_PRIMARY);
  doc.setLineWidth(0.8);
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);

  return y + 6;
}

// ─── Section title ───────────────────────────────────────────────────────────
export function drawSection(doc: JsPDFDoc, title: string, y: number): number {
  y = ensureSpace(doc, y, 14);

  // Background bar
  doc.setFillColor(...C_PRIMARY_LIGHT);
  doc.rect(MARGIN, y - 4, CONTENT_WIDTH, 9, "F");

  // Accent bar
  doc.setFillColor(...C_PRIMARY);
  doc.rect(MARGIN, y - 4, 3, 9, "F");

  // Title text
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C_PRIMARY);
  doc.text(title, MARGIN + 6, y + 2);

  return y + 10;
}

// ─── Key-value field ─────────────────────────────────────────────────────────
export function drawField(
  doc: JsPDFDoc,
  label: string,
  value: string | null | undefined,
  y: number,
  x = MARGIN + 4
): number {
  if (!value) return y;
  y = ensureSpace(doc, y, 6);

  const valueX = x + 55;
  const valueMaxWidth = CONTENT_WIDTH - (valueX - MARGIN) + 4;

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C_MUTED);
  doc.text(`${label}:`, x, y);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(...C_TEXT);
  const lines = doc.splitTextToSize(value, valueMaxWidth);
  doc.text(lines, valueX, y);

  return y + lines.length * 5 + 1;
}

// ─── Thin divider ────────────────────────────────────────────────────────────
export function drawDivider(doc: JsPDFDoc, y: number): number {
  y = ensureSpace(doc, y, 4);
  doc.setDrawColor(...C_DIVIDER);
  doc.setLineWidth(0.3);
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y);
  return y + 5;
}

// ─── Small group header (e.g. "Inquilino 1") ─────────────────────────────────
export function drawSubHeader(doc: JsPDFDoc, text: string, y: number): number {
  y = ensureSpace(doc, y, 8);
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(...C_TEXT);
  doc.text(text, MARGIN + 4, y);
  return y + 6;
}

// ─── Format helpers ───────────────────────────────────────────────────────────
export function fmt(value: string | null | undefined, fallback = "—"): string {
  return value?.trim() || fallback;
}

export function fmtDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const d = iso.split("T")[0];
  const [year, month, day] = d.split("-");
  return `${day}/${month}/${year}`;
}

export function fmtCurrency(
  amount: number | null | undefined,
  symbol = "$"
): string {
  if (amount == null) return "—";
  return `${symbol} ${amount.toLocaleString("es-MX", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
