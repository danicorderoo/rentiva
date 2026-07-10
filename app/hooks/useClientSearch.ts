import { useEffect, useRef, useState } from "react";
import { useDebounce } from "@uidotdev/usehooks";
import { useClient, useLegalEntity } from "~/hooks";
import { TypeSearchClient } from "~/api/property/types";
import { EMAIL_REGEX } from "~/utils";

export interface UseClientSearchProps {
  /** Query de búsqueda */
  query: string;

  /** Si es una empresa (persona moral) */
  isCompany?: boolean;

  /** Tiempo de debounce en ms */
  debounceTime?: number;

  /** Longitud mínima de query para buscar */
  minQueryLength?: number;
}

export interface UseClientSearchReturn {
  /** Resultado de la búsqueda de cliente */
  clientResult: any;

  /** Resultado de la búsqueda de empresa */
  companyResult: any;

  /** Resultado actual según el tipo */
  currentResult: any;

  /** Estado de carga */
  isLoading: boolean;

  /** Si la query está llena */
  isQueryFilled: boolean;

  /** Si debe mostrar loading */
  showLoading: boolean;

  /** Estado de la búsqueda */
  searchStatus: TypeSearchClient | null;

  /** Datos del cliente encontrado */
  clientData: any;

  /** Datos de la empresa encontrada */
  companyData: any;
}

export const useClientSearch = ({
  query,
  isCompany = false,
  debounceTime = 500,
  minQueryLength = 6,
}: UseClientSearchProps): UseClientSearchReturn => {
  const { searchClient } = useClient();
  const { searchLegalEntity } = useLegalEntity();

  const debouncedQuery = useDebounce(query, debounceTime);

  // El debounce manda una "foto" del query de hace `debounceTime` ms, así que
  // al pausar a mitad del correo se busca truncado (ej. "user@dominio." sin el
  // TLD). Cuando lo escrito ya es un correo completo, buscamos de inmediato
  // con el valor exacto del input para garantizar que esa búsqueda se ejecute.
  const trimmedQuery = typeof query === "string" ? query.trim() : "";
  const effectiveQuery = EMAIL_REGEX.test(trimmedQuery)
    ? trimmedQuery
    : debouncedQuery;

  const [searchClientQuery, { loading: clientSearchLoading }] = searchClient;

  const [searchLegalEntityQuery, { loading: legalEntitySearchLoading }] =
    searchLegalEntity;

  // Guardamos el resultado en estado local en vez de leerlo directo de Apollo.
  // Al escribir un correo se disparan varias búsquedas (".c", ".co", ".com") y,
  // por ser peticiones concurrentes, sus respuestas pueden llegar fuera de
  // orden: la truncada resolvía DESPUÉS de la completa y sobrescribía el
  // resultado con datos incompletos. El `requestId` descarta cualquier
  // respuesta que no corresponda a la última búsqueda lanzada.
  const [clientResult, setClientResult] = useState<any>(null);
  const [companyResult, setCompanyResult] = useState<any>(null);
  const latestRequestRef = useRef(0);

  // Determinar qué datos usar según el tipo de cliente
  const currentResult = isCompany ? companyResult : clientResult;

  const isQueryFilled =
    typeof query === "string" && query.trim().length >= minQueryLength;
  const isLoading = isCompany ? legalEntitySearchLoading : clientSearchLoading;
  const showLoading = isQueryFilled && !currentResult && isLoading;

  // Estado de la búsqueda
  const searchStatus = currentResult?.message as TypeSearchClient | null;

  // Datos extraídos
  const clientData = clientResult?.client;
  const companyData = companyResult?.legalEntity;

  useEffect(() => {
    const trimmed =
      typeof effectiveQuery === "string" ? effectiveQuery.trim() : "";
    if (trimmed.length < minQueryLength) return;

    const requestId = ++latestRequestRef.current;

    const fetchClient = async () => {
      try {
        // Buscar según el tipo de cliente seleccionado
        if (isCompany) {
          const { data } = await searchLegalEntityQuery({
            variables: {
              query: trimmed,
              resManyLegalEntities: false,
            },
          });
          // Solo aplicar si sigue siendo la búsqueda más reciente.
          if (requestId === latestRequestRef.current) {
            setCompanyResult(data?.searchLegalEntity ?? null);
          }
        } else {
          const { data } = await searchClientQuery({
            variables: {
              query: trimmed,
              resManyClients: false,
            },
          });
          if (requestId === latestRequestRef.current) {
            setClientResult(data?.searchClient ?? null);
          }
        }
      } catch (err) {
        // Silenciar errores de red; el estado simplemente no se actualiza.
      }
    };

    fetchClient();
  }, [
    effectiveQuery,
    isCompany,
    searchClientQuery,
    searchLegalEntityQuery,
    minQueryLength,
  ]);

  return {
    clientResult,
    companyResult,
    currentResult,
    isLoading,
    isQueryFilled,
    showLoading,
    searchStatus,
    clientData,
    companyData,
  };
};
