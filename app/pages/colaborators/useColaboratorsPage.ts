import { useQuery } from "@apollo/client/index";
import { useDisclosure } from "@heroui/modal";
import { useDebounce } from "@uidotdev/usehooks";
import { useCallback, useEffect, useMemo, useState } from "react";
import { GET_COLLABORATORS } from "~/api/collaborators/querys";
import {
  Collaborator,
  CollaboratorFiltersInput,
  CollaboratorRol,
  CollaboratorStatus,
  GetCollaboratorsQueryVariables,
  GetCollaboratorsResponse,
  RolEnum,
  UpdateCollaboratorInput,
} from "~/api/collaborators/types";
import { useCollaborators } from "~/hooks";
import { TabsCustom } from "~/pages/colaborators/@types";

// Tipo para opciones de combo/select
interface OptionsCombo {
  name: string;
  id: string;
}

// Tipos para los filtros del modal - alineados con CollaboratorFiltersInput
export type SortOption = "recientes" | "antiguos" | "asc" | "desc";

// Mapeo directo a AccountStatusFilter
export type StatusFilterUI =
  | "conectado" // -> CONNECTED
  | "desconectado" // -> DISCONNECTED
  | "invitacion-pendiente" // -> PENDING_INVITATION
  | "desactivado"; // -> DEACTIVATED

// Mapeo directo a RegistrationDateFilter
export type DateFilterUI =
  | "hoy" // -> TODAY
  | "ultimos-7-dias" // -> LAST_7_DAYS
  | "ultimos-30-dias" // -> LAST_30_DAYS
  | "ultimos-90-dias" // -> LAST_90_DAYS
  | "mes-actual"; // -> CURRENT_MONTH

export const useColaboratorPage = (externalFilters?: any) => {
  const { updateCollaborator, getCollaborators, addAdviserToClient } =
    useCollaborators();
  const { isOpen, onOpen, onOpenChange, onClose } = useDisclosure();
  const {
    isOpen: isOpenAdviser,
    onOpen: onOpenAdviser,
    onOpenChange: onOpenChangeAdviser,
    onClose: onCloseAdviser,
  } = useDisclosure();
  const {
    isOpen: isOpenClients,
    onOpen: onOpenClients,
    onOpenChange: onOpenChangeClients,
    onClose: onCloseClients,
  } = useDisclosure();
  const [showModalAddAdviser, setShowModalAddAdviser] =
    useState<boolean>(false);

  const [modeList, setModeList] = useState<"cards" | "table">("table");
  const [colaborator, setColaborator] = useState<Collaborator | null>(null);
  const [adviser, setAdviser] = useState<Collaborator | null>(null);
  const [personFilter, setPersonFilter] = useState<RolEnum>(RolEnum.MANAGER);
  const [showModal, setShowModal] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRole, setSelectedRole] = useState(CollaboratorRol.MANAGER);
  const [searchQuery, setSearchQuery] = useState("");
  const [loadingColaborators, setLoadingColaborators] = useState(false);
  const [loadingDesactive, setLoadingDesactive] = useState(false);
  const [loadingAddAdviser, setLoadingAddAdviser] = useState(false);

  const debouncedSearchQuery = useDebounce(searchQuery, 400);

  // Debounce external filters to avoid excessive API calls (especially for range sliders)
  const debouncedExternalFilters = useDebounce(externalFilters, 600);

  // Query separada para obtener todos los advisers sin filtros
  const { data: advisers, refetch: advisersRefetch } = useQuery<
    GetCollaboratorsResponse,
    GetCollaboratorsQueryVariables
  >(GET_COLLABORATORS, {
    variables: {
      input: {
        rol: RolEnum.ADVISER,
        limit: 100, // Límite alto para obtener todos los advisers
        page: 1,
      },
    },
  });
  const { data: managers, refetch: managersRefetch } = useQuery<
    GetCollaboratorsResponse,
    GetCollaboratorsQueryVariables
  >(GET_COLLABORATORS, {
    variables: {
      input: {
        rol: RolEnum.MANAGER,
        limit: 100, // Límite alto para obtener todos los advisers
        page: 1,
      },
    },
  });

  const queryVariables = useMemo(() => {
    // Construir filtros basados en los estados del modal
    const filters: CollaboratorFiltersInput = {};

    // Usar directamente los filtros que coinciden con CollaboratorFiltersInput
    if (
      debouncedExternalFilters?.accountStatus &&
      debouncedExternalFilters.accountStatus.length > 0
    ) {
      filters.accountStatus = debouncedExternalFilters.accountStatus;
    }

    if (
      debouncedExternalFilters?.registrationDate &&
      debouncedExternalFilters.registrationDate.length > 0
    ) {
      filters.registrationDate = debouncedExternalFilters.registrationDate;
    }

    if (
      debouncedExternalFilters?.lastActivity &&
      debouncedExternalFilters.lastActivity.length > 0
    ) {
      filters.lastActivity = debouncedExternalFilters.lastActivity;
    }

    if (
      debouncedExternalFilters?.managers &&
      debouncedExternalFilters.managers.length > 0
    ) {
      filters.managers = debouncedExternalFilters.managers;
    }

    if (debouncedExternalFilters?.clientsCountRange) {
      filters.clientsCountRange = debouncedExternalFilters.clientsCountRange;
    }

    if (debouncedExternalFilters?.advisersCountRange) {
      filters.advisersCountRange = debouncedExternalFilters.advisersCountRange;
    }

    const result = {
      input: {
        limit: 9,
        page: currentPage,
        query: debouncedSearchQuery,
        rol: personFilter,
        filters: Object.keys(filters).length > 0 ? filters : undefined,
        sortByAdvisers: debouncedExternalFilters?.sortByAdvisers || undefined,
      },
    };

    return result;
  }, [
    debouncedSearchQuery,
    personFilter,
    currentPage,
    debouncedExternalFilters,
  ]);

  // Query principal para obtener colaboradores con filtros
  const {
    data: colaborators,
    refetch: colaboratorRefetch,
    loading: loadingQuery,
  } = useQuery<GetCollaboratorsResponse, GetCollaboratorsQueryVariables>(
    GET_COLLABORATORS,
    {
      variables: queryVariables,
      fetchPolicy: "cache-and-network",
    },
  );

  const refetchColaborators = useCallback(() => {
    setLoadingColaborators(true);
    colaboratorRefetch(queryVariables).finally(() =>
      setLoadingColaborators(false),
    );
  }, [colaboratorRefetch, queryVariables]);

  // Initial fetch
  useEffect(() => {
    refetchColaborators();
  }, [refetchColaborators]);

  // Nuevo useEffect para resetear página cuando cambian los filtros externos
  useEffect(() => {
    if (debouncedExternalFilters) {
      setCurrentPage(1); // Resetear página cuando cambian los filtros
    }
  }, [debouncedExternalFilters]);

  const handleViewClick = () => {
    setShowModal((prev) => !prev);
  };

  const filteredColaborators = useMemo(() => {
    if (!colaborators) return [];

    // Siempre devolver los colaboradores de la respuesta
    // La búsqueda ya se maneja en el servidor a través de debouncedSearchQuery
    return colaborators.getCollaborators.collaborators;
  }, [colaborators]);

  const collaborators = useMemo(() => {
    return [...(colaborators?.getCollaborators.collaborators || [])];
  }, [colaborators]);

  // Variable que trae todos los advisers (asesores) como opciones para combo
  // Usa la query separada de advisers, no depende de los filtros de la pestaña actual
  const allAdvisers: OptionsCombo[] = useMemo(() => {
    if (!advisers?.getCollaborators.collaborators) return [];

    // No necesita filtro porque la query ya trae solo advisers
    return advisers.getCollaborators.collaborators.map((colaborator) => ({
      name: `${colaborator.name} ${colaborator.surename}`,
      id: colaborator._id,
    }));
  }, [advisers]);

  // Variable que trae todos los advisers como objetos Collaborator completos
  const allAdvisersComplete: Collaborator[] = useMemo(() => {
    if (!advisers?.getCollaborators.collaborators) return [];
    return advisers.getCollaborators.collaborators;
  }, [advisers]);
  const allManagersComplete: Collaborator[] = useMemo(() => {
    if (!managers?.getCollaborators.collaborators) return [];
    return managers.getCollaborators.collaborators;
  }, [managers]);

  // Variable que trae todos los advisers con formato para ComboInput
  const allAdvisersForCombo = useMemo(() => {
    if (!advisers?.getCollaborators.collaborators) return [];
    return advisers.getCollaborators.collaborators.map((colaborator) => ({
      ...colaborator, // Mantener todas las propiedades del Collaborator
      id: colaborator._id, // Agregar id para ComboInput
      name: `${colaborator.name} ${colaborator.surename}`, // Nombre completo para mostrar
    }));
  }, [advisers]);

  const handlePersonChange = (status: string) => {
    setPersonFilter(status as RolEnum);
    setCurrentPage(1);
  };

  const tabsSelectorColaborators = useMemo(() => {
    const data = colaborators?.getCollaborators;
    if (!data) return [];

    const number = (data.asesoresCount ?? 0) + (data.gerentesCount ?? 0);

    return [
      {
        key: "colaborators",
        title: "Colaboradores",
        number,
      },
    ];
  }, [colaborators]);

  const tabsSelectorColaboratorsAdmins = useMemo(() => {
    const data = colaborators?.getCollaborators;
    if (!data) return [];

    const number = (data.asesoresCount ?? 0) + (data.gerentesCount ?? 0);

    return [
      {
        key: "ejecutivos",
        title: "Ejecutivos",
        number,
      },
    ];
  }, [colaborators]);

  const tabsOwnerColaboratorsFilter: TabsCustom[] = [
    { key: RolEnum.MANAGER, title: "Gerentes" },
    { key: RolEnum.ADVISER, title: "Asesores" },
  ];

  const tabsManagerColaboratorsFilter: TabsCustom[] = [
    { key: RolEnum.ADVISER, title: "Asesores" },
  ];

  const handleDropdownAction = (
    actionKey: string,
    collaborator: Collaborator,
  ) => {
    switch (actionKey) {
      case "deactivate-account":
        onOpen();
        setColaborator(collaborator);
        break;
      case "add-new-colaborators":
        setShowModalAddAdviser(true);
        setColaborator(collaborator);
        break;
      case "view-advisers":
        onOpenAdviser();
        break;
      case "view-clients":
        onOpenClients();
        break;
      //todo: implementar enviar invitacion
      case "send-invitation":
        break;

      default:
        break;
    }
  };

  const handleDesactivedCollaborator = async (collaborator: Collaborator) => {
    let status = CollaboratorStatus.ACTIVE;
    try {
      if (!collaborator) return;
      if (collaborator.status === CollaboratorStatus.ACTIVE) {
        status = CollaboratorStatus.INACTIVE;
      } else {
        status = CollaboratorStatus.ACTIVE;
      }
      setLoadingDesactive(true);
      await updateCollaborator[0]({
        variables: {
          data: {
            name: collaborator?.name,
            surename: collaborator?.surename,
            phone: "",
            id: collaborator?._id,
            collaboratorRol: collaborator.rol,
            collaboratorStatus: status,
            photo: "",
          } as UpdateCollaboratorInput,
        },
      });
      refetchColaborators();
    } catch (error) {
      console.error("Error al actualizar el rol:", error);
    } finally {
      setLoadingDesactive(false);
      onClose();
    }
  };

  const handleUpdateCollaborator = async (
    collaborator: Collaborator,
    newRole: CollaboratorRol,
  ) => {
    try {
      if (!collaborator) return;

      await updateCollaborator[0]({
        variables: {
          data: {
            name: collaborator?.name,
            surename: collaborator?.surename,
            phone: "",
            id: collaborator?._id,
            collaboratorRol: newRole,
            collaboratorStatus: collaborator?.status,
            photo: "",
          } as UpdateCollaboratorInput,
        },
      });
      refetchColaborators();
    } catch (error) {
      console.error("Error al actualizar el rol:", error);
    }
  };

  const handleAddAdviser = async () => {
    try {
      setLoadingAddAdviser(true);

      if (!adviser?._id) {
        console.error("No se pudo obtener el ID del adviser");
        return;
      }

      await addAdviserToClient[0]({
        variables: {
          data: {
            adviserId: adviser._id,
            collaboratorId: colaborator?._id ?? "",
          },
        },
      });
    } catch (error) {
      console.error("Error al actualizar", error);
    } finally {
      refetchColaborators();
      setShowModalAddAdviser(false);
      setLoadingAddAdviser(false);
    }
  };

  return {
    onPageChange: (page: number) => setCurrentPage(page),
    currentPage,
    totalItems:
      (personFilter === RolEnum.MANAGER
        ? colaborators?.getCollaborators.gerentesCount
        : colaborators?.getCollaborators?.asesoresCount) || 0,
    totalPage: colaborators?.getCollaborators?.totalPages || 0,
    showModalAddAdviser,
    setShowModalAddAdviser,
    loadingAddAdviser,
    tabsSelectorColaboratorsAdmins,
    adviser,
    setAdviser,
    handleAddAdviser,
    isOpenClients,
    onOpenClients,
    onOpenChangeClients,
    onCloseClients,
    setColaborator,
    isOpenAdviser,
    onOpenAdviser,
    onOpenChangeAdviser,
    onCloseAdviser,
    loadingDesactive,
    handleDesactivedCollaborator,
    isOpen,
    onOpenChange,
    onOpen,
    colaborator,
    onClose,
    tabsSelectorColaborators,
    tabsManagerColaboratorsFilter,
    tabsOwnerColaboratorsFilter,
    modeList,
    setModeList,
    personFilter,
    setPersonFilter,
    showModal,
    setShowModal,
    setCurrentPage,
    handlePersonChange,
    handleViewClick,
    collaborators,
    allAdvisers,
    allAdvisersComplete,
    allManagersComplete,
    allAdvisersForCombo,
    advisersRefetch,
    handleDropdownAction,
    selectedRole,
    setSelectedRole,
    handleUpdateCollaborator,
    searchQuery,
    setSearchQuery,
    filteredColaborators,
    refetch: refetchColaborators,
    loading: loadingColaborators || loadingQuery,
  };
};

export default useColaboratorPage;
