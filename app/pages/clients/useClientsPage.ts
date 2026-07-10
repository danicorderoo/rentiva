import { useState, useMemo, useEffect, useCallback } from "react";
import { useDashboardStore } from "~/store/dashboardStore";
import { useCollaborators } from "~/hooks/useCollaborators";
import {
  Client,
  ClientRole,
  Collaborator,
  status as ClientStatusType,
} from "~/api/client/types";
import { CollaboratorPageInput, RolEnum } from "~/api/collaborators/types";
import {
  LegalEntity,
  ClientStatus,
  status as LegalEntityStatusType,
} from "~/api/legalEntity/types";
import {
  PersonFilter,
  OptionsCombo,
  StatusEnum,
  PersonFilterEnum,
  TabsCustom,
  Status,
} from "~/pages/clients/@types";
import { useClient } from "../../hooks/useClient";
import { useLegalEntity } from "../../hooks/useLegalEnteties";
import { useProperty } from "../../hooks/useProperty";
import { GetOwnerPropertiesVariables } from "~/api/property/types";
import { useNavigate } from "@remix-run/react";
import { useDebounce } from "@uidotdev/usehooks";
import { FilterState } from "~/hooks/useOrFilter";
import { transformOrFiltersToClientFilters } from "~/utils/clientFilterTransform";
import { useDisclosure } from "@heroui/modal";
import { useToast } from "~/hooks";

export const useClientsPage = (orFilters?: FilterState) => {
  const navigate = useNavigate();
  const { getOwnerProperties } = useProperty();
  const { setBreadcrumbs } = useDashboardStore();
  const { showToast } = useToast();
  const {
    getCollaborators,
    addCollaboratorToClient,
    addCollaboratorToLegalEntity,
  } = useCollaborators();
  const {
    getFisicClients,
    removeCollaborator,
    changeStatusClient,
    deleteClient,
    changeCollaboratorToClient,
  } = useClient();
  const {
    getLegalEntities,
    removeCollaboratorFromLegalEntity,
    changeStatusLegalEntity,
    deleteLegalEntity,
    changeCollaboratorToLegalEntity,
  } = useLegalEntity();
  const {
    isOpen: isOpenModalDelete,
    onOpen: onOpenModalDelete,
    onClose: onCloseModalDelete,
  } = useDisclosure();
  const {
    isOpen: isOpenModalArchived,
    onOpen: onOpenModalArchived,
    onClose: onCloseModalArchived,
  } = useDisclosure();
  const [modeList, setModeList] = useState<"cards" | "table">("table");
  const [personFilter, setPersonFilter] = useState<PersonFilter>(
    PersonFilterEnum.FISIC,
  );
  const [statusFilter, setStatusFilter] = useState<ClientStatusType>(
    StatusEnum.ACTIVE,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedCard, setSelectedCard] = useState<string>(ClientRole.OWNER);
  const [selectedCardPerson, setSelectedCardPerson] = useState<string>(
    PersonFilterEnum.FISIC,
  );
  const [isSingle, setIsSingle] = useState<boolean>(false);
  const [isCreate, setIsCreate] = useState<boolean>(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingClientsDelete, setLoadingClientsDelete] = useState(false);
  const [loadingClientsArchived, setLoadingClientsArchived] = useState(false);
  const [loadingClientsColaborator, setLoadingClientsColaborator] =
    useState(false);
  const [addCollaboratorModal, setAddCollaboratorModal] =
    useState<boolean>(false);
  const [changeCollaboratorModal, setChangeCollaboratorModal] =
    useState<boolean>(false);
  const [removeCollaboratorModal, setRemoveCollaboratorModal] =
    useState<boolean>(false);
  const [clientId, setClientId] = useState<string>("");
  const [page, setPage] = useState<number>(1);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchQueryBar, setSearchQueryBar] = useState<string>("");
  const [selectedCollaborator, setSelectedCollaborator] =
    useState<OptionsCombo | null>(null);
  const [selectedCollaboratorOld, setSelectedCollaboratorOld] =
    useState<OptionsCombo | null>(null);
  const [selectedCollaboratorsOld, setSelectedCollaboratorsOld] = useState<
    Collaborator[] | []
  >([]);

  const handlePersonChange = (status: string) => {
    setPersonFilter(status as PersonFilter);
    setPage(1); // Reset page when changing person filter
  };

  const handleStatusChange = (status: string) => {
    setStatusFilter(status as Status);
    setPage(1); // Reset page when changing status filter
  };

  // Reset page when personFilter changes
  useEffect(() => {
    setPage(1);
  }, [personFilter]);

  const { data: collaboratorsData, refetch: refetchCollaborators } =
    getCollaborators;

  const {
    data: properties,
    refetch: propertiesRefetch,
    loading: loadingProperties,
  } = getOwnerProperties;

  const [
    getFisicClientsQuery,
    { data: fisicCliets, refetch: fisicClientsRefetch },
  ] = getFisicClients;

  const { data: legalClients, refetch: refetchLegalEntities } =
    getLegalEntities;

  const debouncedSearchQuery = useDebounce(searchQueryBar, 400);

  const queryVariablesClients = useMemo(() => {
    const variables = {
      input: {
        limit: 9,
        page: page,
        query: debouncedSearchQuery,
        status: statusFilter as "ACTIVE" | "ARCHIVED",
        sortBy: orFilters?.sortBy as string,
        sortOrder: orFilters?.sortOrder as "asc" | "desc",
        filters: orFilters
          ? transformOrFiltersToClientFilters(orFilters)
          : undefined,
      },
    };

    return variables;
  }, [debouncedSearchQuery, statusFilter, page, orFilters]);

  const queryVariablesLegalEntities = useMemo(
    () => ({
      input: {
        limit: 9,
        page: page,
        query: debouncedSearchQuery,
        status:
          statusFilter === "ACTIVE"
            ? ClientStatus.ACTIVE
            : ClientStatus.ARCHIVED,
        // Legal entities use ClientStatus enum (ACTIVE/INACTIVE) instead of strings
      },
    }),
    [debouncedSearchQuery, statusFilter, page],
  );

  const queryVariablesColaborators: CollaboratorPageInput = {
    page: 1,
    limit: 1000,
    query: "",
    rol: RolEnum.MANAGER,
  };

  const inputVariablesProperty: GetOwnerPropertiesVariables = useMemo(() => {
    return {
      ownerId: clientId,
    };
  }, [clientId]);

  const refetchColaborators = useCallback(() => {
    refetchCollaborators({ input: queryVariablesColaborators });
  }, [refetchCollaborators, queryVariablesColaborators]);

  const refetchClients = useCallback(() => {
    setLoadingClients(true);

    Promise.all([
      refetchLegalEntities(queryVariablesLegalEntities),
      fisicClientsRefetch(queryVariablesClients),
    ]).finally(() => setLoadingClients(false));
  }, [
    getFisicClientsQuery,
    refetchLegalEntities,
    queryVariablesClients,
    queryVariablesLegalEntities,
  ]);

  const refetchProperties = useCallback(() => {
    propertiesRefetch({ ownerId: clientId });
  }, [inputVariablesProperty, clientId]);

  useEffect(() => {
    refetchColaborators();
    if (clientId) refetchProperties();
  }, [clientId]);

  useEffect(() => {
    refetchClients();
  }, [statusFilter, debouncedSearchQuery, refetchClients]);

  // Execute initial query when variables change
  useEffect(() => {
    getFisicClientsQuery({ variables: queryVariablesClients });
  }, [getFisicClientsQuery, queryVariablesClients]);

  const tabsSelectorClients = useMemo(() => {
    let numberFisic = 0;
    let numberLegal = 0;

    numberFisic =
      fisicCliets?.getFisicClientsByWorkspaceId?.numberOfClients || 0;
    numberLegal = legalClients?.getLegalEntities.numberOfLegalEntities || 0;

    return [
      {
        key: PersonFilterEnum.FISIC,
        title: "Persona física",
        number: numberFisic || 0,
      },
      {
        key: PersonFilterEnum.LEGAL,
        title: "Persona moral",
        number: numberLegal || 0,
      },
    ];
  }, [fisicCliets, legalClients]);

  const tabsSelectorClientsFilter: TabsCustom[] = [
    { key: StatusEnum.ACTIVE, title: "Activas" },
    { key: StatusEnum.ARCHIVED, title: "Archivadas" },
  ];

  const filteredClients: (Client | LegalEntity)[] = useMemo(() => {
    if (personFilter === PersonFilterEnum.FISIC) {
      return fisicCliets?.getFisicClientsByWorkspaceId.clients || [];
    } else {
      return legalClients?.getLegalEntities.legalEntities || [];
    }
  }, [personFilter, fisicCliets, legalClients]);

  const allCollaborators = useMemo(() => {
    if (!collaboratorsData?.getCollaborators.collaborators) return [];

    const colaborators = [...collaboratorsData.getCollaborators.collaborators];

    return colaborators.map((collaborator) => ({
      id: collaborator._id,
      name: `${collaborator.name} ${collaborator.surename}`,
    }));
  }, [collaboratorsData]);

  const collaborators: OptionsCombo[] = useMemo(() => {
    if (searchQuery) {
      const normalizedQuery = searchQuery.toLowerCase();
      return allCollaborators.filter((colaborator) =>
        colaborator.name.toLowerCase().includes(normalizedQuery),
      );
    }
    return allCollaborators;
  }, [allCollaborators, searchQuery]);

  const availableCollaboratorsForChange: OptionsCombo[] = useMemo(() => {
    if (!selectedCollaboratorsOld) {
      return collaborators;
    }

    const filteredList = allCollaborators.filter((collaborator) => {
      const oldCollaboratorIds = selectedCollaboratorsOld?.map(
        (oldCollab) => oldCollab._id,
      );

      if (!oldCollaboratorIds) {
        return false;
      }

      return oldCollaboratorIds.includes(collaborator.id);
    });

    if (searchQuery) {
      const normalizedQuery = searchQuery.toLowerCase();
      return filteredList.filter((collaborator) =>
        collaborator.name.toLowerCase().includes(normalizedQuery),
      );
    }

    return filteredList;
  }, [allCollaborators, selectedCollaboratorsOld, searchQuery]);

  useEffect(() => {
    if (!isSingle) {
      setBreadcrumbs([
        { label: "Clientes", href: "/clients", isCurrent: true },
      ]);
    }
  }, [setBreadcrumbs, isSingle]);

  const allProperties = properties?.getOwnerRentalProperties;

  const handleDropdownAction = (
    actionKey: string,
    clientId: string,
    legalID: string,
    colaborator?: Collaborator[],
  ) => {
    switch (actionKey) {
      case "view-client":
        personFilter === PersonFilterEnum.FISIC &&
          navigate(`/clients/persona-fisica/${clientId}`);
        personFilter === PersonFilterEnum.LEGAL &&
          navigate(`/clients/persona-moral/${legalID}`);
        break;
      case "add-collaborator":
        personFilter === PersonFilterEnum.FISIC && setClientId(clientId);
        personFilter === PersonFilterEnum.LEGAL && setClientId(legalID);
        setAddCollaboratorModal(true);
        break;
      case "change-collaborator":
        personFilter === PersonFilterEnum.FISIC && setClientId(clientId);
        personFilter === PersonFilterEnum.LEGAL && setClientId(legalID);
        colaborator && setSelectedCollaboratorsOld(colaborator);
        setChangeCollaboratorModal(true);
        break;
      case "remove-collaborator":
        personFilter === PersonFilterEnum.FISIC && setClientId(clientId);
        personFilter === PersonFilterEnum.LEGAL && setClientId(legalID);
        colaborator && setSelectedCollaboratorsOld(colaborator);
        setRemoveCollaboratorModal(true);
        break;
      case "archive-client":
        onOpenModalArchived();
        if (personFilter === PersonFilterEnum.FISIC) setClientId(clientId);
        if (personFilter === PersonFilterEnum.LEGAL) setClientId(legalID);
        break;
      case "delete-client":
        onOpenModalDelete();
        if (personFilter === PersonFilterEnum.FISIC) setClientId(clientId);
        if (personFilter === PersonFilterEnum.LEGAL) setClientId(legalID);
        break;
      default:
        break;
    }
  };

  const handleDeleteClient = async () => {
    if (!clientId) return;
    setLoadingClientsDelete(true);
    try {
      if (personFilter === PersonFilterEnum.FISIC) {
        await deleteClient[0]({
          variables: { id: clientId },
        });
      }

      if (personFilter === PersonFilterEnum.LEGAL) {
        await deleteLegalEntity[0]({
          variables: { id: clientId },
        });
      }

      showToast({
        type: "success",
        title: "Cliente eliminado",
        description: "El cliente ha sido eliminado exitosamente",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "danger",
        title: "Error al eliminar cliente",
        description: "Ocurrió un error al intentar eliminar el cliente",
      });
    } finally {
      refetchClients();
      onCloseModalDelete();
      setLoadingClientsDelete(false);
    }
  };

  const handleArchiveClient = async () => {
    if (!clientId) return;
    setLoadingClientsArchived(true);
    try {
      if (personFilter === PersonFilterEnum.FISIC) {
        const newStatus =
          statusFilter === StatusEnum.ACTIVE
            ? StatusEnum.ARCHIVED
            : StatusEnum.ACTIVE;

        await changeStatusClient[0]({
          variables: { idClient: clientId, status: newStatus },
        });
      }

      if (personFilter === PersonFilterEnum.LEGAL) {
        // For legal entities, use status type ("ACTIVE" | "ARCHIVED")
        const newStatus: LegalEntityStatusType =
          statusFilter === StatusEnum.ACTIVE ? "ARCHIVED" : "ACTIVE";

        await changeStatusLegalEntity[0]({
          variables: { idClient: clientId, status: newStatus },
        });
      }

      showToast({
        type: "success",
        title:
          statusFilter === StatusEnum.ACTIVE
            ? "Cliente archivado"
            : "Cliente desarchivado",
        description: `El cliente ha sido ${
          statusFilter === StatusEnum.ACTIVE ? "archivado" : "desarchivado"
        } exitosamente`,
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "danger",
        title: `Error al ${
          statusFilter === StatusEnum.ACTIVE ? "archivar" : "desarchivar"
        } cliente`,
        description: `Ocurrió un error al intentar ${
          statusFilter === StatusEnum.ACTIVE ? "archivar" : "desarchivar"
        } el cliente`,
      });
    } finally {
      refetchClients();
      onCloseModalArchived();
      setLoadingClientsArchived(false);
    }
  };

  const handleAddCollaborator = async () => {
    if (!clientId && !selectedCollaborator?.id) return;
    setLoadingClientsColaborator(true);
    try {
      if (
        personFilter === PersonFilterEnum.FISIC &&
        clientId &&
        selectedCollaborator?.id
      ) {
        await addCollaboratorToClient[0]({
          variables: {
            addCollaboratorToClientId: clientId,
            collaboratorId: selectedCollaborator.id,
          },
        });
      }

      if (
        personFilter === PersonFilterEnum.LEGAL &&
        clientId &&
        selectedCollaborator?.id
      ) {
        await addCollaboratorToLegalEntity[0]({
          variables: {
            addCollaboratorToLegalEntityId: clientId,
            collaboratorId: selectedCollaborator.id,
          },
        });
      }

      refetchClients();
      setAddCollaboratorModal(false);
      setSelectedCollaborator(null);

      showToast({
        type: "success",
        title: "Colaborador asignado",
        description: "El colaborador ha sido asignado exitosamente",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "danger",
        title: "Error al asignar colaborador",
        description: "Ocurrió un error al intentar asignar el colaborador",
      });
    } finally {
      setLoadingClientsColaborator(false);
    }
  };

  const handleRemoveCollaborator = async () => {
    if (!clientId && !selectedCollaborator?.id) return;
    setLoadingClientsColaborator(true);
    try {
      if (
        personFilter === PersonFilterEnum.FISIC &&
        clientId &&
        selectedCollaborator?.id
      ) {
        await removeCollaborator[0]({
          variables: {
            clientId: clientId,
            collaboratorId: selectedCollaborator?.id,
          },
        });
      }

      if (
        personFilter === PersonFilterEnum.LEGAL &&
        clientId &&
        selectedCollaborator?.id
      ) {
        await removeCollaboratorFromLegalEntity[0]({
          variables: { clientId, collaboratorId: selectedCollaborator?.id },
        });
      }

      refetchClients();
      setSelectedCollaborator(null);
      setRemoveCollaboratorModal(false);

      showToast({
        type: "success",
        title: "Colaborador eliminado",
        description: "El colaborador ha sido eliminado exitosamente",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "danger",
        title: "Error al eliminar colaborador",
        description: "Ocurrió un error al intentar eliminar el colaborador",
      });
    } finally {
      setLoadingClientsColaborator(false);
    }
  };

  const handleChangeCollaborator = async () => {
    if (!clientId && !selectedCollaborator?.id) return;
    setLoadingClientsColaborator(true);
    try {
      if (
        personFilter === PersonFilterEnum.FISIC &&
        clientId &&
        selectedCollaborator?.id &&
        selectedCollaboratorOld?.id
      ) {
        await changeCollaboratorToClient[0]({
          variables: {
            idClient: clientId,
            collaboratorId: selectedCollaboratorOld?.id,
            newCollaboratorId: selectedCollaborator?.id,
          },
        });
      }

      if (
        personFilter === PersonFilterEnum.LEGAL &&
        clientId &&
        selectedCollaborator?.id &&
        selectedCollaboratorOld?.id
      ) {
        await changeCollaboratorToLegalEntity[0]({
          variables: {
            idClient: clientId,
            collaboratorId: selectedCollaboratorOld?.id,
            newCollaboratorId: selectedCollaborator?.id,
          },
        });
      }

      refetchClients();
      setSelectedCollaboratorOld(null);
      setChangeCollaboratorModal(false);
      setSelectedCollaborator(null);

      showToast({
        type: "success",
        title: "Colaborador cambiado",
        description: "El colaborador ha sido cambiado exitosamente",
      });
    } catch (error) {
      console.error(error);
      showToast({
        type: "danger",
        title: "Error al cambiar colaborador",
        description: "Ocurrió un error al intentar cambiar el colaborador",
      });
    } finally {
      setLoadingClientsColaborator(false);
    }
  };

  const handleNewClientFlow = {
    openModal: () => setIsModalOpen(true),
    closeModal: () => {
      setIsModalOpen(false);
      setCurrentStep(0);
      setSelectedCard(ClientRole.OWNER);
      setSelectedCardPerson(PersonFilterEnum.FISIC);
    },
    nextStep: () => setCurrentStep((prev) => prev + 1),
    backStep: () => setCurrentStep((prev) => prev - 1),
    createClient: () => {
      setIsSingle(true);
      setIsModalOpen(false);
      setCurrentStep(0);
      refetchClients();
    },
  };

  return {
    loadingClientsDelete,
    loadingClientsArchived,
    totalPage:
      personFilter === PersonFilterEnum.FISIC
        ? fisicCliets?.getFisicClientsByWorkspaceId.numberOfPages
        : legalClients?.getLegalEntities.numberOfPages || 0,
    totalItems:
      personFilter === PersonFilterEnum.FISIC
        ? fisicCliets?.getFisicClientsByWorkspaceId.numberOfClients
        : legalClients?.getLegalEntities.numberOfLegalEntities || 0,
    currentPage: page,
    onPageChange: (page: number) => setPage(page),
    searchQueryBar,
    setSearchQueryBar,
    tabsSelectorClients,
    tabsSelectorClientsFilter,
    modeList,
    setModeList,
    personFilter,
    handlePersonChange,
    handleStatusChange,
    isCreate,
    setIsCreate,
    setPersonFilter,
    statusFilter,
    setStatusFilter,
    isModalOpen,
    currentStep,
    setCurrentStep,
    selectedCard,
    setSelectedCard,
    selectedCardPerson,
    setSelectedCardPerson,
    isSingle,
    setIsSingle,
    addCollaboratorModal,
    setChangeCollaboratorModal,
    changeCollaboratorModal,
    setAddCollaboratorModal,
    searchQuery,
    setSearchQuery,
    selectedCollaborator,
    setSelectedCollaborator,
    clientsFisic: fisicCliets?.getFisicClientsByWorkspaceId,
    clientsLegal: legalClients?.getLegalEntities,
    filteredClients,
    collaborators,
    availableCollaboratorsForChange,
    handleDropdownAction,
    handleAddCollaborator,
    handleChangeCollaborator,
    handleDeleteClient,
    removeCollaboratorModal,
    setRemoveCollaboratorModal,
    handleRemoveCollaborator,
    handleArchiveClient,
    handleNewClientFlow,
    loadingClients,
    selectedCollaboratorsOld,
    setSelectedCollaboratorsOld,
    selectedCollaboratorOld,
    setSelectedCollaboratorOld,
    handleRefetch: refetchClients,
    allProperties,
    refetchProperties,
    setClientId,
    loadingProperties,
    isOpenModalDelete,
    onOpenModalDelete,
    onCloseModalDelete,
    isOpenModalArchived,
    onOpenModalArchived,
    onCloseModalArchived,
    loadingClientsColaborator,
  };
};

export default useClientsPage;
