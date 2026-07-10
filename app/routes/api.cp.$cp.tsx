import type { LoaderFunctionArgs } from "@remix-run/node";
import { lookupPostalCode } from "~/mocks/seeds/postalCodes";

// Consulta de códigos postales servida desde un dataset local (modo demo,
// sin API externa). CPs conocidos devuelven datos reales de ejemplo; el resto
// de CPs de 5 dígitos caen a un genérico para que el autocompletado de
// dirección siempre funcione.
export const loader = async ({ params }: LoaderFunctionArgs) => {
  const entry = lookupPostalCode(params.cp ?? "");

  if (!entry) {
    return new Response(null, { status: 400 });
  }

  return new Response(JSON.stringify(entry), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
};
