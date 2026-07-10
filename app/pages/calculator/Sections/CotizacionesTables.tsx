import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { Link } from "@remix-run/react";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import {
  ArchiveReasonFilter,
  ReasonEnumLabel,
  Status,
} from "~/api/cotizacion/types";
import { TabsFilter } from "~/components";
import {
  AtButton,
  AtChip,
  AtIcon,
  AtModal,
  AtPagination,
  AtTypographic,
  MlRadioGroup,
  MlSearchBar,
  MlTable,
  OrForm,
} from "~/lib/atomic";
import { useCalculatorPage } from "~/pages/calculator/useCalculatorPage";
import { inputsCreateLegal3 } from "~/utils/forms/formsCreateLegal";
import { Plans } from "../@types";
import { simpleTabs2, statusConfig } from "../utils";

interface CotizacionesTablesProps {
  onFiltersClick?: () => void;
  filters?: any;
  personFilter: Status;
  onPersonFilterChange: (status: Status) => void;
}

const CotizacionesTables = ({
  onFiltersClick,
  filters,
  personFilter,
  onPersonFilterChange,
}: CotizacionesTablesProps) => {
  const {
    modalArchived,
    simpleTabs1,
    handleDropdownAction,
    handleArchive,
    loadingDeleteCotization,
    loadingArchivedCotization,
    handleDelete,
    modalDeleted,
    handleTogleModalDeleted,
    selectedReason,
    setSelectedReason,
    handleTogleModalRemember,
    handleTogleModalSend,
    handleConfirm,
    modalRemember,
    modalSend,
    setModalSend,
    modeList,
    setModeList,
    handleClickNewCotizacion,
    filteredCotizations,
    loadingCotizations,
    handleTogleModalConfirm,
    modalRememberConfirm,
    cotizationDataModal,
    handleTogleModalConfirmSend,
    modalSendConfirm,
    handleSendCotization,
    totalItems,
    totalPages,
    currentPage,
    onPageChange,
    handleTogleModalArchived,
    setModalRemember,
    handleTogleModalDesarchived,
    modalDesarchived,
    handleDesarchive,
    searchQuery,
    setSearchQuery,
  } = useCalculatorPage(filters, personFilter);

  const form = useForm<any>({
    mode: "onTouched",
    defaultValues: {
      email: "",
    },
  });

  useEffect(() => {
    if (cotizationDataModal?.ownerEmail) {
      form.reset({
        email: cotizationDataModal.ownerEmail,
      });
    }
  }, [cotizationDataModal]);

  const tableDataCotizations = useMemo(() => {
    return [
      {
        key: "name" as const,
        label: "Nombre",
        render: (item: any) => {
          return <AtTypographic level="p">{item?.name || "--"}</AtTypographic>;
        },
      },
      {
        key: "email" as const,
        label: "Correo",
        render: (item: any) => {
          return <AtTypographic level="p">{item?.ownerEmail || "--"}</AtTypographic>;
        },
      },
      {
        label: "Póliza",
        key: "typePlan" as const,
        render: (item: any) => {
          const cotizador = item?.coverage?.cotizador as Plans;
          const config = statusConfig[cotizador];

          if (!config) {
            return <AtTypographic level="p">--</AtTypographic>;
          }

          return (
            <div>
              <AtChip
                variant="solid"
                color={config.color}
                size="sm"
                radius="sm"
              >
                {config?.label}
              </AtChip>
            </div>
          );
        },
      },
      {
        key: "rentalAmount" as const,
        label: "Renta",
        render: (item: any) => {
          const formatoMXN = item.rentalAmount.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN",
          });
          return <AtTypographic level="p">{formatoMXN}</AtTypographic>;
        },
      },
      {
        key: "amount" as const,
        label: "Monto total",
        render: (item: any) => {
          const formatoMXN = item.amount.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN",
          });
          return <AtTypographic level="p">{formatoMXN}</AtTypographic>;
        },
      },
      {
        key: "detaild" as const,
        label: "Detalle",
        render: (item: any) => (
          <div
            className="text-light-blue4 hover:text-Sova text-sm hover:underline cursor-pointer"
            onClick={() => {
              personFilter === Status.IN_TRANSACTION
                ? handleTogleModalSend(item)
                : handleTogleModalRemember(item);
            }}
          >
            {personFilter === Status.ACTIVE
              ? "Enviar recordatorio"
              : "Enviar cotización"}
          </div>
        ),
      },
      {
        key: "edit" as const,
        label: "Editar",
        render: (item: any) => {
          return (
            <Dropdown
              placement="bottom-end"
              shouldBlockScroll={false}
              classNames={{
                content: "min-w-[200px]",
              }}
            >
              <DropdownTrigger className="cursor-pointer">
                <div>
                  <AtIcon
                    name="material-symbols:more-vert"
                    size={26}
                    color="neutral1"
                  />
                </div>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Cotizaciones Actions"
                variant="flat"
                onAction={(key) =>
                  handleDropdownAction(key as string, item._id)
                }
              >
                <DropdownItem key="edit-cotizaciones" showDivider>
                  Editar cotización
                </DropdownItem>
                <DropdownItem key="archivar-cotizaciones" showDivider>
                  Archivar cotización
                </DropdownItem>
                <DropdownItem key="delete-cotizaciones">
                  Eliminar cotización
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          );
        },
      },
    ];
  }, [filteredCotizations, personFilter]);

  const tableDataCotizationsArchived = useMemo(() => {
    return [
      {
        key: "name" as const,
        label: "Nombre",
        render: (item: { name: string }) => {
          return <AtTypographic level="p">{item?.name || "--"}</AtTypographic>;
        },
      },
      {
        key: "email" as const,
        label: "Correo",
        render: (item: any) => {
          return <AtTypographic level="p">{item?.ownerEmail ?? "--"}</AtTypographic>;
        },
      },
      {
        label: "Póliza",
        key: "typePlan" as const,
        render: (item: any) => {
          const cotizador = item?.coverage?.cotizador as Plans;
          const config = statusConfig[cotizador];

          if (!config) {
            return <AtTypographic level="p">--</AtTypographic>;
          }

          return (
            <div>
              <AtChip
                variant="solid"
                color={config.color}
                size="sm"
                radius="sm"
              >
                {config?.label}
              </AtChip>
            </div>
          );
        },
      },
      {
        key: "rentalAmount" as const,
        label: "Renta",
        render: (item: any) => {
          const formatoMXN = item.rentalAmount.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN",
          });
          return <AtTypographic level="p">{formatoMXN}</AtTypographic>;
        },
      },
      {
        key: "amount" as const,
        label: "Monto total",
        render: (item: any) => {
          const formatoMXN = item.amount.toLocaleString("es-MX", {
            style: "currency",
            currency: "MXN",
          });
          return <AtTypographic level="p">{formatoMXN}</AtTypographic>;
        },
      },
      {
        key: "reason" as const,
        label: "Motivo",
        render: (item: any) => {
          const reason = item.reason.reason as ArchiveReasonFilter;
          return (
            <p
              className={
                reason === ArchiveReasonFilter.CONVERTED
                  ? "text-light-green2"
                  : reason === ArchiveReasonFilter.REJECTED
                    ? "text-light-fbRed1"
                    : "text-light-neutral1"
              }
            >
              {ReasonEnumLabel[reason]}
            </p>
          );
        },
      },

      {
        key: "edit" as const,
        label: "Editar",
        render: (item: any) => {
          return (
            <Dropdown
              placement="bottom-end"
              shouldBlockScroll={false}
              classNames={{
                content: "min-w-[200px]",
              }}
            >
              <DropdownTrigger className="cursor-pointer">
                <div>
                  <AtIcon
                    name="material-symbols:more-vert"
                    size={26}
                    color="neutral1"
                  />
                </div>
              </DropdownTrigger>
              <DropdownMenu
                aria-label="Cotizaciones Actions"
                variant="flat"
                onAction={(key) =>
                  handleDropdownAction(key as string, item._id)
                }
              >
                <DropdownItem key="desarchivar-cotizaciones" showDivider>
                  Desarchivar cotización
                </DropdownItem>
                <DropdownItem key="delete-cotizaciones">
                  Eliminar cotización
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          );
        },
      },
    ];
  }, [personFilter]);

  return (
    <>
      <MlSearchBar
        value={searchQuery}
        onValueChange={setSearchQuery}
        placeholder="Buscar por nombre o correo"
        buttons={[
          {
            children: "Filtros",
            className: "bg-light-neutral9",
            onClick: onFiltersClick || (() => {}),
            icon: {
              name: "material-symbols:page-info-outline-rounded",
              library: "iconify" as const,
              color: "neutral1" as const,
              colorSource: "text-color" as const,
            },
          },
          {
            children: "Nueva cotización",
            color: "aqua4",
            variant: "solid",
            onClick: handleClickNewCotizacion,
            icon: {
              name: "material-symbols:calculate-outline-rounded",
              library: "iconify" as const,
              color: "neutral9" as const,
              colorSource: "text-color" as const,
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
          onChangeTabs={() => {}}
          radius="md"
          className="bg-Black"
        />
      </div>
      <div className="flex flex-col justify-start gap-4 bg-light-neutral9 mt-4 p-4 rounded-lg w-full overflow-visible">
        <TabsFilter
          elements={simpleTabs2}
          variant="underlined"
          onChangeTabs={(selectedKey: string) =>
            onPersonFilterChange(selectedKey as Status)
          }
        />

        {modeList === "table" && (
          <MlTable<any>
            isLoading={loadingCotizations}
            columns={
              personFilter === Status.ARCHIVED
                ? tableDataCotizationsArchived
                : tableDataCotizations
            }
            data={filteredCotizations ?? []}
            pageSize={9}
            totalItems={totalItems ?? 0}
            emptyContent={
              <div className="flex flex-col justify-center items-center gap-4 h-80">
                <AtTypographic level="p" color="neutral4">
                  Aún no tienes cotizaciones.
                </AtTypographic>
                <Link
                  to={`/calculator`}
                  className="font-semibold text-light-blue4 hover:text-Sova text-xs hover:underline"
                >
                  ¿Quieres crear la primera?
                </Link>
              </div>
            }
            className="min-h-80"
          />
        )}
        {modeList === "cards" && (
          <div className="flex flex-wrap gap-4">
            {/* {filteredOperations.map((item:any) => <OperationCard item={item} />)} */}
          </div>
        )}

        {totalItems > 0 && totalPages > 1 && (
          <AtPagination
            pageSize={totalItems ?? 0}
            totalItems={totalItems ?? 0}
            currentPage={currentPage}
            onPageChange={onPageChange}
            totalPages={totalPages}
          />
        )}
      </div>

      {/* Modal para enviar cotizacion */}
      <AtModal
        isOpen={modalSend}
        onOpenChange={() => setModalSend(false)}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[900px]"
      >
        <ModalContent className="p-2 w-[700px] overflow-visible">
          <ModalHeader>
            <AtTypographic level="span" color="neutral1">
              Enviar cotización al propietario
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex justify-center items-center p-4 w-full">
            <AtTypographic level="span" color="neutral4">
              Se le enviará un correo al propietario con el monto de la
              cotización
            </AtTypographic>
            <div className="bg-light-neutral8 px-4 py-6 rounded-lg w-full">
              <div>
                <AtTypographic level="p" color="neutral1">
                  Nombre de la cotización
                </AtTypographic>
                <AtTypographic level="span" color="neutral2">
                  {cotizationDataModal?.name}
                </AtTypographic>
              </div>
              <div className="flex justify-between mt-4">
                <div>
                  <AtTypographic level="p" color="neutral1">
                    Póliza
                  </AtTypographic>
                  <AtTypographic level="span" color="neutral2">
                    {cotizationDataModal?.coverage?.name.replace("_", " ")}
                  </AtTypographic>
                </div>
                <div>
                  <AtTypographic level="p" color="neutral1">
                    Monto de la cotización
                  </AtTypographic>
                  <AtTypographic level="span" color="neutral2">
                    {cotizationDataModal?.amount?.toLocaleString("es-MX", {
                      style: "currency",
                      currency: "MXN",
                    })}
                  </AtTypographic>
                </div>
              </div>
            </div>
            <div className="w-full">
              <OrForm form={form} inputs={inputsCreateLegal3} />
            </div>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              variant="flat"
              onPress={() => setModalSend(false)}
              className="font-semibold text-light-blue1 hover:underline"
            >
              Cancelar
            </AtButton>
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={() => handleSendCotization(form.getValues().email)}
            >
              Enviar cotización
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
      {/* Modal para enviar recordatorio */}
      <AtModal
        isOpen={modalRemember}
        onOpenChange={() => setModalRemember(false)}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[500px]"
      >
        <ModalContent className="p-2 overflow-visible">
          <ModalHeader>
            <AtTypographic level="span" color="neutral1">
              Enviar recordatorio al propietario
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex justify-center items-center p-4 w-full">
            <AtTypographic level="span" color="neutral4">
              Se le enviará un correo al propietario un recordatorio con el
              monto de la cotización. Se sugiere esperar un plazo de 48h entre
              recordatorios.
            </AtTypographic>
            <div className="w-full">
              <OrForm form={form} inputs={inputsCreateLegal3} />
            </div>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              variant="flat"
              onPress={() => setModalRemember(false)}
              className="font-semibold text-light-blue1 hover:underline"
            >
              Cancelar
            </AtButton>
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={() => handleConfirm(form.getValues().email)}
            >
              Enviar recordatorio
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
      {/* Modal para archivar cotizacion */}
      <AtModal
        isOpen={modalArchived}
        onOpenChange={handleTogleModalArchived}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[500px]"
      >
        <ModalContent className="p-2 overflow-visible">
          <ModalHeader>
            <AtTypographic level="span" color="neutral1">
              Archivar cotización
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex justify-center items-center p-4 w-full">
            <AtTypographic level="span" color="neutral4">
              Elija el motivo por el cual desea archivar esta cotización
            </AtTypographic>
            <div className="ml-4 w-full">
              <MlRadioGroup
                value={selectedReason}
                columns={1}
                onChange={(value) =>
                  setSelectedReason(value as ArchiveReasonFilter)
                }
                options={[
                  {
                    value: ArchiveReasonFilter.CONVERTED,
                    label: "Cotización convertida",
                  },
                  {
                    value: ArchiveReasonFilter.EXPIRED,
                    label: "Cotización vencida",
                  },
                  {
                    value: ArchiveReasonFilter.REJECTED,
                    label: "Cotización rechazada",
                  },
                  {
                    value: ArchiveReasonFilter.DUPLICATED,
                    label: "Cotización duplicada",
                  },
                  { value: ArchiveReasonFilter.OTHER, label: "Otro" },
                ]}
              />
            </div>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              variant="flat"
              onPress={handleTogleModalArchived}
              className="font-semibold text-light-blue1 hover:underline"
            >
              Cancelar
            </AtButton>
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={handleArchive}
              isLoading={loadingArchivedCotization}
            >
              Archivar
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
      {/* Modal para desarchivar cotizacion */}
      <AtModal
        isOpen={modalDesarchived}
        onOpenChange={handleTogleModalDesarchived}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[500px]"
      >
        <ModalContent className="p-2 overflow-visible">
          <ModalHeader>
            <AtTypographic level="span" color="neutral1">
              Desarchivar cotización
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex w-full">
            <AtTypographic level="span" color="neutral4">
              La cotización volvera como un estado activo
            </AtTypographic>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              variant="flat"
              onPress={handleTogleModalDesarchived}
              className="font-semibold text-light-blue1 hover:underline"
            >
              Cancelar
            </AtButton>
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={handleDesarchive}
              isLoading={loadingArchivedCotization}
            >
              Desarchivar
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
      {/* Modal para eliminar cotizacion */}
      <AtModal
        isOpen={modalDeleted}
        onOpenChange={handleTogleModalDeleted}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[500px]"
      >
        <ModalContent className="p-2 overflow-visible">
          <ModalHeader>
            <AtTypographic level="span" color="neutral1">
              Eliminar cotización
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex ml-2 p-4 w-full">
            <AtTypographic level="span" color="neutral4">
              Está a punto de eliminar esta cotización{<br />}
              ¿Está seguro de eliminarla?
            </AtTypographic>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              variant="flat"
              onPress={handleTogleModalDeleted}
              className="font-semibold text-light-blue1 hover:underline"
            >
              Cancelar
            </AtButton>
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={handleDelete}
              isLoading={loadingDeleteCotization}
            >
              Eliminar
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
      {/* Modal para confirmar que se recordo cotizacion */}
      <AtModal
        isOpen={modalRememberConfirm}
        onOpenChange={handleTogleModalConfirm}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[500px]"
      >
        <ModalContent className="p-2 border-none overflow-visible">
          <ModalHeader className="flex justify-start items-center gap-3">
            <AtIcon
              name={"material-symbols:check-circle-outline-rounded"}
              size={15}
              color="fbGreen2"
            />
            <AtTypographic level="span" color="neutral1">
              Recordatorio enviado
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex justify-center items-center p-4 w-full">
            <AtTypographic level="span" color="neutral4">
              Se le enviará un correo al propietario un recordatorio con el
              monto de la cotización. Se sugiere esperar un plazo de 48h entre
              recordatorios.
            </AtTypographic>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={handleTogleModalConfirm}
            >
              Volver
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
      {/* Modal para confirmar que se envio cotizacion */}
      <AtModal
        isOpen={modalSendConfirm}
        onOpenChange={handleTogleModalConfirmSend}
        backdrop="blur"
        className="bg-light-neutral9 border-light-neutral9 border-none w-[500px]"
      >
        <ModalContent className="p-2 border-none overflow-visible">
          <ModalHeader className="flex justify-start items-center gap-3">
            <AtIcon
              name={"material-symbols:check-circle-outline-rounded"}
              size={15}
              color="fbGreen2"
            />
            <AtTypographic level="span" color="neutral1">
              Cotización enviada
            </AtTypographic>
          </ModalHeader>
          <ModalBody className="flex justify-center items-center p-4 w-full">
            <AtTypographic level="span" color="neutral4">
              ¡Cotización enviada con éxito! Se notificó al propietario por
              correo.
            </AtTypographic>
          </ModalBody>
          <ModalFooter className="flex justify-end items-end px-4">
            <AtButton
              className="bg-light-blue4 text-white"
              onPress={handleTogleModalConfirmSend}
            >
              Volver
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>
    </>
  );
};

export default CotizacionesTables;
