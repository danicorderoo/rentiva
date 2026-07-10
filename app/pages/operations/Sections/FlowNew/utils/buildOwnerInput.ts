import { FisicOwnerInput } from "~/api/owner/types";

/**
 * Convierte un objeto CalendarDate (de @internationalized/date) o cualquier
 * valor de fecha a string ISO "YYYY-MM-DD". Retorna null si no es convertible.
 */
const toDateString = (value: any): string | null => {
  if (!value) return null;
  // CalendarDate / ZonedDateTime tienen year, month, day
  if (typeof value === "object" && value.year && value.month && value.day) {
    const m = String(value.month).padStart(2, "0");
    const d = String(value.day).padStart(2, "0");
    return `${m}/${d}/${value.year}`;
  }
  if (typeof value === "string") {
    // Convertir YYYY-MM-DD → MM/DD/YYYY
    const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) return `${match[2]}/${match[3]}/${match[1]}`;
    return value;
  }
  return null;
};

const CDMX_ALIASES = new Set([
  "cdmx",
  "ciudad de mexico",
  "ciudad de méxico",
  "df",
  "d.f.",
  "distrito federal",
]);

const normalizeState = (state: string | null | undefined): string => {
  if (!state) return "";
  return CDMX_ALIASES.has(state.trim().toLowerCase())
    ? "Ciudad de México"
    : state;
};

const NATIONALITY_MAP: Record<string, string> = {
  mexican: "mexicana",
  mexicana: "mexicana",
  mexicano: "mexicana",
  american: "estadounidense",
  estadounidense: "estadounidense",
  canadian: "canadiense",
  canadiense: "canadiense",
  spanish: "española",
  española: "española",
  espanol: "española",
  colombian: "colombiana",
  colombiana: "colombiana",
  argentinian: "argentina",
  argentina: "argentina",
  chilean: "chilena",
  chilena: "chilena",
  peruvian: "peruana",
  peruana: "peruana",
  venezuelan: "venezolana",
  venezolana: "venezolana",
  brazilian: "brasileña",
  brasileña: "brasileña",
  guatemalan: "guatemalteca",
  guatemalteca: "guatemalteca",
  cuban: "cubana",
  cubana: "cubana",
};

const normalizeNationality = (
  value: string | null | undefined,
): string | null => {
  if (!value) return null;
  const key = value.trim().toLowerCase();
  return NATIONALITY_MAP[key] ?? value;
};

/**
 * Construye el input para createFisicOwner a partir del clientData del store.
 * El clientData tiene la forma que setea PropertyExistent para persona física:
 * { id, name, surename, email, phone, localPhone, nationality, address, bank }
 */
export const buildFisicOwnerInput = (clientData: any): FisicOwnerInput => ({
  owner: {
    ...(clientData?.id ? { clientId: clientData.id } : {}),
    data: {
      name: clientData?.name || null,
      secondName: clientData?.secondName || null,
      lastName: clientData?.surename || null,
      secondLastName: clientData?.secondLastName || null,
      email: clientData?.email || null,
      phone: clientData?.phone || null,
      nationality: normalizeNationality(clientData?.nationality),
      rfc: clientData?.rfc || null,
      curp: clientData?.curp || null,
      occupation: clientData?.occupation || null,
      birthDate: toDateString(clientData?.birthDate) ?? undefined,
      nue: clientData?.nue || undefined,
      cardExpirationDate: clientData?.cardExpirationDate || undefined,
      residenceType: clientData?.residenceType || undefined,
      recidenceNumber: clientData?.recidenceNumber || undefined,
      idAsertaCase: undefined,
      rent: clientData?.rent ? Number(clientData.rent) : undefined,
      address: {
        street: clientData?.address?.street || "",
        zipCode: clientData?.address?.zip || "",
        exteriorNumber: clientData?.address?.number || "",
        interiorNumber: clientData?.address?.interior || undefined,
        neighborhood: clientData?.address?.neighbor || "",
        municipality: clientData?.address?.territorialUnit || "",
        state: normalizeState(clientData?.address?.state),
        currentSquareMeters: clientData?.address?.currentSquareMeters
          ? parseFloat(clientData.address.currentSquareMeters)
          : 0,
      },
    },
    bankDetails: {
      bankName: clientData?.bank?.bankName || null,
      accountNumber: clientData?.bank?.accountNumber || null,
      CLABE: clientData?.bank?.CLABE || null,
      holder: clientData?.bank?.accountHolder || null,
    },
  },
});
