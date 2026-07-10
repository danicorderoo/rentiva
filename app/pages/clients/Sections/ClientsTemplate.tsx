import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/dropdown";
import { RadioGroup } from "@heroui/radio";
import { statusConfig, PersonFilter, Status, StatusEnum } from "../@types";
import ModalStep from "./NewClientModal";
import { steps } from "../utils";
import { NewClient } from "~/pages/singles/Sections";
import CreateProperty from "./CreateProperty";
import { Client, ClientRole } from "~/api/client/types";
import { TypeRole, useLoginStore } from "~/store/loginStore";
import { Step } from "~/pages/operations/utils";
import {
  AtIcon,
  AtChip,
  AtButton,
  AtPagination,
  AtTypographic,
  MlSearchBar,
  MlTable,
} from "~/lib/atomic";

import {
  AddCollaboratorModal,
  InfoPage,
  ModalCustom,
  SelectedCardRadio,
  TabsFilter,
} from "~/components";
import { useMemo } from "react";

interface ClientsTemplateProps {
  // Datos y estado
  filteredClients: any[];
  collaborators: any[];
  availableCollaboratorsForChange: any[];
  loadingClients: boolean;
  loadingClientsDelete: boolean;
  loadingClientsArchived: boolean;
  isOpenModalDelete: boolean;
  onOpenModalDelete: () => void;
  onCloseModalDelete: () => void;
  isOpenModalArchived: boolean;
  onOpenModalArchived: () => void;
  onCloseModalArchived: () => void;

  // Paginación
  totalPage?: number;
  totalItems?: number;
  currentPage: number;
  onPageChange: (page: number) => void;

  // Estados de UI
  modeList: "table" | "cards";
  statusFilter: Status;
  searchQueryBar: string;

  // Estados de modales
  isModalOpen: boolean;
  currentStep: number;
  selectedCard: string;
  selectedCardPerson: string;
  isSingle: boolean;
  isCreate: boolean;
  addCollaboratorModal: boolean;
  changeCollaboratorModal: boolean;
  removeCollaboratorModal: boolean;

  // Estados de colaboradores
  selectedCollaborator: any;
  selectedCollaboratorOld: any;

  // Configuración de tabs
  tabsSelectorClients: any[];
  tabsSelectorClientsFilter: any[];

  // Configuración personalizable
  hideSearchBar?: boolean;
  loadingClientsColaborator?: boolean;
  onFiltersClick?: () => void;

  // Handlers
  setModeList: (mode: "table" | "cards") => void;
  setPersonFilter: (filter: PersonFilter) => void;
  setStatusFilter: (status: Status) => void;
  setSearchQueryBar: (query: string) => void;
  setCurrentStep: (step: number) => void;
  setSelectedCard: (card: string) => void;
  setSelectedCardPerson: (person: string) => void;
  setIsSingle: (single: boolean) => void;
  setIsCreate: (create: boolean) => void;
  setAddCollaboratorModal: (open: boolean) => void;
  setChangeCollaboratorModal: (open: boolean) => void;
  setRemoveCollaboratorModal: (open: boolean) => void;
  setSelectedCollaborator: (collaborator: any) => void;
  setSelectedCollaboratorOld: (collaborator: any) => void;
  handleArchiveClient: () => void;
  handleDeleteClient: () => void;
  setSearchQuery: (query: string) => void;

  handleDropdownAction: (
    key: string,
    id: any,
    _id: any,
    collaborators: any,
  ) => void;
  handleAddCollaborator: () => void;
  handleChangeCollaborator: () => void;
  handleRemoveCollaborator: () => void;
  handleNewClientFlow: {
    openModal: () => void;
    closeModal: () => void;
    nextStep: () => void;
    backStep: () => void;
    createClient: () => void;
  };
  handleRefetch: () => void;
}

export default function ClientsTemplate({
  // Datos
  filteredClients,
  collaborators,
  availableCollaboratorsForChange,
  loadingClients,
  loadingClientsArchived,
  loadingClientsDelete,

  // Paginación
  totalPage,
  totalItems,
  currentPage,
  onPageChange,

  // Estados UI
  modeList,
  statusFilter,
  searchQueryBar,

  // Estados modales
  isModalOpen,
  currentStep,
  selectedCard,
  selectedCardPerson,
  isSingle,
  isCreate,
  addCollaboratorModal,
  changeCollaboratorModal,
  removeCollaboratorModal,

  // Estados colaboradores
  selectedCollaborator,
  selectedCollaboratorOld,

  // Configuración personalizable
  hideSearchBar,
  onFiltersClick,

  // Configuración tabs
  tabsSelectorClients,
  tabsSelectorClientsFilter,

  // Setters
  setModeList,
  setPersonFilter,
  setStatusFilter,
  setSearchQueryBar,
  setCurrentStep,
  setSelectedCard,
  setSelectedCardPerson,
  setIsSingle,
  setIsCreate,
  setAddCollaboratorModal,
  setChangeCollaboratorModal,
  setRemoveCollaboratorModal,
  setSelectedCollaborator,
  setSelectedCollaboratorOld,
  setSearchQuery,

  // Handlers
  handleDropdownAction,
  handleAddCollaborator,
  handleChangeCollaborator,
  handleRemoveCollaborator,
  handleDeleteClient,
  handleNewClientFlow,
  handleArchiveClient,
  handleRefetch,

  //Modal
  isOpenModalDelete,
  onCloseModalDelete,
  isOpenModalArchived,
  onCloseModalArchived,
  loadingClientsColaborator,
}: ClientsTemplateProps) {
  const { role } = useLoginStore();

  const tableData = filteredClients.map((item) => ({
    collaborators: item.collaborators,
    name: item.name,
    surename: item.surename,
    email: item.email,
    phone: item.phone,
    status: item.role,
    id: item.id,
    _id: item._id,
    edit: "",
  }));

  const tableColumns: any[] = useMemo(
    () => [
      {
        key: "name",
        label: "Nombre del Cliente",
        render: (item: any) => {
          return (
            <AtTypographic level="span">
              {item?.name} {item.surename}
            </AtTypographic>
          );
        },
      },
      { key: "email", label: "Correo" },
      {
        key: "phone",
        label: "Teléfono",
        render: (item: Client) => item?.phone || "--",
      },
      {
        label: "Rol",
        key: "status",
        render: (item: any) => {
          // Si hay múltiples roles, mostrar "Varios roles"
          if (item?.status?.length > 1) {
            return (
              <AtChip variant="solid" color="neutral3" radius="sm" size="sm">
                Varios roles
              </AtChip>
            );
          }
          return item?.status?.map((statusKey: string) => {
            const config = statusConfig[statusKey as keyof typeof statusConfig];
            if (!config) return null;
            return (
              <AtChip
                key={statusKey}
                color={config.color}
                variant="solid"
                radius="sm"
                size="sm"
              >
                {config.label}
              </AtChip>
            );
          });
        },
      },
      {
        key: "edit",
        label: "Editar",
        render: (item: any) => {
          return (
            item && (
              <Dropdown>
                <DropdownTrigger>
                  <button className="bg-transparent p-0 border-none cursor-pointer">
                    <AtIcon
                      library="iconify"
                      name="material-symbols:more-vert"
                      size={28}
                      color="neutral1"
                      colorSource="text-color"
                    />
                  </button>
                </DropdownTrigger>
                <DropdownMenu
                  aria-label="Profile Actions"
                  variant="flat"
                  onAction={(key) => {
                    return handleDropdownAction(
                      key as string,
                      item?.id,
                      item?._id,
                      item?.collaborators,
                    );
                  }}
                >
                  {role !== TypeRole.ADVISER ? (
                    <>
                      <DropdownItem key="view-client" showDivider>
                        Ver cliente
                      </DropdownItem>
                      <DropdownItem key="archive-client">
                        {statusFilter === StatusEnum.ACTIVE
                          ? "Archivar"
                          : "Desarchivar"}{" "}
                        cliente
                      </DropdownItem>
                      <DropdownItem key="delete-client" showDivider>
                        Eliminar cliente
                      </DropdownItem>
                      <DropdownItem key="add-collaborator">
                        Asignar colaborador
                      </DropdownItem>
                      {item?.collaborators.length > 0 && (
                        <>
                          <DropdownItem key="change-collaborator">
                            Cambiar colaborador
                          </DropdownItem>
                          <DropdownItem key="remove-collaborator">
                            Eliminar colaborador
                          </DropdownItem>
                        </>
                      )}
                    </>
                  ) : (
                    <DropdownItem key="archive-client">
                      {statusFilter === StatusEnum.ACTIVE
                        ? "Archivar"
                        : "Desarchivar"}{" "}
                      cliente
                    </DropdownItem>
                  )}
                </DropdownMenu>
              </Dropdown>
            )
          );
        },
      },
    ],
    [tableData],
  );

  const modalDeleteClient: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <>
            <AtTypographic level="p" color="neutral1">
              Eliminar Cliente
            </AtTypographic>
          </>
        ),
        body: (
          <>
            <AtTypographic level="span" color="neutral4">
              Está a punto de eliminar este cliente <br /> ¿Está seguro de
              eliminarlo?
            </AtTypographic>
          </>
        ),
        footer: (
          <>
            <AtButton
              variant="faded"
              onPress={onCloseModalDelete}
              className="bg-transparent border-none text-light-blue1"
            >
              Cancelar
            </AtButton>
            <AtButton
              onPress={handleDeleteClient}
              className="bg-light-blue4 text-light-neutral9"
              isLoading={loadingClientsDelete}
            >
              Eliminar
            </AtButton>
          </>
        ),
      },
    ],
    [loadingClientsDelete, handleDeleteClient, onCloseModalDelete],
  );

  const modalArchivedClient: Step[] = useMemo(
    () => [
      {
        id: "step_1",
        header: (
          <>
            <AtTypographic level="p" color="neutral1">
              {statusFilter === StatusEnum.ACTIVE ? "Archivar" : "Desarchivar"}{" "}
              Cliente
            </AtTypographic>
          </>
        ),
        body: (
          <>
            <AtTypographic level="span" color="neutral4">
              Está a punto de{" "}
              {statusFilter === StatusEnum.ACTIVE ? "archivar" : "desarchivar"}{" "}
              este cliente <br /> ¿Está seguro de{" "}
              {statusFilter === StatusEnum.ACTIVE
                ? "archivarlo"
                : "desarchivarlo"}{" "}
              ?
            </AtTypographic>
          </>
        ),
        footer: (
          <>
            <AtButton
              variant="faded"
              onPress={onCloseModalArchived}
              className="bg-transparent border-none text-light-blue1"
            >
              Cancelar
            </AtButton>
            <AtButton
              onPress={handleArchiveClient}
              className="bg-light-blue4 text-light-neutral9"
              isLoading={loadingClientsArchived}
            >
              {statusFilter === StatusEnum.ACTIVE ? "Archivar" : "Desarchivar"}{" "}
            </AtButton>
          </>
        ),
      },
    ],
    [
      statusFilter,
      loadingClientsArchived,
      handleArchiveClient,
      onCloseModalArchived,
    ],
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
              children: "Nuevo Cliente",
              color: "aqua4",
              variant: "solid",
              onClick: handleNewClientFlow.openModal,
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
            setSearchQueryBar(event.target.value)
          }
          value={searchQueryBar}
        />
      )}

      {/* Vista principal de clientes */}
      {!isSingle && (
        <div>
          {/* Tabs de filtro de clientes */}
          <TabsFilter
            elements={tabsSelectorClients}
            variant="bordered"
            onChangeTabs={(status) => setPersonFilter(status as PersonFilter)}
          />

          {/* Contenedor principal con tabs de estado */}
          <div className="flex flex-col gap-4 bg-light-neutral9 mt-4 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <TabsFilter
                elements={tabsSelectorClientsFilter}
                variant="underlined"
                onChangeTabs={(status) => setStatusFilter(status as Status)}
              />
              <InfoPage
                currentPage={currentPage}
                totalItems={totalItems || 0}
                totalPages={totalPage || 0}
              />
            </div>

            {/* Vista de tabla */}
            {modeList === "table" && (
              <MlTable
                isLoading={loadingClients}
                columns={tableColumns}
                data={tableData}
                pageSize={9}
                totalItems={totalItems || 0}
                totalPages={totalPage || 0}
                currentPage={currentPage}
                onPageChange={onPageChange}
                emptyContent={
                  <div className="flex flex-col justify-center items-center gap-4 h-80">
                    <AtTypographic level="p" color="neutral4">
                      Aún no tienes clientes.
                    </AtTypographic>
                    <button
                      type="button"
                      onClick={handleNewClientFlow.openModal}
                      className="font-semibold text-light-blue4 text-xs hover:underline"
                    >
                      ¿Quieres crear el primero?
                    </button>
                  </div>
                }
                className="min-h-80"
              />
            )}

            {/* Vista de tarjetas */}
            {modeList === "cards" && (
              //   <div className="flex flex-wrap gap-4">
              //     {/* Cards implementation */}
              //     {tableData.map((client, index) => (
              //       <div key={index} className="bg-white p-4 border rounded-lg">
              //         <h3 className="font-semibold">
              //           {client.name} {client.surename}
              //         </h3>
              //         <p className="text-gray-600 text-sm">{client.email}</p>
              //         <p className="text-gray-600 text-sm">
              //           {client.phone || "--"}
              //         </p>
              //       </div>
              //     ))}
              //   </div>
              <div></div>
            )}

            {/* Paginación */}
            {(totalPage || 0) > 1 && (
              <AtPagination
                pageSize={9}
                totalItems={totalItems || 0}
                currentPage={currentPage}
                onPageChange={onPageChange}
                totalPages={totalPage || 0}
              />
            )}
          </div>

          {/* Modal de nuevo cliente */}
          <ModalStep
            isOpen={isModalOpen}
            onClose={handleNewClientFlow.closeModal}
            steps={steps}
            currentStep={currentStep}
            setCurrentStep={setCurrentStep}
            title="Crear nuevo cliente"
            size="lg"
          >
            {/* Paso 1: Selección de tipo de cliente */}
            {currentStep === 0 && (
              <div className="h-52">
                <div>
                  <AtTypographic level="p" className="text-light-none8">
                    Nuevo cliente
                  </AtTypographic>
                  <AtTypographic level="span" color="neutral4">
                    Elige el tipo de cliente
                  </AtTypographic>
                </div>
                <RadioGroup
                  className="py-4 w-full"
                  value={selectedCard || ""}
                  onValueChange={setSelectedCard}
                >
                  <div className="gap-4 grid grid-cols-2">
                    <SelectedCardRadio
                      key={ClientRole.OWNER}
                      id={ClientRole.OWNER}
                      title="Propietario"
                      isSelected={selectedCard === ClientRole.OWNER}
                      onSelect={setSelectedCard}
                    />
                    <SelectedCardRadio
                      key={ClientRole.TENANT}
                      id={ClientRole.TENANT}
                      title="Inquilino"
                      isSelected={selectedCard === ClientRole.TENANT}
                      onSelect={setSelectedCard}
                    />
                    <SelectedCardRadio
                      key={ClientRole.LANDLORD}
                      id={ClientRole.LANDLORD}
                      title="Fiador"
                      isSelected={selectedCard === ClientRole.LANDLORD}
                      onSelect={setSelectedCard}
                    />
                    <SelectedCardRadio
                      key="obligado"
                      id="obligado"
                      title="Obligado solidario"
                      isSelected={selectedCard === "obligado"}
                      onSelect={setSelectedCard}
                    />
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Paso 2: Tipo de persona */}
            {currentStep === 1 && (
              <div className="flex flex-col flex-1 h-52">
                <div>
                  <AtTypographic level="p" className="text-light-none8">
                    Datos del cliente
                  </AtTypographic>
                  <AtTypographic level="span" color="neutral4">
                    Elige el tipo de persona
                  </AtTypographic>
                </div>
                <RadioGroup
                  className="py-4 w-full"
                  value={selectedCardPerson || ""}
                  onValueChange={setSelectedCardPerson}
                >
                  <div className="gap-4 grid grid-cols-2">
                    <SelectedCardRadio
                      key="FISIC"
                      id="FISIC"
                      title="Persona física"
                      description="Es una persona individual que tiene derechos y deberes, como cualquier ciudadano."
                      isSelected={selectedCardPerson === "FISIC"}
                      onSelect={setSelectedCardPerson}
                    />
                    <SelectedCardRadio
                      key="LEGAL"
                      id="LEGAL"
                      title="Persona moral"
                      description="Es una entidad legal que puede tener derechos y obligaciones."
                      isSelected={selectedCardPerson === "LEGAL"}
                      onSelect={setSelectedCardPerson}
                    />
                  </div>
                </RadioGroup>
              </div>
            )}

            {/* Botones del modal */}
            <div className="flex justify-end gap-2 py-2 w-full">
              {currentStep === 0 && (
                <>
                  <AtButton
                    variant="ghost"
                    color="blue4"
                    onPress={handleNewClientFlow.closeModal}
                    className="w-fit text-light-blue1"
                  >
                    Regresar
                  </AtButton>
                  <AtButton
                    variant="solid"
                    color="blue1"
                    onPress={handleNewClientFlow.nextStep}
                    className="bg-light-blue4 w-fit text-light-neutral9"
                  >
                    Continuar
                  </AtButton>
                </>
              )}
              {currentStep === 1 && (
                <>
                  <AtButton
                    variant="ghost"
                    color="blue4"
                    onPress={handleNewClientFlow.backStep}
                    className="w-fit text-light-blue1"
                  >
                    Regresar
                  </AtButton>
                  <AtButton
                    variant="solid"
                    color="blue4"
                    onPress={handleNewClientFlow.createClient}
                    className="bg-light-blue4 w-fit text-light-neutral9"
                  >
                    Crear carpeta
                  </AtButton>
                </>
              )}
            </div>
          </ModalStep>
        </div>
      )}

      {/* Vista de cliente individual */}
      {isSingle && !isCreate && (
        <NewClient
          tags={[selectedCardPerson, selectedCard]}
          onBack={() => setIsSingle(false)}
          setIsCreate={setIsCreate}
          refetch={handleRefetch}
        />
      )}

      {/* Vista de crear propiedad */}
      {isSingle && isCreate && (
        <CreateProperty onBack={() => setIsCreate(false)} owner={""} />
      )}

      {/* Modales de colaboradores */}
      <AddCollaboratorModal
        title="Remover colaborador"
        isOpen={removeCollaboratorModal}
        isLoading={loadingClientsColaborator}
        onClose={() => setRemoveCollaboratorModal(false)}
        handleAddCollaborator={handleRemoveCollaborator}
        collaborators={availableCollaboratorsForChange}
        setSelectedCollaborator={setSelectedCollaborator}
        setSearchQuery={setSearchQuery}
        selectedCollaborator={selectedCollaborator}
        type="remove"
      />

      <AddCollaboratorModal
        title="Asignar nuevo colaborador"
        isOpen={addCollaboratorModal}
        isLoading={loadingClientsColaborator}
        onClose={() => setAddCollaboratorModal(false)}
        handleAddCollaborator={handleAddCollaborator}
        collaborators={collaborators}
        setSelectedCollaborator={setSelectedCollaborator}
        setSearchQuery={setSearchQuery}
        selectedCollaborator={selectedCollaborator}
        type="add"
      />

      <AddCollaboratorModal
        title="Cambiar colaborador"
        isOpen={changeCollaboratorModal}
        isLoading={loadingClientsColaborator}
        onClose={() => setChangeCollaboratorModal(false)}
        handleAddCollaborator={handleChangeCollaborator}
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
        isOpen={isOpenModalDelete}
        onClose={onCloseModalDelete}
        fullSteps={modalDeleteClient}
        heightClass="max-h-[278px]"
        widthClass="max-w-[357px]"
      />
      <ModalCustom
        isOpen={isOpenModalArchived}
        onClose={onCloseModalArchived}
        fullSteps={modalArchivedClient}
        heightClass="max-h-[278px]"
        widthClass="max-w-[357px]"
      />
    </>
  );
}
