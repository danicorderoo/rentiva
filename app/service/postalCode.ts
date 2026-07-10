/**
 * Servicio de consulta de códigos postales de México.
 * Consume el resource route local (REST, no GraphQL, por eso va fuera de app/api).
 */

export interface PostalCodeApiResponse {
  codigoPostal: string;
  estado: string;
  ciudad: string;
  municipio: string;
  colonias: string[];
}

// Resource route mismo-origen (`app/routes/api.cp.$cp.tsx`) que en el demo
// responde desde un dataset local de CPs, sin API externa.
const POSTAL_CODE_API_URL = "/api/cp";

/**
 * Consulta un código postal mexicano.
 * @returns Los datos del CP, o `null` si el CP no existe / es inválido.
 */
export const fetchPostalCode = async (
  cp: string,
): Promise<PostalCodeApiResponse | null> => {
  const response = await fetch(
    `${POSTAL_CODE_API_URL}/${encodeURIComponent(cp)}`,
  );

  if (!response.ok) {
    // 404 u otro error => CP inexistente
    return null;
  }

  const data = (await response.json()) as Partial<PostalCodeApiResponse> | null;

  // Sin estado no hay forma de autocompletar => se trata como CP inválido
  if (!data || !data.estado || !data.codigoPostal) {
    return null;
  }

  return {
    codigoPostal: data.codigoPostal,
    estado: data.estado,
    ciudad: data.ciudad ?? "",
    municipio: data.municipio ?? "",
    colonias: Array.isArray(data.colonias) ? data.colonias : [],
  };
};
