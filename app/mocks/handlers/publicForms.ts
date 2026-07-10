/* eslint-disable @typescript-eslint/no-explicit-any */
// Tokens de formularios públicos del demo: el token del link codifica en
// base64url el tipo de formulario y el email prellenado; ValidatePublicFormToken
// lo decodifica y siempre resulta válido.
import { DEMO_WORKSPACE_ID } from "../seeds";

export interface PublicFormTokenPayload {
  typeOfProspect: string;
  personType: string;
  email: string | null;
}

function toBase64Url(value: string): string {
  return btoa(unescape(encodeURIComponent(value)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(value: string): string {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  return decodeURIComponent(escape(atob(base64)));
}

export function encodePublicFormToken(
  payload: PublicFormTokenPayload,
): string {
  return toBase64Url(JSON.stringify(payload));
}

export function decodePublicFormToken(
  token: string,
): PublicFormTokenPayload | null {
  try {
    const parsed = JSON.parse(fromBase64Url(token));
    if (parsed && typeof parsed === "object") return parsed;
    return null;
  } catch {
    return null;
  }
}

/** Ruta pública que corresponde al tipo de formulario + tipo de persona. */
export function publicFormPath(payload: PublicFormTokenPayload): string {
  const moral =
    payload.personType === "MORAL" || payload.typeOfProspect === "MORAL";
  switch (payload.typeOfProspect) {
    case "OWNER":
      return moral ? "public/owner-moral" : "public/owner-form";
    case "GUARANTOR":
      return moral ? "public/guarantor-moral" : "public/guarantor-form";
    case "OBLIGATOR":
      return moral ? "public/joint-obligor-moral" : "public/joint-obligor-form";
    default:
      // TENANT / FISICO / MORAL → prospecto
      return moral ? "public/prospect-moral" : "public/prospect-form";
  }
}

export function validateTokenResult(token: string) {
  const payload = decodePublicFormToken(token) ?? {
    typeOfProspect: "TENANT",
    personType: "FISICA",
    email: null,
  };
  return {
    typeOfProspect: payload.typeOfProspect,
    email: payload.email,
    clientId: null,
    workspaceId: DEMO_WORKSPACE_ID,
    personType: payload.personType,
  };
}
