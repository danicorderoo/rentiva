import { useCallback } from "react";
import { useClient } from "~/hooks";
import { useLegalEntity } from "~/hooks/useLegalEnteties";
import { OwnerEntityRefEnum } from "~/api/property/types";

export const useClientSearch = () => {
  const { searchClient } = useClient();
  const { searchLegalEntity } = useLegalEntity();

  // Ambos son tuplas de useLazyQuery ([execute, result]); la función de
  // ejecución (no la tupla completa) es la que acepta { variables }.
  const [searchClientQuery] = searchClient;
  const [searchLegalEntityQuery] = searchLegalEntity;

  const searchClientByOwner = useCallback(
    async (ownerData: any) => {
      try {
        if (!ownerData?.owner?.email) {
          return null;
        }

        const email = ownerData.owner.email;
        const isCompany = ownerData.ownerType === OwnerEntityRefEnum.Company;

        if (isCompany) {
          // Buscar entidad legal
          const { data: legalEntityData } = await searchLegalEntityQuery({
            variables: { query: email, resManyLegalEntities: false },
          });

          if (legalEntityData?.searchLegalEntity?.legalEntity) {
            return {
              clientId: legalEntityData.searchLegalEntity.legalEntity._id,
              clientData: legalEntityData.searchLegalEntity.legalEntity,
              isCompany: true,
            };
          }
        } else {
          // Buscar cliente físico
          const { data: clientData } = await searchClientQuery({
            variables: { query: email, resManyClients: false },
          });

          if (clientData?.searchClient?.client) {
            return {
              clientId: clientData.searchClient.client.id,
              clientData: clientData.searchClient.client,
              isCompany: false,
            };
          }
        }

        return null;
      } catch (error) {
        return null;
      }
    },
    [searchClientQuery, searchLegalEntityQuery],
  );

  return {
    searchClientByOwner,
  };
};
