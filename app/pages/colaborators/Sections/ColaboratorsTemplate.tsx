import {
  AtAvatar,
  AtButton,
  AtPagination,
  AtSelect,
  AtTypographic,
  MlTable,
  MlSearchBar,
  AtIcon,
} from "~/lib/atomic";

import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from "@heroui/dropdown";
import ModalColaborators from "./ModalColaborators";
import {
  Client,
  Collaborator,
  CollaboratorRol,
  CollaboratorStatus,
  RolEnum,
} from "~/api/collaborators/types";

import { useMemo } from "react";
import { Step } from "~/pages/operations/utils";
import {
  AddCollaboratorModal,
  InfoPage,
  ModalCustom,
  TabsFilter,
} from "~/components";
import { Spinner } from "@heroui/spinner";

interface ColaboratorsTemplateProps {
  // Datos y estado
  filteredColaborators: Collaborator[];
  collaborators: Collaborator[];
  loadingColaborators: boolean;

  // Paginación
  totalPage: number;
  totalItems: number;
  currentPage: number;
  onPageChange: (page: number) => void;

  // Estados de UI
  modeList: "table" | "cards";
  searchQuery: string;
  personFilter: RolEnum;

  // Estados de modales
  showModal: boolean;
  showModalAddAdviser: boolean;
  isOpen: boolean;
  isOpenAdviser: boolean;
  isOpenClients: boolean;

  // Estados de colaboradores
  colaborator: Collaborator | null;
  adviser: Collaborator | null;
  selectedRole: CollaboratorRol;

  // Estados de carga
  loading: boolean;
  loadingAddAdviser: boolean;
  loadingDesactive: boolean;

  // Configuración de tabs
  tabsSelectorColaboratorsAdmins: any[];
  tabsOwnerColaboratorsFilter?: any[];
  tabsManagerColaboratorsFilter?: any[];

  // Configuración personalizable
  hideSearchBar?: boolean;
  onFiltersClick?: () => void;

  // Setters
  setModeList: (mode: "table" | "cards") => void;
  setSearchQuery: (query: string) => void;
  setShowModal: (show: boolean) => void;
  setShowModalAddAdviser: (show: boolean) => void;
  setAdviser: (adviser: Collaborator | null) => void;
  setColaborator: (colaborator: Collaborator | null) => void;
  setSelectedRole: (role: CollaboratorRol) => void;

  // Handlers
  handleViewClick: () => void;
  handleDropdownAction: (key: string, colaborator: any) => void;
  handleAddAdviser: () => void;
  handleUpdateCollaborator: (
    colaborator: Collaborator,
    role: CollaboratorRol,
  ) => void;
  handleDesactivedCollaborator: (colaborator: Collaborator) => void;
  handlePersonChange: (person: string) => void;
  onClose: () => void;
  onCloseAdviser: () => void;
  onCloseClients: () => void;
  onOpenChangeAdviser: () => void;
  onOpenChangeClients: () => void;
  refetch: () => void;
}

export default function ColaboratorsTemplate({
  // Datos
  filteredColaborators,
  collaborators,
  loadingColaborators,

  // Paginación
  totalPage,
  totalItems,
  currentPage,
  onPageChange,

  // Estados UI
  modeList,
  searchQuery,
  personFilter,

  // Estados modales
  showModal,
  showModalAddAdviser,
  isOpen,
  isOpenAdviser,
  isOpenClients,

  // Estados colaboradores
  colaborator,
  adviser,
  selectedRole,

  // Estados de carga
  loading,
  loadingAddAdviser,
  loadingDesactive,

  // Configuración personalizable
  hideSearchBar,
  onFiltersClick,

  // Configuración tabs
  tabsSelectorColaboratorsAdmins,
  tabsOwnerColaboratorsFilter,
  tabsManagerColaboratorsFilter,

  // Setters
  setModeList,
  setSearchQuery,
  setShowModal,
  setShowModalAddAdviser,
  setAdviser,
  setColaborator,
  setSelectedRole,

  // Handlers
  handleViewClick,
  handleDropdownAction,
  handleAddAdviser,
  handleUpdateCollaborator,
  handleDesactivedCollaborator,
  handlePersonChange,
  onClose,
  onCloseAdviser,
  onCloseClients,
  onOpenChangeAdviser,
  onOpenChangeClients,
  refetch,
}: ColaboratorsTemplateProps) {
  // Modales reutilizables
  const modalAddClients: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <div className="flex justify-between items-center w-full">
            <AtTypographic level="p" color="neutral1">
              Clientes asignados a{" "}
              {`${colaborator?.name} ${colaborator?.surename}`}
            </AtTypographic>
          </div>
        ),
        body: (
          <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[220px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
            <MlTable
              columns={[
                {
                  key: "name" as keyof Client,
                  label: "Propietario",
                  render: (item: Client) => {
                    return (
                      <div className="flex items-center gap-4">
                        <AtTypographic level="p" color="neutral1">
                          {item?.name} {item?.surename}
                        </AtTypographic>
                      </div>
                    );
                  },
                },
                {
                  key: "numberOfProperties" as keyof Client,
                  label: "Inmuebles",
                  render: (item: Client) => {
                    return (
                      <div className="flex items-center gap-4">
                        <AtSelect
                          key={`${item._id}-${item._id}`}
                          className="w-44"
                          variant="bordered"
                          value={item._id}
                          onChange={() => {}}
                          placeholder={`${
                            item.numberOfProperties || 0
                          } Propiedades`}
                          options={(item.properties || []).map(
                            (properties, i) => {
                              return {
                                label: `${
                                  properties.name || `Propiedad ${i + 1}`
                                }`,
                                value: properties.id || `prop-${i}`,
                              };
                            },
                          )}
                        />
                      </div>
                    );
                  },
                },
                {
                  key: "actions" as keyof Client,
                  label: "Detalles",
                  render: (item: Client) => {
                    return (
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
                          onAction={(key) =>
                            handleDropdownAction(
                              key as string,
                              {
                                ...item,
                                collaboratorRol: (item as any).rol || "ADVISER",
                                collaboratorStatus:
                                  (item as any).status || "ACTIVE",
                                photo: (item as any).photo || "",
                                phone: (item as any).phone || "",
                              } as any,
                            )
                          }
                        >
                          <DropdownItem key="delete-clients">
                            Eliminar cliente
                          </DropdownItem>
                        </DropdownMenu>
                      </Dropdown>
                    );
                  },
                },
              ]}
              data={colaborator?.clients ?? []}
              pageSize={10}
              totalItems={0}
              emptyContent={
                <div className="flex flex-col justify-center items-center gap-4">
                  <AtTypographic level="p" color="neutral4">
                    Aún no tienes clientes.
                  </AtTypographic>
                </div>
              }
              className="min-h-80"
            />
          </div>
        ),
        footer: <></>,
      },
    ],
    [colaborator, loadingDesactive],
  );

  const modalAddAdviser: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <div className="flex justify-between items-center w-full">
            <AtTypographic level="p" color="neutral1">
              Asesores asignados a{" "}
              {`${colaborator?.name} ${colaborator?.surename}`}
            </AtTypographic>
          </div>
        ),
        body: (
          <div className="[&::-webkit-scrollbar-thumb:hover]:bg-light-blue6 [&::-webkit-scrollbar-thumb]:bg--light-blue2 [&::-webkit-scrollbar-track]:bg-light-neutral8 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar]:w-2.5 max-h-[220px] overflow-y-auto [scrollbar-color:theme(colors.sky.200)_theme(colors.gray.100)] [scrollbar-width:thin]">
            <MlTable
              columns={[
                {
                  key: "name" as keyof Collaborator,
                  label: "Nombre y apellido",
                  render: (item: Collaborator) => (
                    <div className="flex items-center gap-4">
                      <AtAvatar
                        isBordered
                        color="default"
                        key={item._id}
                        name={item.name}
                        className={""}
                      />

                      <AtTypographic level="p" color="neutral1">
                        {item?.name} {item?.surename}
                      </AtTypographic>
                    </div>
                  ),
                },
                {
                  key: "status" as keyof Collaborator,
                  label: "Conexión",
                  render: (item: Collaborator) => {
                    if (item.status === CollaboratorStatus.ACTIVE) {
                      return (
                        <div className="flex items-center gap-2 w-32">
                          <div className="bg-light-green1 rounded-full w-3 h-3"></div>

                          <AtTypographic level="span" color="green1">
                            Conectado
                          </AtTypographic>
                        </div>
                      );
                    } else {
                      return (
                        <div className="flex items-center gap-2 w-32">
                          <div className="bg-light-fbRed1 rounded-full w-3 h-3"></div>

                          <span className="font-medium text-light-fbRed1 text-xs">
                            Desconectado
                          </span>
                        </div>
                      );
                    }
                  },
                },
                {
                  key: "actions" as keyof Collaborator,
                  label: "Detalles",
                  render: (item: Collaborator) => {
                    return (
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
                          onAction={(key) =>
                            handleDropdownAction(key as string, item)
                          }
                        >
                          <DropdownItem key="delete-adviser">
                            Eliminar asesor
                          </DropdownItem>
                        </DropdownMenu>
                      </Dropdown>
                    );
                  },
                },
              ]}
              data={(colaborator?.adviser ?? []) as Collaborator[]}
              pageSize={10}
              totalItems={0}
              emptyContent={
                <div className="flex flex-col justify-center items-center gap-4">
                  <AtTypographic level="p" color="neutral4">
                    Aún no tienes Asesores.
                  </AtTypographic>
                </div>
              }
              className="min-h-80"
            />
          </div>
        ),
        footer: <></>,
      },
    ],
    [colaborator, loadingDesactive],
  );

  const modalDeactivateAccount: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <>
            <AtTypographic level="p" color="neutral1">
              {colaborator?.status === "ACTIVE" ? "Desactivar" : "Activar"}{" "}
              cuenta
            </AtTypographic>
          </>
        ),
        body: (
          <>
            <AtTypographic level="span" color="neutral4">
              Está a punto de{" "}
              {colaborator?.status === "ACTIVE" ? "desactivar" : "activar"} la
              cuenta de {colaborator?.name + " " + colaborator?.surename}
            </AtTypographic>
          </>
        ),
        footer: (
          <>
            <AtButton
              variant="faded"
              onPress={onClose}
              className="bg-transparent border-none text-light-blue1"
            >
              Cancelar
            </AtButton>
            <AtButton
              onPress={() =>
                colaborator && handleDesactivedCollaborator(colaborator)
              }
              className="bg-light-blue4 text-light-neutral9"
              isLoading={loadingDesactive}
            >
              {colaborator?.status === "ACTIVE" ? "Desactivar" : "Activar"}{" "}
              cuenta
            </AtButton>
          </>
        ),
      },
    ],
    [colaborator, loadingDesactive],
  );

  // Columnas para Manager
  const columnDataManager = useMemo(
    () => [
      {
        key: "user" as keyof Collaborator,
        label: "Nombre del ejecutivo",
        render: (item: Collaborator) => (
          <div className="flex items-center gap-4">
            <AtAvatar
              isBordered
              color="default"
              key={item._id}
              name={item.name}
              className={""}
            />

            <AtTypographic level="p" color="neutral1">
              {item?.name} {item?.surename}
            </AtTypographic>
          </div>
        ),
      },
      {
        key: "email" as keyof Collaborator,
        label: "Correo",
        render: (item: Collaborator) => (
          <div className="flex items-center gap-2">
            <AtTypographic level="p" color="neutral1">{item.email}</AtTypographic>
          </div>
        ),
      },
      {
        key: "status" as keyof Collaborator,
        label: "Conexión",
        render: (item: Collaborator) => {
          if (item.status === CollaboratorStatus.ACTIVE) {
            return (
              <div className="flex items-center gap-2 w-32">
                <div className="bg-light-green1 rounded-full w-3 h-3"></div>

                <AtTypographic level="span" color="green1">
                  Conectado
                </AtTypographic>
              </div>
            );
          } else {
            return (
              <div className="flex items-center gap-2 w-32">
                <div className="bg-light-fbRed1 rounded-full w-3 h-3"></div>

                <span className="font-medium text-light-fbRed1 text-xs">
                  Desconectado
                </span>
              </div>
            );
          }
        },
      },
      {
        key: "rol" as keyof Collaborator,
        label: "Rol",
        render: (item: Collaborator) => {
          return (
            <AtSelect
              key={`${item._id}-${item.rol}`}
              className="w-36"
              variant="bordered"
              value={item.rol}
              onChange={(selectedValue) => {
                const role = selectedValue as unknown as CollaboratorRol;
                setSelectedRole(role);
                handleUpdateCollaborator(item, role);
              }}
              options={[
                { label: "Gerente", value: CollaboratorRol.MANAGER },
                { label: "Asesor", value: CollaboratorRol.ADVISER },
              ]}
            />
          );
        },
      },
      {
        key: "asesores" as keyof Collaborator,
        label: "Asesores asignados",
        render: (item: Collaborator) => {
          return item?.adviser?.length === 0 ? (
            "--"
          ) : (
            <div className="flex items-center gap-2">
              <AtTypographic level="p">{item?.adviser?.length || 0} Asesores</AtTypographic>
              <div
                onClick={() => {
                  setColaborator(item);
                  onOpenChangeAdviser();
                }}
                className="flex justify-center items-center gap-2 p-1 border-1 border-light-blue4 rounded-lg cursor-pointer"
              >
                <AtIcon
                  name="material-symbols:visibility-outline-rounded"
                  size={16}
                  color="blue4"
                />
              </div>
            </div>
          );
        },
      },
      {
        key: "clients" as keyof Collaborator,
        label: "Clientes asignados",
        render: (item: Collaborator) => {
          return item.clients?.length === 0 ? (
            "--"
          ) : (
            <div className="flex items-center gap-2">
              <AtTypographic level="p">{item.clients?.length || 0} Clientes</AtTypographic>
              <div
                onClick={() => {
                  setColaborator(item);
                  onOpenChangeClients();
                }}
                className="flex justify-center items-center gap-2 p-1 border-1 border-light-blue4 rounded-lg cursor-pointer"
              >
                <AtIcon
                  name="material-symbols:visibility-outline-rounded"
                  size={16}
                  color="blue4"
                />
              </div>
            </div>
          );
        },
      },
      {
        key: "actions" as keyof Collaborator,
        label: "Editar",
        render: (item: Collaborator) => {
          return (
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
                onAction={(key) => handleDropdownAction(key as string, item)}
              >
                <DropdownItem
                  key="view-clients"
                  onClick={() => {
                    setColaborator(item);
                    onOpenChangeClients();
                  }}
                  showDivider
                >
                  Ver clientes
                </DropdownItem>
                <DropdownItem
                  key="view-advisers"
                  onClick={() => {
                    setColaborator(item);
                    onOpenChangeAdviser();
                  }}
                >
                  Ver asesores
                </DropdownItem>
                <DropdownItem
                  key="add-new-colaborators"
                  onClick={() => setShowModalAddAdviser(true)}
                  showDivider
                >
                  Asignar nuevo asesor
                </DropdownItem>
                <DropdownItem key="deactivate-account" showDivider>
                  {item.status === "ACTIVE"
                    ? "Desactivar cuenta"
                    : "Activar cuenta"}
                </DropdownItem>
                <DropdownItem key="send-invitation">
                  Volver a enviar invitación
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          );
        },
      },
    ],
    [selectedRole, handleUpdateCollaborator, loading],
  );

  // Columnas para Adviser
  const columnDataAdviser = useMemo(
    () => [
      {
        key: "user" as keyof Collaborator,
        label: "Colaboradores",
        render: (item: Collaborator) => {
          return (
            <div className="flex items-center gap-4">
              <AtAvatar
                isBordered
                color="default"
                key={item._id}
                name={item.name}
                className={""}
              />

              <AtTypographic level="p" color="neutral1">
                {item?.name} {item?.surename}
              </AtTypographic>
            </div>
          );
        },
      },
      {
        key: "email" as keyof Collaborator,
        label: "Correo",
        render: (item: Collaborator) => (
          <div className="flex items-center gap-2">
            <AtTypographic level="p" color="neutral1">{item.email}</AtTypographic>
          </div>
        ),
      },
      {
        key: "status" as keyof Collaborator,
        label: "Conexión",
        render: (item: Collaborator) => {
          if (item.status === CollaboratorStatus.ACTIVE) {
            return (
              <div className="flex items-center gap-2 w-32">
                <div className="bg-light-green1 rounded-full w-3 h-3"></div>

                <AtTypographic level="span" color="green1">
                  Conectado
                </AtTypographic>
              </div>
            );
          } else {
            return (
              <div className="flex items-center gap-2 w-32">
                <div className="bg-light-fbRed1 rounded-full w-3 h-3"></div>

                <span className="font-medium text-light-fbRed1 text-xs">
                  Desconectado
                </span>
              </div>
            );
          }
        },
      },
      {
        key: "rol" as keyof Collaborator,
        label: "Rol",
        render: (item: Collaborator) => {
          return (
            <AtSelect
              key={`${item._id}-${item.rol}`}
              className="w-36"
              variant="bordered"
              value={item.rol}
              onChange={(selectedValue) => {
                const role = selectedValue as unknown as CollaboratorRol;
                setSelectedRole(role);
                handleUpdateCollaborator(item, role);
              }}
              options={[
                { label: "Gerente", value: CollaboratorRol.MANAGER },
                { label: "Asesor", value: CollaboratorRol.ADVISER },
              ]}
            />
          );
        },
      },
      {
        key: "clients" as keyof Collaborator,
        label: "Clientes asignados",
        render: (item: Collaborator) => {
          return item.clients?.length === 0 ? (
            "--"
          ) : (
            <div className="flex items-center gap-2">
              <AtTypographic level="p">{item.clients?.length || 0} Clientes</AtTypographic>
              <div
                onClick={() => {
                  setColaborator(item);
                  onOpenChangeClients();
                }}
                className="flex justify-center items-center gap-2 p-1 border-1 border-light-blue4 rounded-lg cursor-pointer"
              >
                <AtIcon
                  name="material-symbols:visibility-outline-rounded"
                  size={16}
                  color="blue4"
                />
              </div>
            </div>
          );
        },
      },
      {
        key: "actions" as keyof Collaborator,
        label: "Editar",
        render: (item: Collaborator) => {
          return (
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
                onAction={(key) => handleDropdownAction(key as string, item)}
              >
                <DropdownItem
                  key="view-clients"
                  onClick={() => {
                    setColaborator(item);
                    onOpenChangeClients();
                  }}
                  showDivider
                >
                  Ver clientes
                </DropdownItem>
                <DropdownItem key="deactivate-account">
                  {item.status === "ACTIVE"
                    ? "Desactivar cuenta"
                    : "Activar cuenta"}
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          );
        },
      },
    ],
    [selectedRole, handleUpdateCollaborator, loading],
  );

  return (
    <>
      {/* Barra de búsqueda y controles */}
      {!hideSearchBar && (
        <MlSearchBar
          buttons={[
            {
              children: "Filtros",
              color: "blue6",
              variant: "ghost",
              onClick: onFiltersClick || (() => {}),
              icon: {
                name: "material-symbols:page-info-outline-rounded",
                library: "iconify",
                color: "neutral1",
                colorSource: "text-color",
              },
            } as any,
            {
              children: "Nuevo Colaborador",
              color: "aqua4",
              variant: "solid",
              onClick: handleViewClick,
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
          onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
            setSearchQuery(event.target.value)
          }
          value={searchQuery}
        />
      )}

      {/* Tabs de filtro */}
      <div className="justify-start w-full">
        <TabsFilter
          elements={tabsSelectorColaboratorsAdmins}
          variant="bordered"
          onChangeTabs={() => {}} // No hacer nada, es solo informativo
          radius="md"
          className=""
        />
      </div>

      {/* Contenedor principal */}
      <div className="flex flex-col justify-start gap-4 bg-light-neutral9 mt-4 p-4 rounded-lg w-full">
        <div className="flex justify-between items-center">
          {/* Tabs de filtro por rol (solo si están disponibles) */}
          {(tabsOwnerColaboratorsFilter || tabsManagerColaboratorsFilter) && (
            <TabsFilter
              elements={
                tabsOwnerColaboratorsFilter ||
                tabsManagerColaboratorsFilter ||
                []
              }
              variant="underlined"
              onChangeTabs={(key) => handlePersonChange(key)}
            />
          )}
          <InfoPage
            currentPage={currentPage}
            totalItems={totalItems}
            totalPages={totalPage}
          />
        </div>

        {/* Vista de tabla */}
        {modeList === "table" && (
          <MlTable
            isLoading={loadingColaborators}
            columns={
              personFilter === RolEnum.MANAGER
                ? columnDataManager
                : columnDataAdviser
            }
            data={filteredColaborators ?? []}
            pageSize={totalItems}
            totalItems={totalItems}
            emptyContent={
              <div className="flex flex-col justify-center items-center gap-4 h-80">
                <AtTypographic level="p" color="neutral4">
                  Aún no tienes colaboradores.
                </AtTypographic>
                <div
                  onClick={handleViewClick}
                  className="font-semibold text-light-blue4 hover:text-light-blue2 text-xs hover:underline cursor-pointer"
                >
                  ¿Quieres crear la primera?
                </div>
              </div>
            }
            className="min-h-80"
            headerColor="neutral8"
            bodyColor="neutral9"
            currentPage={currentPage}
            onPageChange={onPageChange}
            totalPages={totalPage}
          />
        )}

        {/* Vista de tarjetas */}
        {modeList === "cards" && (
          <div className="flex flex-wrap gap-4">
            {/* Cards implementation pending */}
          </div>
        )}
      </div>

      {/* Paginación */}
      {totalPage > 1 && (
        <AtPagination
          pageSize={totalItems}
          totalItems={totalItems}
          currentPage={currentPage}
          onPageChange={onPageChange}
          totalPages={totalPage}
        />
      )}

      {/* Modales */}
      <ModalColaborators
        showModal={showModal}
        setShowModal={(value) =>
          setShowModal(typeof value === "function" ? value(showModal) : value)
        }
        refetch={refetch}
      />

      <ModalCustom
        isOpen={isOpen}
        onClose={onClose}
        fullSteps={modalDeactivateAccount}
        heightClass="max-h-[278px]"
        widthClass="max-w-[357px]"
      />

      <ModalCustom
        isOpen={isOpenAdviser}
        onClose={onCloseAdviser}
        fullSteps={modalAddAdviser}
        heightClass="max-h-[418px]"
        widthClass="max-w-[600px]"
      />

      <ModalCustom
        isOpen={isOpenClients}
        onClose={onCloseClients}
        fullSteps={modalAddClients}
        heightClass="max-h-[418px]"
        widthClass="mim-w-[600px] max-w-[800px]"
      />

      <AddCollaboratorModal
        title="Asignar nuevo colaborador"
        isOpen={showModalAddAdviser}
        onClose={() => setShowModalAddAdviser(false)}
        handleAddCollaborator={handleAddAdviser}
        collaborators={collaborators}
        setSelectedCollaborator={setAdviser}
        setSearchQuery={setSearchQuery}
        selectedCollaborator={adviser}
        type="add"
        isLoading={loadingAddAdviser}
      />
    </>
  );
}
