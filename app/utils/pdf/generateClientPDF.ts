import {
  drawDivider,
  drawField,
  drawHeader,
  drawSection,
  drawSubHeader,
  fmt,
  fmtDate,
  MARGIN,
} from "./pdfHelpers";

const MARITAL_STATUS_LABEL: Record<string, string> = {
  SINGLE: "Soltero/a",
  MARRIED: "Casado/a",
  DIVORCED: "Divorciado/a",
  WIDOWED: "Viudo/a",
  FREE_UNION: "Unión libre",
};

const ROLE_LABEL: Record<string, string> = {
  OWNER: "Propietario",
  TENANT: "Inquilino",
  LANDLORD: "Arrendador",
  GUARANTOR: "Fiador",
  OBLIGATOR: "Obligado solidario",
};

export async function generateClientPDF(
  client: Record<string, any> | null,
  tags: string[]
): Promise<void> {
  if (!client) return;

  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "mm", format: "a4" });

  const isMoral = !!(client.rfc && client.legalName) || tags.includes("MORAL");
  const fullName = isMoral
    ? client.legalName || client.name || "—"
    : [client.name, client.surename].filter(Boolean).join(" ") || "—";

  const roles = tags
    .map((t) => ROLE_LABEL[t] ?? t)
    .filter(Boolean)
    .join(", ");

  let y = drawHeader(
    doc,
    isMoral ? "Resumen de Persona Moral" : "Resumen de Cliente",
    roles || undefined
  );

  // ── Datos personales ─────────────────────────────────────────────────────────
  y = drawSection(doc, isMoral ? "DATOS DE LA EMPRESA" : "DATOS PERSONALES", y);
  y = drawField(doc, isMoral ? "Razón social" : "Nombre completo", fullName, y);
  if (client.rfc) y = drawField(doc, "RFC", fmt(client.rfc), y);
  if (!isMoral) {
    if (client.birthday) y = drawField(doc, "Fecha de nacimiento", fmtDate(client.birthday), y);
    if (client.age) y = drawField(doc, "Edad", String(client.age), y);
    if (client.nationality) y = drawField(doc, "Nacionalidad", fmt(client.nationality), y);
    if (client.maritalStatus)
      y = drawField(doc, "Estado civil", MARITAL_STATUS_LABEL[client.maritalStatus] ?? client.maritalStatus, y);
  }
  if (isMoral && client.businessActivity)
    y = drawField(doc, "Actividad comercial", fmt(client.businessActivity), y);
  if (isMoral && client.webPage)
    y = drawField(doc, "Sitio web", fmt(client.webPage), y);
  y += 4;

  // ── Contacto ─────────────────────────────────────────────────────────────────
  y = drawSection(doc, "CONTACTO", y);
  y = drawField(doc, "Correo electrónico", fmt(client.email), y);
  y = drawField(doc, "Teléfono", fmt(client.phone), y);
  if (client.localPhone) y = drawField(doc, "Tel. local", fmt(client.localPhone), y);
  y += 4;

  // ── Dirección ────────────────────────────────────────────────────────────────
  const addr = client.address;
  if (addr) {
    y = drawSection(doc, "DIRECCIÓN", y);
    const street = [addr.street, addr.number, addr.interior]
      .filter(Boolean)
      .join(" ");
    if (street) y = drawField(doc, "Calle y número", street, y);
    y = drawField(doc, "Colonia", fmt(addr.neighbor || addr.neighborhood), y);
    y = drawField(doc, "Código postal", fmt(addr.zip), y);
    y = drawField(doc, "Ciudad", fmt(addr.city), y);
    y = drawField(doc, "Estado", fmt(addr.state || addr.province), y);
    y = drawField(doc, "País", fmt(addr.country), y);
    y += 4;
  }

  // ── Contacto principal (persona moral) ───────────────────────────────────────
  const primaryContact = client.primaryContact;
  if (isMoral && primaryContact?.name) {
    y = drawSection(doc, "CONTACTO PRINCIPAL", y);
    const contactName = [primaryContact.name, primaryContact.surename]
      .filter(Boolean)
      .join(" ");
    y = drawField(doc, "Nombre", fmt(contactName), y);
    y = drawField(doc, "Correo", fmt(primaryContact.email), y);
    y = drawField(doc, "Teléfono", fmt(primaryContact.phone), y);
    if (primaryContact.position)
      y = drawField(doc, "Cargo", fmt(primaryContact.position), y);
    y += 4;
  }

  // ── Representantes (persona moral) ───────────────────────────────────────────
  const reps = client.representatives;
  if (isMoral && reps?.length) {
    y = drawSection(doc, "REPRESENTANTES LEGALES", y);
    reps.forEach((r: any, i: number) => {
      const repName = [r.name, r.surename].filter(Boolean).join(" ");
      y = drawSubHeader(doc, `${i + 1}. ${repName || "Representante"}`, y);
      if (r.rfc) y = drawField(doc, "RFC", fmt(r.rfc), y);
      if (r.email) y = drawField(doc, "Correo", fmt(r.email), y);
      if (r.phone) y = drawField(doc, "Teléfono", fmt(r.phone), y);
      if (i < reps.length - 1) y = drawDivider(doc, y);
    });
    y += 4;
  }

  // ── Datos bancarios (persona física) ─────────────────────────────────────────
  const bank = client.bank;
  if (!isMoral && bank && (bank.CLABE || bank.accountNumber || bank.bankName)) {
    y = drawSection(doc, "DATOS BANCARIOS", y);
    if (bank.accountHolder) y = drawField(doc, "Titular", fmt(bank.accountHolder), y);
    if (bank.bankName) y = drawField(doc, "Banco", fmt(bank.bankName), y);
    if (bank.CLABE) y = drawField(doc, "CLABE", fmt(bank.CLABE), y);
    if (bank.accountNumber) y = drawField(doc, "N° de cuenta", fmt(bank.accountNumber), y);
    y += 4;
  }

  // ── Notas ────────────────────────────────────────────────────────────────────
  if (client.note) {
    y = drawSection(doc, "NOTAS", y);
    y = drawField(doc, "Notas", fmt(client.note), y);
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

  const filename = `cliente-${client.id ?? fullName.replace(/\s+/g, "-")}.pdf`;
  doc.save(filename);
}
