import { Avatar, AvatarGroup } from "@heroui/avatar";
import { Chip } from "@heroui/chip";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
} from "@heroui/dropdown";

import { CalendarDate } from "@internationalized/date";
import { Link } from "@remix-run/react";
import { useMemo, useState } from "react";
import { SortOrder, TransactionStatus } from "~/api/transactions/types";
import {
  AddCollaboratorModal,
  InfoPage,
  ModalCustom,
  OrFilter,
  TabsFilter,
} from "~/components";

import { useOrFilter } from "~/hooks/useOrFilter";
import {
  buildOptions,
  createDateFilter,
  createFilterSection,
  createRadioFilter,
} from "~/utils/filterUtils";

import { Color } from "~/lib/@types";
import {
  AtButton,
  AtChip,
  AtIcon,
  AtPagination,
  AtTypographic,
  MlSearchBar,
  MlTable,
} from "~/lib/atomic";

import { useClientsPage } from "~/pages/clients/useClientsPage";
import { statusConfig } from "~/pages/dashboard/utils";
import { User } from "~/store/loginStore";
import useOperationsPage from "../useOperationsPage";
import {
  getUpdatedTabs,
  operationTabsConfig,
  propertyEnum,
  Step,
  tabOperation,
} from "../utils";
import { OperationsFlow } from "./FlowNew";

import { Card, CardBody } from "@heroui/card";
import { Spinner } from "@heroui/spinner";
import { useTransitionsPage } from "~/pages/singles/useTransitionsPage";

const Operations = () => {
  const {
    collaborators,
    selectedCollaborator,
    selectedCollaboratorOld,
    setSelectedCollaboratorOld,
    setSelectedCollaborator,
    availableCollaboratorsForChange,
    setSelectedCollaboratorsOld,
  } = useClientsPage();
  const {
    data,
    pagination,
    onPageChange,
    loading,
    handleDropdownAction,
    setAddCollaboratorModal,
    setChangeCollaboratorModal,
    setRemoveCollaboratorModal,
    addCollaboratorModal,
    changeCollaboratorModal,
    removeCollaboratorModal,
    handleAddCollaborator,
    handleChangeCollaborator,
    handleRemoveCollaborator,
    refetchTransactions,
    setStatus,
    onOpenChangeStatusTransaction,
    selectedCollaboratorsOld,
    isOpenStatusTransaction,
    onCloseStatusTransaction,
    loadingChangeStatus,
    handleArchiveTransaction,
    idTransaction,
    statusTransaction,
    setShowModal,
    showModal,
    isOpenDeleteTransaction: isOpenDeleteTransaction2,
    onOpenChangeDeleteTransaction: onOpenChangeDeleteTransaction2,
    handleDeleteClick: handleDeleteClick2,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    dateRange,
    setDateRange,
    status,
  } = useOperationsPage();
  const {
    handleDropdownActionEdit,
    showModal: showModalEdit,
    setShowModal: setShowModalEdit,
    isOpenDeleteTransaction,
    onOpenDeleteTransaction,
    onOpenChangeDeleteTransaction,
    onCloseDeleteTransaction,
    handleDeleteClick,
    idTransaction: idTransactionDelete,
    deleteTransactionLoading,
  } = useTransitionsPage();

  const [filterOperation, setFilterOperation] =
    useState<tabOperation>("polizas-juridicas");
  const [modeList, setModeList] = useState<"cards" | "table">("table");

  const initialFilterState = useMemo(
    () => ({
      sortBy: "createdAt",
      sortOrder: SortOrder.DESC,
      status: "all",
      start: null,
      end: null,
    }),
    [],
  );

  const {
    filters,
    isModalOpen: showModalFilter,
    updateFilter,
    clearFilters,
    openModal: openFilterModal,
    closeModal: closeFilterModal,
    getFilterValue,
  } = useOrFilter({
    initialState: initialFilterState,
    onFilterChange: (newFilters) => {
      // Update sortBy
      if (newFilters.sortBy) {
        setSortBy(newFilters.sortBy as string);
      }

      // Update sortOrder
      if (newFilters.sortOrder) {
        setSortOrder(newFilters.sortOrder as SortOrder);
      }

      // Update the status filter
      const statusValue = newFilters.status as string | string[];
      if (Array.isArray(statusValue)) {
        // Si es un array de checkboxes, tomar el primero o "all"
        if (statusValue.length === 0 || statusValue.includes("all")) {
          setStatus("all");
        } else {
          setStatus(statusValue[0] as TransactionStatus);
        }
      } else if (statusValue && statusValue !== "all") {
        setStatus(statusValue as TransactionStatus);
      } else {
        setStatus("all");
      }

      const toIsoStart = (d: CalendarDate) =>
        `${d.toString()}T00:00:00.000Z`;
      const toIsoEnd = (d: CalendarDate) => `${d.toString()}T23:59:59.999Z`;

      setDateRange({
        start: newFilters.start
          ? toIsoStart(newFilters.start as CalendarDate)
          : null,
        end: newFilters.end
          ? toIsoEnd(newFilters.end as CalendarDate)
          : null,
      });
    },
  });

  const OperationTypeContent = ({
    operationType,
    operations,
    modeList,
  }: {
    operationType: tabOperation;
    operations: any[];
    modeList: "cards" | "table";
  }) => {
    const operationConfig = {
      "polizas-juridicas": {
        columns: [
          {
            key: "colaborators",
            label: "Colaboradores",
            render: (item: any) => {
              return (
                <AvatarGroup className="flex flex-row" isBordered max={3}>
                  {item?.collaborators?.map((el: any) => (
                    <Avatar
                      color="default"
                      key={el._id}
                      name={el.name}
                      className={""}
                    />
                  ))}
                </AvatarGroup>
              );
            },
          },
          {
            key: "property",
            label: "Propietario",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <AtTypographic level="span" color="neutral2">
                  {item?.owner?.owner
                    ? `${item?.owner?.owner?.name ?? ""} ${
                        item?.owner?.owner?.surename ?? ""
                      }`.trim() || "--"
                    : "--"}
                </AtTypographic>

                {item.status === TransactionStatus.DRAFT ? (
                  <AtTypographic level="p" color="neutral2" className="italic">
                    {item?.internalId}
                  </AtTypographic>
                ) : (
                  <Link
                    to={`/transactions/${item?.id}`}
                    className="text-light-blue4 text-xs hover:underline italic"
                  >
                    {item?.internalId}
                  </Link>
                )}
              </div>
            ),
          },
          {
            key: "inmueble",
            label: "Inmueble",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <AtTypographic level="span" color="neutral2">
                  {item?.rentalProperty?.type
                    ? propertyEnum[
                        item?.rentalProperty?.type as keyof typeof propertyEnum
                      ]
                    : "--"}
                </AtTypographic>
                <AtTypographic level="span" color="neutral4">
                  {item?.rentalProperty
                    ? `${item?.rentalProperty?.street ?? "--"}, ${
                        item?.rentalProperty?.city ?? "--"
                      } ${item?.rentalProperty?.state ?? "--"} `
                    : "--"}
                </AtTypographic>
              </div>
            ),
          },
          {
            label: "Renta",
            key: "rent",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <span>
                  {item?.leaseDetails?.monthlyRent
                    ? `${item?.leaseDetails?.monthlyRent} $`
                    : "--"}
                </span>
              </div>
            ),
          },
          {
            label: "Creación",
            key: "date",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <AtTypographic level="span" color="neutral2">
                  {item?.leaseDetails?.startDate?.split("T")[0] || "--"}
                </AtTypographic>
              </div>
            ),
          },
          {
            label: "Vencimiento",
            key: "date",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <AtTypographic level="span" color="neutral2">
                  {item?.leaseDetails?.endDate?.split("T")[0] || "--"}
                </AtTypographic>
              </div>
            ),
          },
          {
            label: "Estado",
            key: "status",
            render: (item: { status: TransactionStatus }) => {
              // Mapeo correcto para los estados de transacciones
              const transactionStatusConfig: Record<
                TransactionStatus,
                { label: string; color: string; tailwindClass: string }
              > = {
                [TransactionStatus.DRAFT]: {
                  label: "Borrador",
                  color: "sova",
                  tailwindClass: "bg-light-blue4",
                },
                [TransactionStatus.CONTRACT_REVIEW]: {
                  label: "Revisión de contrato",
                  color: "sova",
                  tailwindClass: "bg-light-blue1",
                },
                [TransactionStatus.NEW]: {
                  label: "Nuevo",
                  color: "green1",
                  tailwindClass: "bg-light-green1",
                },
                [TransactionStatus.ASERTA_PENDING]: {
                  label: "Faltan datos",
                  color: "purple",
                  tailwindClass: "bg-light-purple2",
                },
                [TransactionStatus.DATA]: {
                  label: "Faltan datos",
                  color: "purple",
                  tailwindClass: "bg-light-purple2",
                },
                [TransactionStatus.RESEARCH]: {
                  label: "Investigación",
                  color: "blue",
                  tailwindClass: "bg-light-blue3",
                },
                [TransactionStatus.UNSIGNED]: {
                  label: "Por firmar",
                  color: "blue",
                  tailwindClass: "bg-light-blue3",
                },
                [TransactionStatus.SIGNED]: {
                  label: "Firmado",
                  color: "aqua",
                  tailwindClass: "bg-light-aqua1",
                },
                [TransactionStatus.ACTIVE]: {
                  label: "Activa",
                  color: "green1",
                  tailwindClass: "bg-light-green1",
                },
                [TransactionStatus.RENEWAL_PENDING]: {
                  label: "Por renovar",
                  color: "orange",
                  tailwindClass: "bg-light-fbRed3",
                },
                [TransactionStatus.EXPIRED]: {
                  label: "Vencida",
                  color: "red",
                  tailwindClass: "bg-light-fbRed1",
                },
                [TransactionStatus.LAWSUIT]: {
                  label: "Demanda",
                  color: "red",
                  tailwindClass: "bg-light-fbRed1",
                },
                [TransactionStatus.ARCHIVED]: {
                  label: "Archivada",
                  color: "black",
                  tailwindClass: "bg-light-neutral4",
                },
                [TransactionStatus.CLAIM]: {
                  label: "Reclamación",
                  color: "black",
                  tailwindClass: "bg-light-neutral1",
                },
                [TransactionStatus.PENDING_PAYMENT]: {
                  label: "Pago pendiente",
                  color: "orange1",
                  tailwindClass: "bg-light-fbOrage1",
                },
                [TransactionStatus.DELETED]: {
                  label: "Eliminada",
                  color: "red",
                  tailwindClass: "bg-light-fbRed1",
                },
              };

              const config = transactionStatusConfig[item?.status];

              // Validar que config existe antes de usarlo
              if (!config) {
                return (
                  <Chip
                    variant="solid"
                    className="bg-light-neutral4 shadow-none px-1 py-1 border-none rounded-[4px] font-semibold text-light-neutral9 text-xs"
                  >
                    Sin estado
                  </Chip>
                );
              }

              return (
                <Chip
                  variant="solid"
                  className={`${config.tailwindClass} text-light-neutral9 shadow-none border-none rounded-[4px] px-1 py-1 text-xs font-semibold`}
                >
                  {config.label}
                </Chip>
              );
            },
          },
          {
            key: "edit",
            label: "Editar",
            render: (item: any) => {
              return item.status === TransactionStatus.DRAFT ? (
                <Dropdown>
                  <DropdownTrigger className="cursor-pointer">
                    <div>
                      <AtIcon
                        name="material-symbols:more-vert"
                        size={28}
                        color="neutral1"
                      />
                    </div>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Profile Actions"
                    variant="flat"
                    onAction={(key) => {
                      return handleDropdownActionEdit(key as string, item?.id);
                    }}
                  >
                    <DropdownSection>
                      <DropdownItem key="edit-operation">
                        Editar operación
                      </DropdownItem>
                      <DropdownItem key="delete-operation">
                        Eliminar operación
                      </DropdownItem>
                    </DropdownSection>
                  </DropdownMenu>
                </Dropdown>
              ) : (
                <Dropdown>
                  <DropdownTrigger className="cursor-pointer">
                    <div>
                      <AtIcon
                        name="material-symbols:more-vert"
                        size={28}
                        color="neutral1"
                      />
                    </div>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Profile Actions"
                    variant="flat"
                    onAction={(key) => {
                      setSelectedCollaboratorsOld(item?.collaborators);
                      return handleDropdownAction(
                        key as string,
                        item?.id,
                        item?.collaborators,
                        item.status,
                      );
                    }}
                  >
                    <DropdownSection showDivider>
                      <DropdownItem key="open-operation">
                        Abrir operación
                      </DropdownItem>
                    </DropdownSection>
                    <DropdownSection showDivider>
                      <DropdownItem
                        key={
                          item.status === TransactionStatus.ARCHIVED
                            ? "unarchive-operation"
                            : "archive-operation"
                        }
                      >
                        {item.status === TransactionStatus.ARCHIVED
                          ? "Desarchivar operación"
                          : "Archivar operación"}
                      </DropdownItem>
                      <DropdownItem key="delete-operation">
                        Eliminar operación
                      </DropdownItem>
                    </DropdownSection>
                    <DropdownSection>
                      <DropdownItem key="add-colaborators">
                        Asignar colaborador
                      </DropdownItem>
                      <DropdownItem key="change-colaborators">
                        Cambiar colaborador
                      </DropdownItem>
                      <DropdownItem key="delete-colaborators">
                        Eliminar colaborador
                      </DropdownItem>
                    </DropdownSection>
                  </DropdownMenu>
                </Dropdown>
              );
            },
          },
        ],
        emptyMessage: "No hay pólizas jurídicas registradas",
      },
      "contratos-inteligentes": {
        columns: [
          {
            key: "colaborators",
            label: "Colaboradores",
            render: (item: any) => (
              <div className="flex">
                {item.colaborators.map((colaborator: User, index: number) => (
                  <div
                    key={colaborator.id}
                    className={`w-10 h-10 rounded-full border-2 border-white overflow-hidden ${
                      index !== 0 ? "-ml-3" : ""
                    }`}
                    style={{ zIndex: item.colaborators.length - index }}
                  >
                    <img
                      src={colaborator.avatar}
                      alt={colaborator.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ),
          },
          {
            key: "property",
            label: "Propietario",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <span>{item.property.name}</span>
                <Link
                  to={`/dashboard/properties/${item.property.id}`}
                  className="text-light-blue4 hover:text-Sova text-sm hover:underline"
                >
                  {item.property.address}
                </Link>
              </div>
            ),
          },
          { key: "contrato", label: "Contrato" },
          { key: "renta", label: "Renta" },
          {
            key: "status",
            label: "Estado",
            render: (item: { status: any }) => {
              const config = statusConfig[item.status as TransactionStatus] || {
                label: item.status || "Unknown",
                color: "default",
                tailwindClass: "bg-gray-500",
              };
              return (
                <AtChip
                  color={config.color as Color}
                  variant="solid"
                  radius="sm"
                  className={`${config.tailwindClass} shadow-none border-none rounded-lg px-1 py-1 text-xs font-medium text-white`}
                >
                  {config.label}
                </AtChip>
              );
            },
          },
          {
            key: "edit",
            label: "Editar",
            render: () => (
              <Dropdown>
                <DropdownTrigger className="cursor-pointer">
                  <div>
                    <AtIcon
                      name="material-symbols:more-vert"
                      size={28}
                      color="neutral1"
                    />
                  </div>
                </DropdownTrigger>
                <DropdownMenu aria-label="Profile Actions" variant="flat">
                  <DropdownItem key="new-operation">
                    Abrir operación
                  </DropdownItem>
                  <DropdownItem key="change-colaborators">
                    Cambiar colaborador
                  </DropdownItem>
                  <DropdownItem key="add-colaborators">
                    Asignar colaborador
                  </DropdownItem>
                  <DropdownItem key="archivar-operation">
                    Archivar operación
                  </DropdownItem>
                  <DropdownItem key="delete-operation">
                    Eliminar operación
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            ),
          },
        ],
        emptyMessage: "No hay contratos inteligentes registrados",
      },
      "tramites-rpp": {
        columns: [
          {
            key: "colaborators",
            label: "Colaboradores",
            render: (item: { colaborators: User[] }) => (
              <div className="flex">
                {item.colaborators.map((colaborator: User, index: number) => (
                  <div
                    key={colaborator.id}
                    className={`w-10 h-10 rounded-full border-2 border-white overflow-hidden ${
                      index !== 0 ? "-ml-3" : ""
                    }`}
                    style={{ zIndex: item.colaborators.length - index }}
                  >
                    <img
                      src={colaborator.avatar}
                      alt={colaborator.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            ),
          },
          {
            key: "property",
            label: "Propietario",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <span>{item.property.name}</span>
                <Link
                  to={`/dashboard/properties/${item.property.id}`}
                  className="text-light-blue4 hover:text-Sova text-sm hover:underline"
                >
                  {item.property.address}
                </Link>
              </div>
            ),
          },
          {
            key: "inmueble",
            label: "Inmueble",
            render: (item: any) => (
              <div className="flex flex-col gap-2">
                <span>{item.inmueble.title}</span>
                <span>{item.inmueble.direction}</span>
              </div>
            ),
          },
          { key: "typeTramite", label: "Tipo de trámite" },
          {
            key: "creation",
            label: "Creación",
          },
          {
            key: "status",
            label: "Estado",
            render: (item: { status: any }) => {
              const config = statusConfig[item.status as TransactionStatus] || {
                label: item.status || "Unknown",
                color: "default",
                tailwindClass: "bg-gray-500",
              };
              return (
                <AtChip
                  color={config.color as Color}
                  variant="solid"
                  radius="sm"
                  className={`${config.tailwindClass} shadow-none border-none rounded-lg px-1 py-1 text-xs font-medium text-white`}
                >
                  {config.label}
                </AtChip>
              );
            },
          },
          {
            key: "edit",
            label: "Editar",
            render: () => (
              <Dropdown>
                <DropdownTrigger className="cursor-pointer">
                  <div>
                    <AtIcon
                      name="material-symbols:more-vert"
                      size={28}
                      color="neutral1"
                    />
                  </div>
                </DropdownTrigger>
                <DropdownMenu aria-label="Profile Actions" variant="flat">
                  <DropdownItem key="new-operation">
                    Abrir operación
                  </DropdownItem>

                  <DropdownItem key="change-colaborators">
                    Cambiar colaborador
                  </DropdownItem>
                  <DropdownItem key="add-colaborators">
                    Asignar colaborador
                  </DropdownItem>
                  <DropdownItem key="archivar-operation">
                    Archivar operación
                  </DropdownItem>
                  <DropdownItem key="delete-operation">
                    Eliminar operación
                  </DropdownItem>
                </DropdownMenu>
              </Dropdown>
            ),
          },
        ],
        emptyMessage: "No hay trámites RPP registrados",
      },
    };

    const config = operationConfig[operationType];

    if (modeList === "table") {
      return (
        <MlTable
          columns={config?.columns as any}
          isLoading={loading}
          data={operations}
          pageSize={operations?.length || 0}
          totalItems={operations?.length || 0}
          emptyContent={
            <div className="flex flex-col justify-center items-center gap-4 h-80">
              <AtTypographic level="p" color="neutral4">
                {config.emptyMessage}
              </AtTypographic>
              <button
                type="button"
                onClick={handleViewClick}
                className="font-semibold text-light-blue4 hover:text-Sova text-xs hover:underline"
              >
                ¿Quieres crear el primero?
              </button>
            </div>
          }
          className="min-h-80"
        />
      );
    }

    return (
      <div className="flex flex-wrap gap-4">
        {operations?.map((item, index) => {
          const config = statusConfig[item?.status as TransactionStatus] || {
            label: item?.status || "Unknown",
            color: "default",
            tailwindClass: "bg-gray-500",
          };

          const maxAvatars = 3;
          const collaborators = item?.collaborators ?? [];
          const visible = collaborators.slice(0, maxAvatars);
          const rest = collaborators.length - maxAvatars;
          return (
            <Card className="shadow-none border border-light-blue7 w-full max-w-[400px]">
              <CardBody className="p-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-2">
                    <div className="flex flex-col mt-2 w-11">
                      <div className="flex flex-col items-center -space-y-2">
                        {visible.map((el: any) => (
                          <Avatar
                            key={el._id}
                            name={el.name}
                            size="sm"
                            isBordered
                          />
                        ))}

                        {rest > 0 && (
                          <Avatar name={`+${rest}`} size="sm" isBordered />
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1">
                      <AtTypographic level="text-1-semibold" color="neutral2">
                        Propietario
                      </AtTypographic>
                      <AtTypographic level="text-1" color="neutral4">
                        {item?.owner?.owner
                          ? `${item?.owner?.owner?.name ?? ""} ${
                              item?.owner?.owner?.surename ?? ""
                            }`.trim() || "--"
                          : "--"}
                      </AtTypographic>
                      {item.status === TransactionStatus.DRAFT ? (
                        <AtTypographic level="p" color="neutral2" className="italic">
                          {item?.internalId}
                        </AtTypographic>
                      ) : (
                        <Link
                          to={`/transactions/${item?.id}`}
                          className="text-light-blue4 text-xs hover:underline italic"
                        >
                          {item?.internalId}
                        </Link>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Chip
                      variant="solid"
                      className={`${config.tailwindClass} text-light-neutral9 shadow-none border-none rounded-[4px] px-1 py-1 text-xs font-semibold`}
                    >
                      {config.label}
                    </Chip>
                    {item.status === TransactionStatus.DRAFT ? (
                      <Dropdown>
                        <DropdownTrigger className="cursor-pointer">
                          <AtIcon
                            name="material-symbols:more-vert"
                            size={28}
                            color="neutral1"
                          />
                        </DropdownTrigger>
                        <DropdownMenu
                          aria-label="Profile Actions"
                          variant="flat"
                          onAction={(key) => {
                            return handleDropdownActionEdit(
                              key as string,
                              item?.id,
                            );
                          }}
                        >
                          <DropdownSection>
                            <DropdownItem key="edit-operation">
                              Editar operación
                            </DropdownItem>
                            <DropdownItem key="delete-operation">
                              Eliminar operación
                            </DropdownItem>
                          </DropdownSection>
                        </DropdownMenu>
                      </Dropdown>
                    ) : (
                      <Dropdown>
                        <DropdownTrigger className="cursor-pointer">
                          <div>
                            <AtIcon
                              name="material-symbols:more-vert"
                              size={28}
                              color="neutral1"
                            />
                          </div>
                        </DropdownTrigger>
                        <DropdownMenu
                          aria-label="Profile Actions"
                          variant="flat"
                          onAction={(key) => {
                            setSelectedCollaboratorsOld(item?.collaborators);
                            return handleDropdownAction(
                              key as string,
                              item?.id,
                              item?.collaborators,
                              item.status,
                            );
                          }}
                        >
                          <DropdownSection showDivider>
                            <DropdownItem key="open-operation">
                              Abrir operación
                            </DropdownItem>
                          </DropdownSection>
                          <DropdownSection showDivider>
                            <DropdownItem
                              key={
                                item.status === TransactionStatus.ARCHIVED
                                  ? "unarchive-operation"
                                  : "archive-operation"
                              }
                            >
                              {item.status === TransactionStatus.ARCHIVED
                                ? "Desarchivar operación"
                                : "Archivar operación"}
                            </DropdownItem>
                            <DropdownItem key="delete-operation">
                              Eliminar operación
                            </DropdownItem>
                          </DropdownSection>
                          <DropdownSection>
                            <DropdownItem key="add-colaborators">
                              Asignar colaborador
                            </DropdownItem>
                            <DropdownItem key="change-colaborators">
                              Cambiar colaborador
                            </DropdownItem>
                            <DropdownItem key="delete-colaborators">
                              Eliminar colaborador
                            </DropdownItem>
                          </DropdownSection>
                        </DropdownMenu>
                      </Dropdown>
                    )}
                  </div>
                </div>

                <div className="gap-6 grid grid-cols-2 mt-6 ml-12">
                  <div className="flex flex-col gap-2">
                    <AtTypographic level="text-1-semibold" color="neutral2">
                      Propiedad
                    </AtTypographic>
                    <AtTypographic level="text-1" color="neutral4">
                      {item?.rentalProperty
                        ? `${
                            propertyEnum[
                              item?.rentalProperty
                                ?.type as keyof typeof propertyEnum
                            ]
                          } - ${item?.rentalProperty?.street ?? "--"}, ${
                            item?.rentalProperty?.city ?? "--"
                          } ${item?.rentalProperty?.state ?? "--"} `
                        : "--"}
                    </AtTypographic>
                  </div>
                  <div className="flex flex-col gap-2">
                    <AtTypographic level="text-1-semibold" color="neutral2">
                      Renta
                    </AtTypographic>
                    <AtTypographic level="text-1" color="neutral4">
                      <span>
                        {item?.leaseDetails?.amount
                          ? `${item?.leaseDetails?.amount} $`
                          : "--"}
                      </span>
                    </AtTypographic>
                  </div>
                </div>

                <div className="gap-6 grid grid-cols-2 mt-6 ml-12">
                  <div className="flex flex-col gap-1">
                    <AtTypographic level="text-1-semibold" className="text-gray-700">
                      Creación
                    </AtTypographic>
                    <AtTypographic level="text-1" color="neutral2">
                      {item?.leaseDetails?.startDate?.split("T")[0] || "--"}
                    </AtTypographic>
                  </div>
                  <div className="flex flex-col gap-1">
                    <AtTypographic level="text-1-semibold" className="text-gray-700">
                      Finalización
                    </AtTypographic>
                    <AtTypographic level="text-1" color="neutral2">
                      {item?.leaseDetails?.endDate?.split("T")[0] || "--"}
                    </AtTypographic>
                  </div>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>
    );
  };

  const filterSections = useMemo(
    () => [
      createFilterSection("", [
        createRadioFilter(
          "Ordenar por",
          getFilterValue("sortOrder") as string,
          (value) => updateFilter("sortOrder", value),
          buildOptions([
            {
              label: "Más recientes",
              value: SortOrder.DESC,
              icon: "mdi:arrow-down",
            },
            {
              label: "Más antiguos",
              value: SortOrder.ASC,
              icon: "mdi:arrow-up",
            },
          ]),
        ),
        createDateFilter(
          "Fecha de creación",
          getFilterValue("start") as CalendarDate | null,
          getFilterValue("end") as CalendarDate | null,
          (date) => updateFilter("start", date),
          (date) => updateFilter("end", date),
          "Desde",
          "Hasta",
        ),
      ]),
      createFilterSection("", [
        createRadioFilter(
          "Estado",
          getFilterValue("status") as string,
          (value) => updateFilter("status", value),
          buildOptions([
            { label: "Todos", value: "all" },
            { label: "Borrador", value: TransactionStatus.DRAFT },
            { label: "Nuevo", value: TransactionStatus.NEW },
            {
              label: "Fidenza pendiente",
              value: TransactionStatus.ASERTA_PENDING,
            },
            { label: "Faltan datos", value: TransactionStatus.DATA },
            { label: "Investigación", value: TransactionStatus.RESEARCH },
            { label: "Sin firmar", value: TransactionStatus.UNSIGNED },
            { label: "Firmado", value: TransactionStatus.SIGNED },
            { label: "Activo", value: TransactionStatus.ACTIVE },
            { label: "Expirado", value: TransactionStatus.EXPIRED },
            { label: "Demanda", value: TransactionStatus.LAWSUIT },
            { label: "Archivado", value: TransactionStatus.ARCHIVED },
            { label: "Reclamación", value: TransactionStatus.CLAIM },
            {
              label: "Renovación pendiente",
              value: TransactionStatus.RENEWAL_PENDING,
            },
          ]),
          3,
          5,
        ),
      ]),
    ],
    [getFilterValue, updateFilter],
  );

  const handleClearFilters = () => {
    clearFilters();
    setStatus("all");
    setSortBy("createdAt");
    setSortOrder(SortOrder.DESC);
    setDateRange({ start: null, end: null });
  };

  const simpleTabs1 = useMemo(
    () => getUpdatedTabs((data as any) || []),
    [data],
  );

  const dynamicTabs2 = useMemo(() => {
    return operationTabsConfig[filterOperation];
  }, [filterOperation]);

  const handleSecondaryFilterChange = (filter: TransactionStatus) => {
    setStatus(filter);
  };

  const handleOperationChange = (operation: tabOperation) => {
    setFilterOperation(operation);
  };

  const handleViewClick = () => {
    setShowModal((prev) => !prev);
  };

  const addCollaborator = async () => {
    if (!selectedCollaborator) return;
    try {
      await handleAddCollaborator(selectedCollaborator?.id, idTransaction);
    } catch (error) {
    } finally {
      setAddCollaboratorModal(false);
      refetchTransactions();
      setSelectedCollaborator(null);
    }
  };

  const changeCollaborator = async () => {
    if (!selectedCollaborator) return;
    if (!selectedCollaboratorOld) return;
    try {
      await handleChangeCollaborator(
        selectedCollaboratorOld?.id,
        selectedCollaborator?.id,
        idTransaction,
      );
    } catch (error) {
    } finally {
      setChangeCollaboratorModal(false);
      refetchTransactions();
      setSelectedCollaboratorOld(null);
      setSelectedCollaborator(null);
    }
  };

  const removeCollaborator = async () => {
    if (!selectedCollaborator) return;
    try {
      await handleRemoveCollaborator(selectedCollaborator?.id, idTransaction);
    } catch (error) {
    } finally {
      setRemoveCollaboratorModal(false);
      refetchTransactions();
      setSelectedCollaboratorOld(null);
      setSelectedCollaborator(null);
    }
  };

  const modalArchivedTransaction: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <>
            <AtTypographic level="p" color="neutral1">
              {statusTransaction === TransactionStatus.ARCHIVED
                ? "Desarchivar"
                : "Archivar"}{" "}
              operación
            </AtTypographic>
          </>
        ),
        body: (
          <>
            <AtTypographic level="span" color="neutral4">
              Está a punto de{" "}
              {statusTransaction === TransactionStatus.ARCHIVED
                ? "Desarchivar"
                : "Archivar"}{" "}
              esta operación
            </AtTypographic>
          </>
        ),
        footer: (
          <>
            <AtButton
              variant="faded"
              onPress={onCloseStatusTransaction}
              className="bg-transparent border-none text-light-blue1"
            >
              Cancelar
            </AtButton>
            <AtButton
              onPress={() => {
                if (statusTransaction === TransactionStatus.ARCHIVED) {
                  handleArchiveTransaction(TransactionStatus.ACTIVE);
                } else {
                  handleArchiveTransaction(TransactionStatus.ARCHIVED);
                }
              }}
              className="bg-light-blue4 text-light-neutral9"
            >
              {loadingChangeStatus && <Spinner color="current" size="sm" />}{" "}
              {statusTransaction === TransactionStatus.ARCHIVED
                ? "Desarchivar"
                : "Archivar"}
            </AtButton>
          </>
        ),
      },
    ],
    [idTransaction, loadingChangeStatus, selectedCollaborator],
  );

  const modalDeleteTransaction: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <>
            <AtTypographic level="p" color="neutral1">
              Eliminar operación
            </AtTypographic>
          </>
        ),
        body: (
          <>
            <AtTypographic level="span" color="neutral4">
              ¿Está seguro que desea eliminar esta operación? No se podrán
              recuperar los datos
            </AtTypographic>
          </>
        ),
        footer: (
          <>
            <AtButton
              variant="faded"
              onPress={onCloseDeleteTransaction}
              className="bg-transparent border-none text-light-blue1"
            >
              Cancelar
            </AtButton>
            <AtButton
              onPress={() => {
                handleDeleteClick();
                handleDeleteClick2();
              }}
              className="bg-light-blue4 text-light-neutral9"
            >
              {(deleteTransactionLoading || deleteTransactionLoading) && (
                <Spinner color="current" size="sm" />
              )}{" "}
              Eliminar
            </AtButton>
          </>
        ),
      },
    ],
    [idTransaction, deleteTransactionLoading, deleteTransactionLoading],
  );

  return (
    <>
      <MlSearchBar
        buttons={[
          {
            children: "Filtros",
            color: "blue6",
            variant: "ghost",
            className: "bg-light-neutral9",
            onClick: () => openFilterModal(),
            icon: {
              name: "material-symbols:page-info-outline-rounded",
              library: "iconify",
              color: "neutral1",
              colorSource: "text-color",
            },
          },
          {
            children: "Nueva operación",
            color: "aqua4",
            variant: "solid",
            onClick: handleViewClick,
            icon: {
              name: "material-symbols:add-circle-outline-rounded",

              library: "iconify",
              color: "neutral9",
              colorSource: "text-color",
            },
          },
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
            onClick: () => setModeList("table"),
            key: "table",
            variant: modeList === "table" ? "bordered" : "faded",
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
            onClick: () => setModeList("cards"),
            key: "cards",
            variant: modeList === "cards" ? "bordered" : "faded",
            isIconOnly: true,
          },
        ]}
      />
      <div className="justify-start w-full">
        <TabsFilter
          elements={simpleTabs1}
          variant="bordered"
          onChangeTabs={(selectedKey) =>
            handleOperationChange(selectedKey as tabOperation)
          }
          radius="md"
          className="bg-Black"
        />
      </div>
      <div className="flex flex-col justify-start gap-4 bg-light-neutral9 mt-4 p-4 rounded-lg w-full">
        <div className="flex justify-between gap-4 bg-light-neutral9 rounded-lg w-full">
          <TabsFilter
            elements={dynamicTabs2}
            variant="underlined"
            onChangeTabs={(selectedKey) =>
              handleSecondaryFilterChange(selectedKey as TransactionStatus)
            }
          />
          <InfoPage
            currentPage={pagination?.currentPage || 1}
            totalItems={pagination?.totalItems || 0}
            totalPages={pagination?.totalPages || 1}
          />
        </div>

        <OperationTypeContent
          operationType={filterOperation}
          operations={data || []}
          modeList={modeList}
        />

        {(pagination?.totalPages || 0) > 1 && (
          <AtPagination
            pageSize={pagination?.totalItems || 0}
            totalItems={pagination?.totalItems || 0}
            currentPage={pagination?.currentPage || 1}
            onPageChange={onPageChange}
            totalPages={pagination?.totalPages || 1}
          />
        )}

        <OperationsFlow
          open={showModal || showModalEdit}
          onClose={() => {
            setShowModal(false);
            setShowModalEdit(false);
          }}
        />
      </div>
      {/* Modal de filtros usando OrFilter */}
      <OrFilter
        isOpen={showModalFilter}
        onClose={closeFilterModal}
        filters={filterSections}
        onClear={handleClearFilters}
        title="Filtro"
        columns={3}
        heightClass="min-h-[588px]"
        widthClass="max-w-[848px]"
      />
      <AddCollaboratorModal
        title="Remover colaborador"
        isOpen={removeCollaboratorModal}
        onClose={() => setRemoveCollaboratorModal(false)}
        handleAddCollaborator={removeCollaborator}
        collaborators={availableCollaboratorsForChange}
        setSelectedCollaborator={setSelectedCollaborator}
        setSearchQuery={setSearchQuery}
        selectedCollaborator={selectedCollaborator}
        type="remove"
      />
      <AddCollaboratorModal
        title="Asignar nuevo colaborador"
        isOpen={addCollaboratorModal}
        onClose={() => setAddCollaboratorModal(false)}
        handleAddCollaborator={addCollaborator}
        collaborators={collaborators}
        setSelectedCollaborator={setSelectedCollaborator}
        setSearchQuery={setSearchQuery}
        selectedCollaborator={selectedCollaborator}
        type="add"
      />
      <AddCollaboratorModal
        title="Cambiar colaborador"
        isOpen={changeCollaboratorModal}
        onClose={() => setChangeCollaboratorModal(false)}
        handleAddCollaborator={changeCollaborator}
        collaborators={collaborators}
        collaboratorsOlds={availableCollaboratorsForChange}
        setSearchQuery={setSearchQuery}
        setSelectedCollaborator={setSelectedCollaborator}
        selectedCollaborator={selectedCollaborator}
        selectedCollaboratorOld={selectedCollaboratorOld}
        setSelectedCollaboratorOld={setSelectedCollaboratorOld}
        type="change"
      />
      <ModalCustom
        isOpen={isOpenStatusTransaction}
        onClose={onOpenChangeStatusTransaction}
        fullSteps={modalArchivedTransaction}
        heightClass="max-h-[278px]"
        widthClass="max-w-[357px]"
      />

      <ModalCustom
        isOpen={isOpenDeleteTransaction}
        onClose={onOpenDeleteTransaction}
        fullSteps={modalDeleteTransaction}
        heightClass="max-h-[278px]"
        widthClass="max-w-[357px]"
      />
      <ModalCustom
        isOpen={isOpenDeleteTransaction2}
        onClose={onOpenChangeDeleteTransaction2}
        fullSteps={modalDeleteTransaction}
        heightClass="max-h-[278px]"
        widthClass="max-w-[357px]"
      />
    </>
  );
};

export default Operations;
