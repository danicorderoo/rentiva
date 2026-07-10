import { Link, useNavigate } from "@remix-run/react";
import { useCallback, useEffect, useMemo, useState } from "react";
import TabsFilter from "~/components/TabsFilter";
import { AtButton, AtPagination, AtTypographic, MlTable } from "~/lib/atomic";
import { getUpdatedTabs, simpleTabs2 } from "../fakeData";
import { MlDateRange, MlSearchBar } from "~/lib/atomic/molecules";
import { PersonFilter, statusConfig, StatusProperty } from "../@types";
import { Chip } from "@heroui/chip";
import { TypeRole, useLoginStore } from "~/store/loginStore";
import { useCommission } from "~/hooks/useCommission";
import { Skeleton } from "@heroui/skeleton";
import ModalStep from "./ModalChangeComisions";
import { Divider } from "@heroui/divider";
import { useToast } from "~/hooks";
import { ModalCustom } from "~/components";
import { Radio, RadioGroup } from "@heroui/radio";
import { Checkbox, CheckboxGroup } from "@heroui/checkbox";
import { getLocalTimeZone, today, CalendarDate } from "@internationalized/date";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useSettingsPage } from "~/pages/settings/useSettingsPage";
import {
  Comission,
  GetComissionsInput,
  GetComissionsVariables,
  TransferCommissionStatus,
} from "~/api/commission/types";

const FinanceOwner = () => {
  const navigate = useNavigate();
  const { getCommissions, chargeComission } = useCommission();
  const { workspace } = useSettingsPage();
  const { showToast } = useToast();
  const [showModalFilter, setShowModalFilter] = useState(false);
  const [start, setStart] = useState<CalendarDate | null>(null);
  const [end, setEnd] = useState<CalendarDate | null>(null);

  const { role } = useLoginStore();
  const [modeList, setModeList] = useState<"cards" | "table">("table");
  const [personFilter, setPersonFilter] = useState<PersonFilter>("pendientes");
  const [showModal, setShowModal] = useState<boolean>(false);
  const [showModalChange, setShowModalChange] = useState<boolean>(false);
  const [showModalChangeConfirm, setShowModalChangeConfirm] =
    useState<boolean>(false);
  const [selectedUsers, setSelectedUsers] = useState<Comission[]>([]);
  const [page, setPage] = useState<number>(1);
  const { data, loading, refetch } = getCommissions;

  const bank = workspace?.bank;

  const maskCLABE = (clabe: string | number) => {
    const str = String(clabe);
    return str.replace(/\d(?=\d{4})/g, "X");
  };

  const onPageChange = (page: number) => {
    setPage(page);
  };

  const totalPage = useMemo(() => {
    return Math.ceil(data?.getComissions?.numberOfPages || 0);
  }, [data?.getComissions?.numberOfPages]);

  const totalItems = useMemo(() => {
    return Math.ceil(data?.getComissions?.total || 0);
  }, [data?.getComissions?.total]);

  const handleRefetch = useCallback(() => {
    refetch({
      input: {
        page: page,
        limit: 9,
        status:
          personFilter === "pendientes"
            ? TransferCommissionStatus.PENDING_TRANSFER
            : (TransferCommissionStatus.PAID as GetComissionsInput["status"]),
      },
    });
  }, [refetch, personFilter, page, showModalChangeConfirm, showModalChange]);

  useEffect(() => {
    handleRefetch();
  }, [personFilter, handleRefetch, page]);

  const handleViewClick = () => {
    if (personFilter !== "pendientes") {
      showToast({
        title: "Ya estas comisiones fueron retiradas",
        type: "danger",
      });
      return;
    }
    if (!bank?.CLABE) {
      showToast({
        title: "No se encontro CLABE",
        type: "danger",
      });
      return;
    }
    if (!selectedUsers.length) {
      showToast({
        title: "No se selecciono ninguna comision",
        type: "danger",
      });
      return;
    }

    setShowModal((prev) => !prev);
  };

  const handlePersonChange = (status: string) => {
    setPersonFilter(status as PersonFilter);
  };

  const simpleTabs1 = useMemo(() => {
    return [
      {
        key: "comisiones",
        title: "Comisiones generadas",
        number: data?.getComissions?.comissions?.length || 0,
      },
    ];
  }, [data?.getComissions?.comissions]);

  const buttonsAdmin = [
    {
      children: "Filtros",
      onClick: () => {
        setShowModalFilter(true);
      },
      icon: {
        name: "material-symbols:page-info-outline-rounded",
        library: "iconify" as const,
        color: "neutral1" as const,
        colorSource: "text-color" as const,
      },
    },
  ];

  const buttonsGeneral = [
    {
      children: "Filtros",
      onClick: () => {
        setShowModalFilter(true);
      },
      icon: {
        name: "material-symbols:page-info-outline-rounded",
        library: "iconify" as const,
        color: "neutral1" as const,
        colorSource: "text-color" as const,
      },
    },
    {
      children: "Retirar fondos",
      color: "aqua4" as const,
      variant: "solid" as const,
      onClick: handleViewClick,
      icon: {
        name: "material-symbols:paid-outline-rounded",
        library: "iconify" as const,
        color: "neutral9" as const,
        colorSource: "text-color" as const,
      },
    },
  ];

  return (
    <>
      <MlSearchBar
        buttons={
          role === TypeRole.ADMIN || role === TypeRole.EXECUTIVE
            ? buttonsAdmin
            : buttonsGeneral
        }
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
      <div className="flex justify-between items-center w-full">
        <TabsFilter
          elements={simpleTabs1}
          variant="bordered"
          onChangeTabs={() => {}}
          radius="md"
          className="bg-Black"
        />
      </div>
      <div className="flex flex-col justify-start gap-4 bg-light-neutral9 mt-4 p-4 rounded-lg w-full">
        <div className="flex justify-between items-center w-full">
          <TabsFilter
            elements={simpleTabs2}
            variant="underlined"
            onChangeTabs={handlePersonChange}
          />
          {personFilter === "pendientes" ? (
            <div className="flex justify-center items-center gap-2">
              <AtTypographic level="span" color="neutral4">
                Balance total disponible:
              </AtTypographic>
              <AtTypographic
                level="span"
                color="neutral2"
                className="bg-light-blue8 p-3 rounded-md"
              >
                {loading ? (
                  <Skeleton className="rounded-md w-24 h-6" />
                ) : (
                  data?.getComissions.totalAvailableBalance
                )}
              </AtTypographic>
            </div>
          ) : (
            <div className="flex justify-center items-center gap-2">
              <AtTypographic
                level="p"
                color="blue1"
                className="hover:underline cursor-pointer"
              >
                Ver historial de retiro
              </AtTypographic>
            </div>
          )}
        </div>
        {modeList === "table" && (
          <MlTable<Comission>
            selectable
            onSelectionChange={setSelectedUsers}
            selectedItems={selectedUsers}
            isLoading={loading}
            columns={[
              {
                key: "_id" as const,
                label: "Orden ID",
                render: (item) => (
                  <Link
                    to={`/dashboard/properties/${item?.transaction?.internalId}`}
                    className="text-light-blue4 text-xs hover:underline italic"
                  >
                    {item?.transaction?.internalId || "--"}
                  </Link>
                ),
              },
              {
                key: "origin" as const,
                label: "Propietario",
                render: (item) => (
                  <AtTypographic level="p" color="neutral2">
                    {item?.transaction?.landlord?.name || "--"}
                  </AtTypographic>
                ),
              },
              {
                label: "Inmueble",
                key: "action" as const,
                render: (item) => (
                  <div className="flex flex-col gap-2 pt-6">
                    <AtTypographic level="span" color="neutral2">
                      {item?.transaction?.rental?.name || "--"}
                    </AtTypographic>
                    <AtTypographic level="span" color="neutral4">
                      {item?.transaction?.rental?.address?.city || "--"}
                    </AtTypographic>
                  </div>
                ),
              },
              {
                key: "amountCommission" as const,
                label: "Comision",
                render: (item) => (
                  <AtTypographic level="p" color="neutral2">
                    ${item?.amountCommission || 0}
                  </AtTypographic>
                ),
              },
              {
                key: "fecha" as const,
                label: "Fecha",
                render: (item) => (
                  <AtTypographic level="p" color="neutral2">
                    {item?.fecha || "--"}
                  </AtTypographic>
                ),
              },
              {
                label: "Estado",
                key: "status" as const,
                render: (item) => {
                  const config =
                    statusConfig[
                      item?.status as any as keyof typeof statusConfig
                    ];
                  if (!config) {
                    return <AtTypographic level="p">--</AtTypographic>;
                  }
                  return (
                    <div>
                      <Chip
                        variant="solid"
                        className={`${config.tailwindClass} flex items-center justify-center shadow-none rounded-[4px] border-none text-xs font-semibold text-white w-full `}
                      >
                        {config.label}
                      </Chip>
                    </div>
                  );
                },
              },
            ]}
            data={data?.getComissions?.comissions || []} // Usamos los clients del store
            pageSize={2}
            totalItems={data?.getComissions?.comissions?.length || 0}
            emptyContent={
              <div className="flex flex-col justify-center items-center gap-4 h-80">
                <AtTypographic level="p" color="neutral4">
                  Aún no tienes comisiones.
                </AtTypographic>
              </div>
            }
            className="min-h-80"
            currentPage={page}
            onPageChange={onPageChange}
            totalPages={totalPage}
          />
        )}
        {modeList === "cards" && (
          <div className="flex flex-wrap gap-4">
            {/* {filteredOperations.map((item) => <OperationCard item={item} />)} */}
          </div>
        )}
        {totalPage > 1 && (
          <AtPagination
            pageSize={totalItems}
            totalItems={totalItems}
            currentPage={page}
            onPageChange={onPageChange}
            totalPages={totalPage}
          />
        )}

        <ModalStep
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          title="Retiro solicitado"
          size="lg"
          className="min-w-[500px] min-h-[250px]"
        >
          <div className="">
            <MlTable<Comission>
              isLoading={loading}
              columns={[
                {
                  key: "_id" as const,
                  label: "Orden ID",
                  render: (item) => (
                    <AtTypographic level="p" color="neutral4">
                      {item?.transaction?.internalId || "--"}
                    </AtTypographic>
                  ),
                },
                {
                  key: "amountCommission" as const,
                  label: "Comision",
                  render: (item) => (
                    <AtTypographic level="p" color="neutral4">
                      ${item?.amountCommission || 0}
                    </AtTypographic>
                  ),
                },
              ]}
              data={selectedUsers || []} // Usamos los clients del store
              headerBackground="neutral9"
              pageSize={selectedUsers.length}
              totalItems={selectedUsers.length}
            />
            <Divider className="bg-light-blue7 my-2" />
            <div className="flex justify-between items-center gap-2">
              <AtTypographic level="p" color="neutral2">
                Balance total disponible:
              </AtTypographic>
              <AtTypographic
                level="p"
                color="neutral2"
                className="bg-light-blue8 p-3 rounded-md"
              >
                $
                {loading ? (
                  <Skeleton className="rounded-md w-24 h-6" />
                ) : (
                  selectedUsers.reduce(
                    (total, user) => total + (user?.amountCommission || 0),
                    0,
                  )
                )}
              </AtTypographic>
            </div>
            <div className="flex flex-col justify-center items-center gap-2 p-5">
              <AtTypographic level="p" color="neutral1">
                El dinero será enviado a la cuenta{" "}
                {bank?.CLABE ? maskCLABE(bank.CLABE) : "-"}
              </AtTypographic>
              <AtTypographic level="p" color="neutral1">
                ¿No es tu cuenta?
              </AtTypographic>
              <AtButton
                variant="ghost"
                color="blue4"
                onPress={() => {
                  navigate("/settings");
                }}
                className="w-fit text-light-blue1 hover:underline"
              >
                Cambiar cuenta
              </AtButton>
            </div>
          </div>

          <div className="flex justify-end gap-2 py-2 w-full">
            <>
              <AtButton
                variant="ghost"
                color="blue4"
                onPress={() => {}}
                className="w-fit text-light-blue1"
              >
                Cancelar
              </AtButton>
              <AtButton
                variant="solid"
                color="blue1"
                onPress={() => setShowModalChange(true)}
                className="bg-light-blue4 w-fit text-light-neutral9"
              >
                Retirar fondos
              </AtButton>
            </>
          </div>
          <ModalStep
            isOpen={showModalChange}
            onClose={() => setShowModalChange(false)}
            title="Retirar fondos"
            size="md"
            className="min-w-[500px] min-h-[250px]"
            footerContent={
              <div className="flex justify-end gap-2 py-2 w-full">
                <AtButton
                  variant="ghost"
                  color="blue4"
                  onPress={() => {
                    setShowModalChange(false);
                  }}
                  className="w-fit text-light-blue1"
                >
                  Cancelar
                </AtButton>
                <AtButton
                  variant="solid"
                  color="blue1"
                  onPress={() => {
                    setShowModal(false);
                    setShowModalChangeConfirm(true);
                    setShowModalChange(false);
                    chargeComission[0]({
                      variables: {
                        idComissions: selectedUsers.map(
                          (comision) => comision._id,
                        ),
                      },
                    });
                    handleRefetch();
                  }}
                  className="bg-light-blue4 w-fit text-light-neutral9"
                >
                  Retirar fondos
                </AtButton>
              </div>
            }
          >
            <div className="flex flex-col gap-2">
              <AtTypographic level="p" color="neutral4">
                Estás a punto de retirar $
                {selectedUsers.reduce(
                  (total, user) => total + (user?.amountCommission || 0),
                  0,
                )}{" "}
                MXN a tu cuenta bancaria terminación{" "}
                {bank?.CLABE ? bank.CLABE.slice(-4) : "-"}.
              </AtTypographic>
              <AtTypographic level="span" color="neutral4">
                ¿Deseas continuar?
              </AtTypographic>
            </div>
          </ModalStep>
        </ModalStep>
        <ModalStep
          isOpen={showModalChangeConfirm}
          onClose={() => setShowModalChangeConfirm(false)}
          title="¡Fondos enviados exitosamente!"
          size="md"
          className="min-w-[500px] min-h-[250px]"
          footerContent={
            <div className="flex justify-end gap-2 py-2 w-full">
              <AtButton
                variant="solid"
                color="blue1"
                onPress={() => {
                  setShowModal(false);
                  setShowModalChangeConfirm(false);
                  setShowModalChange(false);
                  handleRefetch();
                }}
                className="bg-light-blue4 w-fit text-light-neutral9"
              >
                Regresar a comisiones
              </AtButton>
            </div>
          }
        >
          <div className="flex flex-col gap-2">
            <AtTypographic level="p" color="neutral4">
              Tu solicitud para retirar la cantidad correspondiente a la póliza
              o comisión general ha sido recibida.
            </AtTypographic>
            <AtTypographic level="p" color="neutral4">
              El depósito se realizará en un plazo máximo de 72 horas. Recibirás
              una notificación por correo electrónico una vez que el pago se
              haya procesado, y el estatus se actualizará automáticamente en el
              sistema.
            </AtTypographic>
          </div>
        </ModalStep>
      </div>

      <ModalCustom
        isOpen={showModalFilter}
        onClose={() => setShowModalFilter(false)}
        heightClass="min-h-[588px]"
        widthClass="max-w-[848px]"
        fullSteps={[
          {
            id: "1",
            header: (
              <div className="flex justify-between items-center gap-2 w-full">
                <div className="flex gap-2">
                  <Icon
                    icon="material-symbols:page-info-outline-rounded"
                    width="24"
                    height="24"
                    className="text-light-neutral2"
                  />
                  <AtTypographic level="p" color="neutral2">
                    Filtros
                  </AtTypographic>
                </div>
                <div
                  onClick={() => setShowModalFilter(false)}
                  className="w-6 h-6 cursor-pointer"
                >
                  <Icon
                    icon={"material-symbols:close-small-outline-rounded"}
                    className="w-6 h-6"
                  />
                </div>
              </div>
            ),
            body: (
              <div className="flex flex-col gap-0">
                <Divider className="bg-light-neutral7 my-1" />
                <div className="flex justify-between items-center">
                  <AtTypographic level="p" color="neutral4">
                    Filtros aplicados:
                  </AtTypographic>
                  <AtButton
                    variant="flat"
                    color="blue6"
                    className="font-semibold text-light-blue1"
                  >
                    Limpiar todo
                  </AtButton>
                </div>
                <Divider className="bg-light-neutral7 my-1" />
                <div className="flex justify-center gap-2 my-4">
                  <div className="flex flex-row justify-between gap-4 w-1/3">
                    <div className="flex flex-col gap-2 py-4">
                      <AtTypographic level="span" color="neutral1">
                        Ordenar por
                      </AtTypographic>
                      <CheckboxGroup defaultValue={[]}>
                        <Checkbox value="borrador">Borrador</Checkbox>
                        <Checkbox value="faltan-datos">Faltan datos</Checkbox>
                        <Checkbox value="investigacion">Investigación</Checkbox>
                        <Checkbox value="faltan-datos">Faltan datos</Checkbox>
                        <Checkbox value="investigacion">Investigación</Checkbox>
                      </CheckboxGroup>
                    </div>
                    <Divider
                      orientation="vertical"
                      className="bg-light-neutral7 mx-4"
                    />
                  </div>
                  <div className="flex flex-row justify-between gap-4 w-1/3">
                    <div className="flex flex-col gap-2 py-4">
                      <AtTypographic level="span" color="neutral1">
                        Estado
                      </AtTypographic>
                      <CheckboxGroup defaultValue={[]}>
                        <Checkbox value="borrador">Borrador</Checkbox>
                        <Checkbox value="faltan-datos">Faltan datos</Checkbox>
                        <Checkbox value="investigacion">Investigación</Checkbox>
                        <Checkbox value="pago-pendiente">
                          Pago pendiente
                        </Checkbox>
                        <Checkbox value="para-firmar">Para firmar</Checkbox>
                        <Checkbox value="vigente">Vigente</Checkbox>
                        <Checkbox value="vence-pronto">Vence pronto</Checkbox>
                        <Checkbox value="por-renovar">Por renovar</Checkbox>
                        <Checkbox value="cancelado">Cancelado</Checkbox>
                        <Checkbox value="vencido">Vencido</Checkbox>
                        <Checkbox value="archivado">Archivado</Checkbox>
                        <Checkbox value="reclamacion">Reclamación</Checkbox>
                        <Checkbox value="juicio">Juicio</Checkbox>
                      </CheckboxGroup>
                    </div>
                    <Divider
                      orientation="vertical"
                      className="bg-light-neutral7 mx-4"
                    />
                  </div>
                  <div className="flex flex-col gap-4 w-1/3">
                    <AtTypographic
                      level="span"
                      color="neutral1"
                      className="py-4"
                    >
                      Fecha de actualización
                    </AtTypographic>
                    <CheckboxGroup defaultValue={["buenos-aires", "london"]}>
                      <Checkbox value="last-7-days">Últimos 7 días</Checkbox>
                      <Checkbox value="last-30-days">Últimos 30 días</Checkbox>
                      <Checkbox value="last-90-days">Últimos 90 días</Checkbox>
                      <Checkbox value="last-year">Últimos año</Checkbox>
                    </CheckboxGroup>
                    <AtTypographic level="span" color="neutral1">
                      Selecciona un período
                    </AtTypographic>
                    <MlDateRange
                      startLabel="Desde"
                      endLabel="Hasta"
                      startValue={start}
                      endValue={end}
                      onStartChange={setStart}
                      onEndChange={setEnd}
                      maxValue={today(getLocalTimeZone())}
                    />
                  </div>
                </div>
              </div>
            ),
            footer: <></>,
          },
        ]}
      />
    </>
  );
};

export default FinanceOwner;
