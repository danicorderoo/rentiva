// Dataset local de códigos postales para el modo demo (sustituye a la API
// externa). CPs reales de CDMX/GDL/MTY; cualquier otro CP de 5 dígitos cae al
// fallback genérico para que el autocompletado de dirección siempre responda.
export interface PostalCodeEntry {
  codigoPostal: string;
  estado: string;
  ciudad: string;
  municipio: string;
  colonias: string[];
}

export const POSTAL_CODES: Record<string, PostalCodeEntry> = {
  "06600": {
    codigoPostal: "06600",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Cuauhtémoc",
    colonias: ["Juárez"],
  },
  "06700": {
    codigoPostal: "06700",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Cuauhtémoc",
    colonias: ["Roma Norte"],
  },
  "06760": {
    codigoPostal: "06760",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Cuauhtémoc",
    colonias: ["Roma Sur"],
  },
  "11550": {
    codigoPostal: "11550",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Miguel Hidalgo",
    colonias: ["Polanco V Sección"],
  },
  "03100": {
    codigoPostal: "03100",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Benito Juárez",
    colonias: ["Del Valle Centro"],
  },
  "03920": {
    codigoPostal: "03920",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Benito Juárez",
    colonias: ["Insurgentes Mixcoac"],
  },
  "04100": {
    codigoPostal: "04100",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Coyoacán",
    colonias: ["Del Carmen"],
  },
  "01030": {
    codigoPostal: "01030",
    estado: "Ciudad de México",
    ciudad: "Ciudad de México",
    municipio: "Álvaro Obregón",
    colonias: ["Florida"],
  },
  "44100": {
    codigoPostal: "44100",
    estado: "Jalisco",
    ciudad: "Guadalajara",
    municipio: "Guadalajara",
    colonias: ["Centro"],
  },
  "44600": {
    codigoPostal: "44600",
    estado: "Jalisco",
    ciudad: "Guadalajara",
    municipio: "Guadalajara",
    colonias: ["Ladrón de Guevara"],
  },
  "45040": {
    codigoPostal: "45040",
    estado: "Jalisco",
    ciudad: "Zapopan",
    municipio: "Zapopan",
    colonias: ["Chapalita"],
  },
  "64000": {
    codigoPostal: "64000",
    estado: "Nuevo León",
    ciudad: "Monterrey",
    municipio: "Monterrey",
    colonias: ["Centro"],
  },
  "64710": {
    codigoPostal: "64710",
    estado: "Nuevo León",
    ciudad: "Monterrey",
    municipio: "Monterrey",
    colonias: ["Tecnológico"],
  },
  "66220": {
    codigoPostal: "66220",
    estado: "Nuevo León",
    ciudad: "San Pedro Garza García",
    municipio: "San Pedro Garza García",
    colonias: ["Del Valle"],
  },
  "72000": {
    codigoPostal: "72000",
    estado: "Puebla",
    ciudad: "Puebla",
    municipio: "Puebla",
    colonias: ["Centro"],
  },
  "76000": {
    codigoPostal: "76000",
    estado: "Querétaro",
    ciudad: "Querétaro",
    municipio: "Querétaro",
    colonias: ["Centro"],
  },
  "20000": {
    codigoPostal: "20000",
    estado: "Aguascalientes",
    ciudad: "Aguascalientes",
    municipio: "Aguascalientes",
    colonias: ["Centro"],
  },
  "97000": {
    codigoPostal: "97000",
    estado: "Yucatán",
    ciudad: "Mérida",
    municipio: "Mérida",
    colonias: ["Centro"],
  },
};

/** Cualquier CP de 5 dígitos responde; los desconocidos caen a un genérico. */
export function lookupPostalCode(cp: string): PostalCodeEntry | null {
  if (!/^\d{5}$/.test(cp)) return null;
  return (
    POSTAL_CODES[cp] ?? {
      codigoPostal: cp,
      estado: "Ciudad de México",
      ciudad: "Ciudad de México",
      municipio: "Centro",
      colonias: ["Centro"],
    }
  );
}
