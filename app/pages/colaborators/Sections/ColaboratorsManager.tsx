import useColaboratorPage from "../useColaboratorsPage";
import ColaboratorsTemplate from "./ColaboratorsTemplate";
import OrFilter from "~/components/FilterContainer";
import { useOrFilter } from "~/hooks/useOrFilter";
import {
  createCheckboxFilter,
  createRadioFilter,
  createFilterSection,
  buildOptions,
} from "~/utils/filterUtils";
import {
  AccountStatusFilter,
  RegistrationDateFilter,
  LastActivityFilter,
} from "~/api/collaborators/types";
import { useMemo } from "react";

const ColaboratorsManager = () => {
  // Filter states using the new hook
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
      sortBy: "recientes",
      accountStatus: [],
      registrationDate: [],
      lastActivity: [],
      managers: [],
      clientsCountRange: null,
      advisersCountRange: null,
    },
    onFilterChange: () => {
      // Los filtros se aplicarán automáticamente a través del hook useColaboratorsPage
    },
  });

  const colaboratorsPageData = useColaboratorPage(filters);

  // Filter configuration using the new utilities
  const filterSections = useMemo(
    () => [
      createFilterSection("Ordenar por", [
        createRadioFilter(
          "Ordenar por",
          getFilterValue("sortBy") as string,
          (value) => updateFilter("sortBy", value),
          buildOptions([
            { label: "Más recientes", value: "recientes" },
            { label: "Más antiguos", value: "antiguos" },
            { label: "A-Z", value: "asc" },
            { label: "Z-A", value: "desc" },
          ]),
        ),
      ]),
      createFilterSection("Estado de cuenta", [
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
      ]),
      createFilterSection("Fecha de registro", [
        createCheckboxFilter(
          "Período de registro",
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
      ]),
      createFilterSection("Última actividad", [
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
    ],
    [getFilterValue, updateFilter],
  );

  const handleClearFilters = () => {
    clearFilters();
  };

  return (
    <>
      <ColaboratorsTemplate
        {...colaboratorsPageData}
        filteredColaborators={colaboratorsPageData.filteredColaborators || []}
        collaborators={colaboratorsPageData.filteredColaborators || []}
        loadingColaborators={colaboratorsPageData.loading}
        onFiltersClick={openFilterModal}
        setSelectedRole={(role) => colaboratorsPageData.setSelectedRole(role)}
        handleUpdateCollaborator={(colaborator, role) =>
          colaboratorsPageData.handleUpdateCollaborator(colaborator, role)
        }
        tabsManagerColaboratorsFilter={
          colaboratorsPageData.tabsManagerColaboratorsFilter
        }
      />

      <OrFilter
        isOpen={showModalFilter}
        onClose={closeFilterModal}
        filters={filterSections}
        onClear={handleClearFilters}
        title="Filtros"
        columns={3}
        heightClass="min-h-[588px]"
        widthClass="max-w-[848px]"
      />
    </>
  );
};

export default ColaboratorsManager;
