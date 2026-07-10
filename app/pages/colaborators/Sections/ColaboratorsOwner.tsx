import useColaboratorPage from "../useColaboratorsPage";
import ColaboratorsTemplate from "./ColaboratorsTemplate";
import { FilterTypesEnum } from "~/components/FilterContainer/types";
import { RangeValue, useOrFilter } from "~/hooks/useOrFilter";
import {
  createCheckboxFilter,
  createFilterSection,
  buildOptions,
  createRadioFilter,
} from "~/utils/filterUtils";
import {
  AccountStatusFilter,
  RegistrationDateFilter,
  LastActivityFilter,
  RolEnum,
} from "~/api/collaborators/types";
import { useEffect, useMemo } from "react";
import { SearchableItem, OrFilter } from "~/components";

const ColaboratorsOwner = () => {
  const {
    filters,
    isModalOpen: showModalFilter,
    updateFilter,
    clearFilters,
    openModal: openFilterModal,
    closeModal: closeFilterModal,
    getFilterValue,
  } = useOrFilter({
    initialState: {
      accountStatus: [],
      registrationDate: [],
      lastActivity: [],
      managers: [],
      clientsCountRange: { min: null, max: null },
      advisersCountRange: { min: null, max: null },
      sortByAdvisers: "HIGHEST_NUMBER",
    },
  });

  const colaboratorsPageData = useColaboratorPage(filters) as ReturnType<
    typeof useColaboratorPage
  >;

  const searchableCollaboratorsManagers = useMemo<SearchableItem[]>(() => {
    // Usar allAdvisersComplete del hook
    const collabs = colaboratorsPageData.allManagersComplete || [];
    if (!collabs || !Array.isArray(collabs)) return [];

    return collabs.map((collab) => ({
      _id: collab._id,
      name: collab.name || "",
      surename: collab.surename || "",
      email: collab.email || "",
      status: collab.status,
      rol: collab.rol,
      photo: collab.photo,
      phone: collab.phone,
    }));
  }, [colaboratorsPageData.allManagersComplete]);

  const searchableCollaboratorsAdvisers = useMemo<SearchableItem[]>(() => {
    // Usar allAdvisersComplete del hook
    const collabs = colaboratorsPageData.allAdvisersComplete || [];
    if (!collabs || !Array.isArray(collabs)) return [];

    return collabs.map((collab) => ({
      _id: collab._id,
      name: collab.name || "",
      surename: collab.surename || "",
      email: collab.email || "",
      status: collab.status,
      rol: collab.rol,
      photo: collab.photo,
      phone: collab.phone,
    }));
  }, [colaboratorsPageData.allAdvisersComplete]);

  const filterSectionsManager = useMemo(
    () => [
      createFilterSection("", [
        createCheckboxFilter(
          "Estado de cuenta",
          getFilterValue("accountStatus") as AccountStatusFilter[],
          (value) => updateFilter("accountStatus", value),
          buildOptions([
            { label: "Conectado", value: "CONNECTED" },
            { label: "Desconectado", value: "DISCONNECTED" },
            { label: "Invitación pendiente", value: "PENDING_INVITATION" },
            { label: "Desactivado", value: "DEACTIVATED" },
          ]),
        ),
        createCheckboxFilter(
          "Fecha de alta",
          getFilterValue("registrationDate") as RegistrationDateFilter[],
          (value) => updateFilter("registrationDate", value),
          buildOptions([
            { label: "Hoy", value: "TODAY" },
            { label: "Últimos 7 días", value: "LAST_7_DAYS" },
            { label: "Últimos 30 días", value: "LAST_30_DAYS" },
            { label: "Últimos 90 días", value: "LAST_90_DAYS" },
            { label: "Mes actual", value: "CURRENT_MONTH" },
          ]),
        ),
        createCheckboxFilter(
          "Última actividad",
          getFilterValue("lastActivity") as LastActivityFilter[],
          (value) => updateFilter("lastActivity", value),
          buildOptions([
            { label: "Conectado", value: "CONNECTED" },
            { label: "Desconectado", value: "DISCONNECTED" },
            { label: "Sin actividad 30 días", value: "NO_ACTIVITY_30_DAYS" },
            { label: "Invitación pendiente", value: "PENDING_INVITATION" },
          ]),
        ),
      ]),
      createFilterSection("Gerentes", [
        {
          label: "Gerentes",
          type: FilterTypesEnum.SEARCHABLE,
          value: getFilterValue("managers") as string[],
          onChange: (value: string[]) => updateFilter("managers", value),
          searchable: {
            items: searchableCollaboratorsManagers,
            placeholder: "Busca por nombre",
            searchFields: [
              "name",
              "surename",
              "email",
            ] as (keyof SearchableItem)[],
            maxHeight: "250px",
          },
        },
        {
          label: "Cantidad de Asesores",
          type: FilterTypesEnum.RANGE,
          value: (getFilterValue("advisersCountRange") as RangeValue) || {
            min: null,
            max: null,
          },
          onChange: (value: RangeValue) =>
            updateFilter("advisersCountRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 50,
            step: 1,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
      ]),
      createFilterSection("", [
        {
          label: "Número de clientes bajo su equipo",
          type: FilterTypesEnum.RANGE,
          value: (getFilterValue("clientsCountRange") as RangeValue) || {
            min: null,
            max: null,
          },
          onChange: (value: RangeValue) =>
            updateFilter("clientsCountRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 50,
            step: 1,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
        createRadioFilter(
          "Ordenar por",
          getFilterValue("sortByAdvisers") as string,
          (value) =>
            updateFilter("sortByAdvisers", value === "all" ? null : value),
          buildOptions([
            { label: "Mayor número de asesores", value: "HIGHEST_NUMBER" },
            { label: "Menor número de asesores", value: "LOWEST_NUMBER" },
          ]),
        ),
      ]),
    ],
    [getFilterValue, updateFilter, searchableCollaboratorsManagers],
  );
  const filterSectionsAdviser = useMemo(
    () => [
      createFilterSection("", [
        createCheckboxFilter(
          "Estado de cuenta",
          getFilterValue("accountStatus") as AccountStatusFilter[],
          (value) => updateFilter("accountStatus", value),
          buildOptions([
            { label: "Conectado", value: "CONNECTED" },
            { label: "Desconectado", value: "DISCONNECTED" },
            { label: "Invitación pendiente", value: "PENDING_INVITATION" },
            { label: "Desactivado", value: "DEACTIVATED" },
          ]),
        ),
        createCheckboxFilter(
          "Fecha de alta",
          getFilterValue("registrationDate") as RegistrationDateFilter[],
          (value) => updateFilter("registrationDate", value),
          buildOptions([
            { label: "Hoy", value: "TODAY" },
            { label: "Últimos 7 días", value: "LAST_7_DAYS" },
            { label: "Últimos 30 días", value: "LAST_30_DAYS" },
            { label: "Últimos 90 días", value: "LAST_90_DAYS" },
            { label: "Mes actual", value: "CURRENT_MONTH" },
          ]),
        ),
        createCheckboxFilter(
          "Última actividad",
          getFilterValue("lastActivity") as LastActivityFilter[],
          (value) => updateFilter("lastActivity", value),
          buildOptions([
            { label: "Conectado", value: "CONNECTED" },
            { label: "Desconectado", value: "DISCONNECTED" },
            { label: "Sin actividad 30 días", value: "NO_ACTIVITY_30_DAYS" },
            { label: "Invitación pendiente", value: "PENDING_INVITATION" },
          ]),
        ),
      ]),
      createFilterSection("Asesores", [
        {
          label: "Asesores",
          type: FilterTypesEnum.SEARCHABLE,
          value: getFilterValue("advisers") as string[],
          onChange: (value: string[]) => updateFilter("advisers", value),
          searchable: {
            items: searchableCollaboratorsAdvisers,
            placeholder: "Busca por nombre",
            searchFields: [
              "name",
              "surename",
              "email",
            ] as (keyof SearchableItem)[],
            maxHeight: "250px",
          },
        },
        {
          label: "Número de clientes asignados",
          type: FilterTypesEnum.RANGE,
          value: (getFilterValue("advisersCountRange") as RangeValue) || {
            min: null,
            max: null,
          },
          onChange: (value: RangeValue) =>
            updateFilter("advisersCountRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 50,
            step: 1,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
      ]),
      createFilterSection("", [
        {
          label: "Número de operaciones activas",
          type: FilterTypesEnum.RANGE,
          value: (getFilterValue("clientsCountRange") as RangeValue) || {
            min: null,
            max: null,
          },
          onChange: (value: RangeValue) =>
            updateFilter("clientsCountRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 50,
            step: 1,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
        createRadioFilter(
          "Ordenar por",
          getFilterValue("sortByAdvisers") as string,
          (value) =>
            updateFilter("sortByAdvisers", value === "all" ? null : value),
          buildOptions([
            { label: "Mayor número de asesores", value: "HIGHEST_NUMBER" },
            { label: "Menor número de asesores", value: "LOWEST_NUMBER" },
          ]),
        ),
      ]),
    ],
    [getFilterValue, updateFilter, searchableCollaboratorsManagers],
  );

  const handleClearFilters = () => {
    clearFilters();
  };

  useEffect(() => {
    handleClearFilters();
  }, [colaboratorsPageData.personFilter]);

  return (
    <>
      <ColaboratorsTemplate
        filteredColaborators={colaboratorsPageData.filteredColaborators || []}
        collaborators={colaboratorsPageData.allAdvisersForCombo || []}
        loadingColaborators={colaboratorsPageData.loading || false}
        totalPage={colaboratorsPageData.totalPage || 0}
        totalItems={colaboratorsPageData.totalItems || 0}
        currentPage={colaboratorsPageData.currentPage || 1}
        onPageChange={colaboratorsPageData.onPageChange}
        modeList={colaboratorsPageData.modeList || "table"}
        searchQuery={colaboratorsPageData.searchQuery || ""}
        personFilter={colaboratorsPageData.personFilter}
        showModal={colaboratorsPageData.showModal || false}
        showModalAddAdviser={colaboratorsPageData.showModalAddAdviser || false}
        isOpen={colaboratorsPageData.isOpen || false}
        isOpenAdviser={colaboratorsPageData.isOpenAdviser || false}
        isOpenClients={colaboratorsPageData.isOpenClients || false}
        colaborator={colaboratorsPageData.colaborator || null}
        adviser={colaboratorsPageData.adviser || null}
        selectedRole={colaboratorsPageData.selectedRole}
        loading={colaboratorsPageData.loading || false}
        loadingAddAdviser={colaboratorsPageData.loadingAddAdviser || false}
        loadingDesactive={colaboratorsPageData.loadingDesactive || false}
        tabsSelectorColaboratorsAdmins={
          colaboratorsPageData.tabsSelectorColaboratorsAdmins || []
        }
        tabsOwnerColaboratorsFilter={
          colaboratorsPageData.tabsOwnerColaboratorsFilter
        }
        tabsManagerColaboratorsFilter={
          colaboratorsPageData.tabsManagerColaboratorsFilter
        }
        onFiltersClick={openFilterModal}
        setModeList={colaboratorsPageData.setModeList}
        setSearchQuery={colaboratorsPageData.setSearchQuery}
        setShowModal={colaboratorsPageData.setShowModal}
        setShowModalAddAdviser={colaboratorsPageData.setShowModalAddAdviser}
        setAdviser={colaboratorsPageData.setAdviser}
        setColaborator={colaboratorsPageData.setColaborator}
        setSelectedRole={(role) => colaboratorsPageData.setSelectedRole(role)}
        handleViewClick={colaboratorsPageData.handleViewClick}
        handleDropdownAction={colaboratorsPageData.handleDropdownAction}
        handleAddAdviser={colaboratorsPageData.handleAddAdviser}
        handleUpdateCollaborator={(colaborator, role) =>
          colaboratorsPageData.handleUpdateCollaborator(colaborator, role)
        }
        handleDesactivedCollaborator={
          colaboratorsPageData.handleDesactivedCollaborator
        }
        handlePersonChange={colaboratorsPageData.handlePersonChange}
        onClose={colaboratorsPageData.onClose}
        onCloseAdviser={colaboratorsPageData.onCloseAdviser}
        onCloseClients={colaboratorsPageData.onCloseClients}
        onOpenChangeAdviser={colaboratorsPageData.onOpenChangeAdviser}
        onOpenChangeClients={colaboratorsPageData.onOpenChangeClients}
        refetch={colaboratorsPageData.refetch}
      />

      <OrFilter
        isOpen={showModalFilter}
        onClose={closeFilterModal}
        filters={
          colaboratorsPageData.personFilter === RolEnum.MANAGER
            ? filterSectionsManager
            : filterSectionsAdviser
        }
        onClear={handleClearFilters}
        title="Filtros"
        columns={3}
        heightClass="min-h-[588px]"
        widthClass="max-w-[848px]"
      />
    </>
  );
};

export default ColaboratorsOwner;
