import useClientsPage from "~/pages/clients/useClientsPage";
import ClientsTemplate from "./ClientsTemplate";
import { MlSearchBar } from "~/lib/atomic/molecules";
import { useMemo } from "react";
import OrFilter from "~/components/FilterContainer";
import { useOrFilter } from "~/hooks/useOrFilter";
import {
  createCheckboxFilter,
  createRadioFilter,
  createDateFilter,
  createInputFilter,
  createFilterSection,
  buildOptions,
} from "~/utils/filterUtils";
import { FilterTypesEnum } from "~/components/FilterContainer/types";
import { CalendarDate } from "@internationalized/date";
import { SearchableItem } from "~/components";
import { TypeRole, useLoginStore } from "~/store/loginStore";
import useColaboratorPage from "~/pages/colaborators/useColaboratorsPage";

const ClientsAdviser = () => {
  const { role } = useLoginStore();
  const { collaborators } = useColaboratorPage();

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
      sortBy: "createdAt",
      sortOrder: "asc",
      roles: [],
      nationality: "MEXICAN",
      emailVerified: null,
      phoneVerified: null,
      responsibleAccount: [],
      formStatus: [],
      completionPercentage: [],
      operationStatus: [],
      location: {
        state: "",
        district: "",
        neighborhood: "",
        postalCode: "",
      },
      start: null,
      end: null,
      collaborators: [],
    },
  });

  const clientsPageData = useClientsPage(filters);

  const searchableCollaborators = useMemo<SearchableItem[]>(() => {
    if (!collaborators || !Array.isArray(collaborators)) return [];

    return collaborators.map((collab) => ({
      _id: collab._id,
      name: collab.name || "",
      surename: collab.surename || "",
      email: collab.email || "",
      status: collab.status,
      rol: collab.rol,
      photo: collab.photo,
      phone: collab.phone,
    }));
  }, [collaborators]);

  const filterSections = useMemo(
    () => [
      createFilterSection("Perfil", [
        createCheckboxFilter(
          "Roles",
          getFilterValue("roles") as string[],
          (value) => updateFilter("roles", value),
          buildOptions([
            { label: "Propietario", value: "OWNER" },
            { label: "Inquilino", value: "TENANT" },
            { label: "Fiador", value: "GUARANTOR" },
            { label: "Obligado solidario", value: "JOINT_OBLIGOR" },
            { label: "Sin rol", value: "NO_ROLE" },
          ]),
        ),
        createRadioFilter(
          "Nacionalidad",
          getFilterValue("nationality") as string,
          (value) =>
            updateFilter("nationality", value === "all" ? null : value),
          buildOptions([
            { label: "Mexicano", value: "MEXICAN", icon: "circle-flags:mx" },
            { label: "Extranjero", value: "FOREIGN" },
          ]),
        ),
        createCheckboxFilter(
          "Verificación de contacto",
          getFilterValue("verification") as string[],
          (value) => updateFilter("verification", value),
          buildOptions([
            { label: "Mail verificado", value: "VALIDATE_EMAIL" },
            { label: "Teléfono verificado", value: "VALIDATE_PHONE" },
          ]),
        ),
      ]),
      createFilterSection("Relación y visibilidad", [
        role === TypeRole.ADMIN &&
          createCheckboxFilter(
            "Cuenta responsable",
            getFilterValue("responsibleAccount") as string[],
            (value) => updateFilter("responsibleAccount", value),
            buildOptions([
              { label: "Inmobiliaria", value: "REAL_ESTATE_AGENCY" },
              { label: "Asesor independiente", value: "INDEPENDENT_ADVISER" },
              { label: "Propietario", value: "OWNER" },
            ]),
          ),
        {
          label: "Colaborador asignado",
          type: FilterTypesEnum.SEARCHABLE,
          value: getFilterValue("collaborators") as string[],
          onChange: (value: string[]) => updateFilter("collaborators", value),
          searchable: {
            items: searchableCollaborators,
            placeholder: "Busca por nombre",
            searchFields: [
              "name",
              "surename",
              "email",
            ] as (keyof SearchableItem)[],
            maxHeight: "250px",
          },
        },
      ]),
      createFilterSection("Actividad y formularios", [
        createCheckboxFilter(
          "Formularios",
          getFilterValue("formStatus") as string[],
          (value) => updateFilter("formStatus", value),
          buildOptions([
            { label: "No enviado", value: "NOT_SENT" },
            { label: "Enviado", value: "SENT" },
            { label: "Completado", value: "COMPLETED" },
            { label: "Expirado", value: "EXPIRED" },
          ]),
        ),
        createCheckboxFilter(
          "% de completitud",
          getFilterValue("completionPercentage") as string[],
          (value) => updateFilter("completionPercentage", value),
          buildOptions([
            { label: "0-25%", value: "RANGE_0_25" },
            { label: "26-50%", value: "RANGE_26_50" },
            { label: "51-75%", value: "RANGE_51_75" },
            { label: "76-100%", value: "RANGE_76_100" },
          ]),
        ),
        createCheckboxFilter(
          "Estado de operaciones",
          getFilterValue("operationStatus") as string[],
          (value) => updateFilter("operationStatus", value),
          buildOptions([
            { label: "Vigente", value: "CURRENT" },
            { label: "Investigación", value: "INVESTIGATION" },
            { label: "Por renovar", value: "TO_RENEW" },
          ]),
        ),
      ]),
      createFilterSection("Ubicación y fechas", [
        createInputFilter(
          "Ubicación",
          (getFilterValue("location") as
            | Record<string, string>
            | undefined) || {
            state: "",
            district: "",
            neighborhood: "",
            postalCode: "",
          },
          (value) => updateFilter("location", value),
          [
            { label: "Estado", key: "state", placeholder: "Ingresa el estado" },
            {
              label: "Municipio",
              key: "district",
              placeholder: "Ingresa el municipio",
            },
            {
              label: "Alcaldía",
              key: "neighborhood",
              placeholder: "Ingresa la alcaldía",
            },
            {
              label: "Código postal",
              key: "postalCode",
              placeholder: "Ingresa el código postal",
            },
          ],
        ),
        createDateFilter(
          "Rango de fecha de creación",
          getFilterValue("start") as CalendarDate | null,
          getFilterValue("end") as CalendarDate | null,
          (date) => updateFilter("start", date),
          (date) => updateFilter("end", date),
        ),
      ]),
    ],
    [getFilterValue, updateFilter, role, searchableCollaborators],
  );

  const handleClearFilters = () => {
    clearFilters();
  };

  return (
    <>
      {/* Barra de búsqueda personalizada con iconos */}
      <MlSearchBar
        buttons={[
          {
            children: "Filtros",
            color: "blue6",
            variant: "ghost",
            onClick: openFilterModal,
            icon: {
              name: "material-symbols:page-info-outline-rounded",
              library: "iconify",
              color: "neutral1",
              colorSource: "text-color",
            },
          } as any,
          {
            children: "Nuevo Cliente",
            color: "aqua4",
            variant: "solid",
            onClick: clientsPageData.handleNewClientFlow.openModal,
            icon: {
              name: "material-symbols:add-circle-outline-rounded",
              library: "iconify",
              color: "neutral9",
              colorSource: "text-color",
            },
          } as any,
        ]}
        iconButtons={[
          {
            icon: {
              name: "material-symbols:format-list-bulleted-rounded",
              library: "iconify",
              color: "blue4",
              colorSource: "text-color",
            },
            color: "neutral9",
            onClick: () => clientsPageData.setModeList("table"),
            key: "table",
            variant:
              clientsPageData.modeList === "table" ? "bordered" : "faded",
            isIconOnly: true,
          },
          {
            icon: {
              name: "material-symbols:grid-view-outline-rounded",
              library: "iconify",
              color: "blue4",
              colorSource: "text-color",
            },
            color: "neutral9",
            onClick: () => clientsPageData.setModeList("cards"),
            key: "cards",
            variant:
              clientsPageData.modeList === "cards" ? "bordered" : "faded",
            isIconOnly: true,
          },
        ]}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
          clientsPageData.setSearchQueryBar(event.target.value)
        }
        value={clientsPageData.searchQueryBar}
      />

      {/* Template sin la barra de búsqueda */}
      <ClientsTemplate
        {...clientsPageData}
        hideSearchBar
        onFiltersClick={openFilterModal}
      />

      {/* Modal de filtros usando OrFilter */}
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

export default ClientsAdviser;
