import { useClient } from "~/hooks";
import { useLegalEntity } from "~/hooks/useLegalEnteties";

/**
 * Utilidad para buscar cliente por email
 * Retorna el clientId que se puede usar para crear propiedades
 */
export const useClientSearchUtils = () => {
  const { searchClient } = useClient();
  const { searchLegalEntity } = useLegalEntity();

  // Ambos son tuplas de useLazyQuery ([execute, result]); la función de
  // ejecución (no la tupla completa) es la que acepta { variables }.
  const [searchClientQuery] = searchClient;
  const [searchLegalEntityQuery] = searchLegalEntity;

  const findClientByEmail = async (
    email: string,
    isCompany: boolean = false,
  ) => {
    try {
      if (isCompany) {
        // Buscar entidad legal
        const { data } = await searchLegalEntityQuery({
          variables: { query: email, resManyLegalEntities: false },
        });

        if (data?.searchLegalEntity?.legalEntity) {
          return {
            clientId: data.searchLegalEntity.legalEntity._id,
            clientData: data.searchLegalEntity.legalEntity,
            found: true,
            isCompany: true,
          };
        }
      } else {
        // Buscar cliente físico
        const { data } = await searchClientQuery({
          variables: { query: email, resManyClients: false },
        });

        if (data?.searchClient?.client) {
          return {
            clientId: data.searchClient.client.id,
            clientData: data.searchClient.client,
            found: true,
            isCompany: false,
          };
        }
      }

      return {
        clientId: null,
        clientData: null,
        found: false,
        isCompany,
      };
    } catch (error) {
      return {
        clientId: null,
        clientData: null,
        found: false,
        isCompany,
        error: error instanceof Error ? error.message : "Error desconocido",
      };
    }
  };

  return {
    findClientByEmail,
  };
};
