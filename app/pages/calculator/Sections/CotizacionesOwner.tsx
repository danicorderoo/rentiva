import { useMemo, useEffect } from "react";
import CotizacionesTables from "./CotizacionesTables";
import OrFilter from "~/components/FilterContainer";
import { useOrFilter } from "~/hooks/useOrFilter";
import {
  createCheckboxFilter,
  createRadioFilter,
  createDateFilter,
  createFilterSection,
  buildOptions,
} from "~/utils/filterUtils";
import { FilterTypesEnum } from "~/components/FilterContainer/types";
import { RangeValue } from "~/hooks/useOrFilter";
import { CotizacionSort, Status } from "~/api/cotizacion/types";

interface CotizacionesOwnerProps {
  personFilter: Status;
  onPersonFilterChange: (status: Status) => void;
}

const CotizacionesOwner = ({
  personFilter,
  onPersonFilterChange,
}: CotizacionesOwnerProps) => {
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
      sort: CotizacionSort.RECENT,
      responsibleAccounts: [],
      coverageIds: [],
      propertyTypes: [],
      rentRange: { min: null, max: null },
      isRenewal: null,
      createdAtRange: null,
      archiveReasons: [],
      archivedAtRange: null,
    },
  });

  const filterSectionsActives = useMemo(
    () => [
      createFilterSection("", [
        createRadioFilter(
          "Ordenar por",
          (getFilterValue("sort") as string) || CotizacionSort.RECENT,
          (value) => updateFilter("sort", value),
          buildOptions([
            { label: "Más recientes", value: CotizacionSort.RECENT },
            { label: "Más antiguos", value: CotizacionSort.OLD },
            { label: "A - Z", value: CotizacionSort.AZ },
            { label: "Z - A", value: CotizacionSort.ZA },
          ]),
        ),
        createCheckboxFilter(
          "Cuenta responsable",
          getFilterValue("responsibleAccounts") as string[],
          (value) => updateFilter("responsibleAccounts", value),
          buildOptions([
            { label: "Inmobiliaria", value: "REALSTATE" },
            { label: "Asesor independiente", value: "INDEPENDENT_ADVISER" },
            // { label: "Super Admin", value: "SUPER_ADMIN" },
            { label: "Propietario independiente", value: "INDEPENDENT_OWNER" },
          ]),
        ),
        createCheckboxFilter(
          "Cobertura",
          getFilterValue("coverageIds") as string[],
          (value) => updateFilter("coverageIds", value),
          buildOptions([
            { label: "R Silver", value: "698b72eaa95d467b781ed669" },
            { label: "R Blue", value: "698b72e0a95d467b781ed661" },
            { label: "R Black", value: "698b72c0a95d467b781ed651" },
          ]),
        ),
      ]),
      createFilterSection("", [
        createCheckboxFilter(
          "Tipo de inmueble",
          getFilterValue("propertyTypes") as string[],
          (value) => updateFilter("propertyTypes", value),
          buildOptions([
            { label: "Casa", value: "HOUSE" },
            { label: "Apartamento", value: "APARTMENT" },
            { label: "Comercial", value: "COMMERCIAL" },
            { label: "Oficina", value: "OFFICE" },
          ]),
        ),
        //todo:falta filtro en backend
        // createCheckboxFilter(
        //   "Estado",
        //   getFilterValue("propertyTypes") as string[],
        //   (value) => updateFilter("propertyTypes", value),
        //   buildOptions([
        //     { label: "Casa", value: "HOUSE" },
        //     { label: "Apartamento", value: "APARTMENT" },
        //     { label: "Comercial", value: "COMMERCIAL" },
        //     { label: "Oficina", value: "OFFICE" },
        //   ]),
        // ),
        {
          label: "Renta mensual",
          type: FilterTypesEnum.RANGE,
          value: getFilterValue("rentRange") as RangeValue,
          onChange: (value: RangeValue) => updateFilter("rentRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 200000,
            step: 1000,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
      ]),
      createFilterSection("", [
        createDateFilter(
          "Fecha de envio",
          (getFilterValue("createdAtRange") as any)?.start || null,
          (getFilterValue("createdAtRange") as any)?.end || null,
          (date) => {
            const current = (getFilterValue("createdAtRange") as any) || {};
            updateFilter("createdAtRange", { ...current, start: date });
          },
          (date) => {
            const current = (getFilterValue("createdAtRange") as any) || {};
            updateFilter("createdAtRange", { ...current, end: date });
          },
        ),
      ]),
    ],
    [getFilterValue, updateFilter],
  );
  const filterSectionsSaves = useMemo(
    () => [
      createFilterSection("", [
        createRadioFilter(
          "Ordenar por",
          (getFilterValue("sort") as string) || CotizacionSort.RECENT,
          (value) => updateFilter("sort", value),
          buildOptions([
            { label: "Más recientes", value: CotizacionSort.RECENT },
            { label: "Más antiguos", value: CotizacionSort.OLD },
            { label: "A - Z", value: CotizacionSort.AZ },
            { label: "Z - A", value: CotizacionSort.ZA },
          ]),
        ),
        createCheckboxFilter(
          "Cuenta responsable",
          getFilterValue("responsibleAccounts") as string[],
          (value) => updateFilter("responsibleAccounts", value),
          buildOptions([
            { label: "Inmobiliaria", value: "REALSTATE" },
            { label: "Asesor independiente", value: "INDEPENDENT_ADVISER" },
            // { label: "Super Admin", value: "SUPER_ADMIN" },
            { label: "Propietario independiente", value: "INDEPENDENT_OWNER" },
          ]),
        ),
        createRadioFilter(
          "Tipo de cotización",
          (getFilterValue("isRenewal") as boolean | null)?.toString() ||
            "false",
          (value) => updateFilter("isRenewal", value === "true"),
          buildOptions([
            { label: "Nueva cotización", value: "false" },
            { label: "Renovación", value: "true" },
          ]),
        ),
      ]),
      createFilterSection("", [
        createCheckboxFilter(
          "Cobertura",
          getFilterValue("coverageIds") as string[],
          (value) => updateFilter("coverageIds", value),
          buildOptions([
            { label: "R Silver", value: "698b72eaa95d467b781ed669" },
            { label: "R Blue", value: "698b72e0a95d467b781ed661" },
            { label: "R Black", value: "698b72c0a95d467b781ed651" },
          ]),
        ),
        createCheckboxFilter(
          "Tipo de inmueble",
          getFilterValue("propertyTypes") as string[],
          (value) => updateFilter("propertyTypes", value),
          buildOptions([
            { label: "Casa", value: "HOUSE" },
            { label: "Apartamento", value: "APARTMENT" },
            { label: "Comercial", value: "COMMERCIAL" },
            { label: "Oficina", value: "OFFICE" },
          ]),
        ),
      ]),
      createFilterSection("", [
        {
          label: "Renta mensual",
          type: FilterTypesEnum.RANGE,
          value: getFilterValue("rentRange") as RangeValue,
          onChange: (value: RangeValue) => updateFilter("rentRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 200000,
            step: 1000,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
        createDateFilter(
          "Fecha de envio",
          (getFilterValue("createdAtRange") as any)?.start || null,
          (getFilterValue("createdAtRange") as any)?.end || null,
          (date) => {
            const current = (getFilterValue("createdAtRange") as any) || {};
            updateFilter("createdAtRange", { ...current, start: date });
          },
          (date) => {
            const current = (getFilterValue("createdAtRange") as any) || {};
            updateFilter("createdAtRange", { ...current, end: date });
          },
        ),
      ]),
    ],
    [getFilterValue, updateFilter],
  );
  const filterSectionsArchived = useMemo(
    () => [
      createFilterSection("", [
        createRadioFilter(
          "Ordenar por",
          (getFilterValue("sort") as string) || CotizacionSort.RECENT,
          (value) => updateFilter("sort", value),
          buildOptions([
            { label: "Más recientes", value: CotizacionSort.RECENT },
            { label: "Más antiguos", value: CotizacionSort.OLD },
            { label: "A - Z", value: CotizacionSort.AZ },
            { label: "Z - A", value: CotizacionSort.ZA },
          ]),
        ),
        createCheckboxFilter(
          "Cuenta responsable",
          getFilterValue("responsibleAccounts") as string[],
          (value) => updateFilter("responsibleAccounts", value),
          buildOptions([
            { label: "Inmobiliaria", value: "REALSTATE" },
            { label: "Asesor independiente", value: "INDEPENDENT_ADVISER" },
            // { label: "Super Admin", value: "SUPER_ADMIN" },
            { label: "Propietario independiente", value: "INDEPENDENT_OWNER" },
          ]),
        ),
        createCheckboxFilter(
          "Motivo de archivo",
          getFilterValue("archiveReasons") as string[],
          (value) => updateFilter("archiveReasons", value),
          buildOptions([
            { label: "Convertida", value: "CONVERTIDA" },
            { label: "Vencida", value: "VENCIDA" },
            { label: "Rechazada", value: "RECHAZADA" },
            { label: "Duplicada", value: "DUPLICADA" },
            { label: "Otro", value: "OTRO" },
          ]),
        ),
      ]),
      createFilterSection("", [
        createCheckboxFilter(
          "Cobertura",
          getFilterValue("coverageIds") as string[],
          (value) => updateFilter("coverageIds", value),
          buildOptions([
            { label: "R Silver", value: "698b72eaa95d467b781ed669" },
            { label: "R Blue", value: "698b72e0a95d467b781ed661" },
            { label: "R Black", value: "698b72c0a95d467b781ed651" },
          ]),
        ),
        createCheckboxFilter(
          "Tipo de inmueble",
          getFilterValue("propertyTypes") as string[],
          (value) => updateFilter("propertyTypes", value),
          buildOptions([
            { label: "Casa", value: "HOUSE" },
            { label: "Apartamento", value: "APARTMENT" },
            { label: "Comercial", value: "COMMERCIAL" },
            { label: "Oficina", value: "OFFICE" },
          ]),
        ),
      ]),
      createFilterSection("", [
        {
          label: "Renta mensual",
          type: FilterTypesEnum.RANGE,
          value: getFilterValue("rentRange") as RangeValue,
          onChange: (value: RangeValue) => updateFilter("rentRange", value),
          rangeSlider: {
            minLimit: 0,
            maxLimit: 200000,
            step: 1000,
            minLabel: "Mínimo",
            maxLabel: "Máximo",
          },
        },
        createDateFilter(
          "Fecha de archivo",
          (getFilterValue("archivedAtRange") as any)?.start || null,
          (getFilterValue("archivedAtRange") as any)?.end || null,
          (date) => {
            const current = (getFilterValue("archivedAtRange") as any) || {};
            updateFilter("archivedAtRange", { ...current, start: date });
          },
          (date) => {
            const current = (getFilterValue("archivedAtRange") as any) || {};
            updateFilter("archivedAtRange", { ...current, end: date });
          },
        ),
      ]),
    ],
    [getFilterValue, updateFilter],
  );

  useEffect(() => {
    clearFilters();
  }, [personFilter]);

  const handleClearFilters = () => {
    clearFilters();
  };

  const currentFilterSections = useMemo(() => {
    switch (personFilter) {
      case Status.ACTIVE:
        return filterSectionsActives;
      case Status.IN_TRANSACTION:
        return filterSectionsSaves;
      case Status.ARCHIVED:
        return filterSectionsArchived;
      default:
        return filterSectionsActives;
    }
  }, [
    personFilter,
    filterSectionsActives,
    filterSectionsSaves,
    filterSectionsArchived,
  ]);

  return (
    <>
      <CotizacionesTables
        onFiltersClick={openFilterModal}
        filters={filters}
        personFilter={personFilter}
        onPersonFilterChange={onPersonFilterChange}
      />

      <OrFilter
        isOpen={showModalFilter}
        onClose={closeFilterModal}
        filters={currentFilterSections}
        onClear={handleClearFilters}
        title="Filtros "
        columns={2}
        heightClass="min-h-[588px]"
        widthClass="max-w-[848px]"
      />
    </>
  );
};

export default CotizacionesOwner;
