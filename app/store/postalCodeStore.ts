// ~/store/postalCodeStore.ts
import { create } from "zustand";
import { PostalCodeApiResponse } from "~/service/postalCode";

/**
 * idle      => sin consulta (CP incompleto)
 * loading   => consultando la API
 * success   => CP válido, datos disponibles
 * notFound  => el CP no existe en México
 * error     => fallo de red al consultar la API
 */
export type PostalCodeStatus =
  | "idle"
  | "loading"
  | "success"
  | "notFound"
  | "error";

export interface PostalCodeEntry {
  status: PostalCodeStatus;
  data?: PostalCodeApiResponse;
}

const IDLE_ENTRY: PostalCodeEntry = { status: "idle" };

interface PostalCodeStore {
  /** Entradas indexadas por groupKey (un grupo de dirección por clave). */
  entries: Record<string, PostalCodeEntry>;
  setEntry: (groupKey: string, entry: PostalCodeEntry) => void;
  resetEntry: (groupKey: string) => void;
}

export const usePostalCodeStore = create<PostalCodeStore>((set) => ({
  entries: {},
  setEntry: (groupKey, entry) =>
    set((state) => ({
      entries: { ...state.entries, [groupKey]: entry },
    })),
  resetEntry: (groupKey) =>
    set((state) => ({
      entries: { ...state.entries, [groupKey]: IDLE_ENTRY },
    })),
}));

/** Selector estable para leer la entrada de un grupo (con fallback a idle). */
export const usePostalCodeEntry = (groupKey: string): PostalCodeEntry =>
  usePostalCodeStore((state) => state.entries[groupKey] ?? IDLE_ENTRY);
