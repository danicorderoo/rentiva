import { Link } from "@remix-run/react";
import { useState, useCallback } from "react";
import TabsFilter from "~/components/TabsFilter";
import { MlTable, AtCheckBox, AtPagination, AtTypographic } from "~/lib/atomic";
import { simpleTabs2 } from "../utils";
import { Icon } from "@iconify/react";
import { statusConfig } from "../@types";
import {
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
} from "@heroui/dropdown";
import { modeListEnum, TypeModeList } from "~/utils";
import {
  Notification,
  NotificationActionType,
  NotificationStatus,
} from "~/api/notifications/types";
import { Chip } from "@heroui/chip";
import { InfoPage } from "~/components";
import { useNotificationsDropdown } from "~/components/NotificationsDropdown/useNotificationsDropdown";
import { useNotifications } from "~/hooks/useNotifications";

interface NotificationsTableProps {
  onBulkMarkAsRead?: (ids: string[]) => void;
  onBulkArchive?: (ids: string[]) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  refetchNotifications?: () => void;
  // Datos pasados desde el layout
  currentNotifications?: Notification[];
  isLoading?: boolean;
  totalItems?: number;
  totalPages?: number;
  currentPage?: number;
  handleTabChange?: (status: NotificationStatus) => void;
  handlePageChange?: (page: number) => void;
  handleMarkAsRead?: (ids: string[]) => Promise<void>;
}

const NotificationsTable = ({
  onBulkMarkAsRead,
  onBulkArchive,
  selectedIds = [],
  onSelectionChange,
  refetchNotifications: externalRefetch,
  // Props de datos
  currentNotifications: externalNotifications,
  isLoading: externalIsLoading,
  totalItems: externalTotalItems,
  totalPages: externalTotalPages,
  currentPage: externalCurrentPage,
  handleTabChange: externalHandleTabChange,
  handlePageChange: externalHandlePageChange,
  handleMarkAsRead: externalHandleMarkAsRead,
}: NotificationsTableProps) => {
  const [modeList] = useState<TypeModeList>(modeListEnum.TABLE);
  const [localSelectedIds, setLocalSelectedIds] = useState<string[]>([]);

  // Usar selectedIds del prop o el estado local
  const currentSelectedIds =
    selectedIds.length > 0 ? selectedIds : localSelectedIds;
  const setSelectedIds = onSelectionChange || setLocalSelectedIds;

  // Hook para las mutaciones de notificaciones
  const { deleteNotification, archivedNotifications } = useNotifications();

  // Usar datos externos si están disponibles, sino usar hook local
  const useLocalHook = !externalNotifications;

  const localHookData = useNotificationsDropdown({
    initialStatus: NotificationStatus.READ,
    pageSize: 9,
    enablePagination: true,
  });

  // Seleccionar fuente de datos
  const currentNotifications =
    externalNotifications || localHookData.currentNotifications;
  const isLoading =
    externalIsLoading !== undefined
      ? externalIsLoading
      : localHookData.isLoading;
  const totalItems =
    externalTotalItems !== undefined
      ? externalTotalItems
      : localHookData.totalItems;
  const totalPages =
    externalTotalPages !== undefined
      ? externalTotalPages
      : localHookData.totalPages;
  const currentPage =
    externalCurrentPage !== undefined
      ? externalCurrentPage
      : localHookData.currentPage;
  const handleTabChange =
    externalHandleTabChange || localHookData.handleTabChange;
  const handlePageChange =
    externalHandlePageChange || localHookData.handlePageChange;
  const handleMarkAsRead =
    externalHandleMarkAsRead || localHookData.handleMarkAsRead;
  const refetchNotifications =
    externalRefetch || localHookData.refetchNotifications;

  const handleDelete = async (notificationId: string) => {
    try {
      await deleteNotification[0]({
        variables: {
          id: notificationId,
        },
      });
      // Refrescar la lista después de eliminar
      if (externalRefetch) {
        externalRefetch();
      } else {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  const handleArchive = async (notificationId: string) => {
    try {
      await archivedNotifications[0]({
        variables: {
          ids: [notificationId],
        },
      });
      // Refrescar la lista después de archivar
      if (externalRefetch) {
        externalRefetch();
      } else {
        refetchNotifications();
      }
    } catch (error) {
      console.error("Error archiving notification:", error);
    }
  };

  // Funciones de selección múltiple
  const handleSelectAll = useCallback(() => {
    if (currentSelectedIds.length === currentNotifications.length) {
      // Si todos están seleccionados, deseleccionar todos
      setSelectedIds([]);
    } else {
      // Seleccionar todos
      setSelectedIds(
        currentNotifications.map((notification) => notification._id),
      );
    }
  }, [currentSelectedIds.length, currentNotifications, setSelectedIds]);

  const handleSelectNotification = useCallback(
    (notificationId: string) => {
      const newIds = currentSelectedIds.includes(notificationId)
        ? currentSelectedIds.filter((id: string) => id !== notificationId)
        : [...currentSelectedIds, notificationId];
      setSelectedIds(newIds);
    },
    [currentSelectedIds, setSelectedIds],
  );

  // Funciones de acción masiva
  const handleBulkMarkAsRead = useCallback(async () => {
    if (currentSelectedIds.length === 0) return;

    if (onBulkMarkAsRead) {
      onBulkMarkAsRead(currentSelectedIds);
    } else {
      await handleMarkAsRead(currentSelectedIds);
    }
    setSelectedIds([]);
  }, [currentSelectedIds, onBulkMarkAsRead, handleMarkAsRead, setSelectedIds]);

  const handleBulkArchive = useCallback(async () => {
    if (currentSelectedIds.length === 0) return;

    if (onBulkArchive) {
      onBulkArchive(currentSelectedIds);
    } else {
      try {
        await archivedNotifications[0]({
          variables: {
            ids: currentSelectedIds,
          },
        });
        if (externalRefetch) {
          externalRefetch();
        } else {
          refetchNotifications();
        }
      } catch (error) {
        console.error("Error archiving notifications:", error);
      }
    }
    setSelectedIds([]);
  }, [
    currentSelectedIds,
    onBulkArchive,
    archivedNotifications,
    refetchNotifications,
    setSelectedIds,
  ]);

  const handleDropdownAction = async (
    actionKey: string,
    notificationId: string,
  ) => {
    switch (actionKey) {
      case "delete-notification":
        await handleDelete(notificationId);
        break;
      case "archive-notification":
        await handleArchive(notificationId);
        break;
      case "mark-as-read":
        await handleMarkAsRead([notificationId]);
        break;
      default:
        break;
    }
  };

  const actionComponents: Record<
    NotificationActionType,
    (action: any) => JSX.Element
  > = {
    VIEW_FOLDER: (action: any) => (
      <Link
        to={action.url}
        className="text-light-blue4 text-sm hover:underline"
      >
        Ver carpeta
      </Link>
    ),
    DOWNLOAD_DOCUMENT: (action: any) => (
      <a
        href={action.url}
        download
        className="text-light-blue4 text-sm hover:underline"
      >
        Descargar documento
      </a>
    ),
    MARK_AS_READ: () => (
      <AtTypographic level="span" color="neutral4">Marcar como leído</AtTypographic>
    ),
    START_PROCEDURE: (action: any) => (
      <Link
        to={action.url}
        className="text-light-blue4 text-sm hover:underline"
      >
        Iniciar procedimiento
      </Link>
    ),
  };

  const dataTable = [
    {
      key: "check" as keyof Notification,
      label: "Check",
      render: (item: Notification) => (
        <AtCheckBox
          isSelected={currentSelectedIds.includes(item._id)}
          onValueChange={() => handleSelectNotification(item._id)}
        />
      ),
      headerRender: () => (
        <AtCheckBox
          isSelected={
            currentSelectedIds.length === currentNotifications.length &&
            currentNotifications.length > 0
          }
          isIndeterminate={
            currentSelectedIds.length > 0 &&
            currentSelectedIds.length < currentNotifications.length
          }
          onValueChange={handleSelectAll}
        />
      ),
    },
    {
      key: "createdAgo" as keyof Notification,
      label: "createdAgo",
    },
    {
      key: "type" as keyof Notification,
      label: "Type",
      render: (data: Notification) => (
        <>
          {data.type === "JURIDICAL_POLICY" && (
            <AtTypographic level="p" color="blue4">Pólizas jurídicas</AtTypographic>
          )}
          {data.type === "INTELLIGENT_CONTRACT" && (
            <AtTypographic level="p" className="text-light-fbPurple1">
              Contratos inteligentes
            </AtTypographic>
          )}
          {data.type === "RPP_PROCEDURE" && (
            <AtTypographic level="p" className="text-light-fbOrage2">Trámites RPP</AtTypographic>
          )}
        </>
      ),
    },
    {
      key: "title" as keyof Notification,
      label: "Address",
      render: (data: Notification) => (
        <>
          <AtTypographic level="p">{data.title}</AtTypographic>
          <AtTypographic level="p">{data.message}</AtTypographic>
        </>
      ),
    },
    {
      key: "status" as keyof Notification,
      label: "Status",
      render: (item: Notification) => {
        return (
          <div className="flex flex-col gap-2">
            {item.labels.map((label, index) => {
              const config = statusConfig[label as keyof typeof statusConfig];
              return (
                <div key={`label-${index}`}>
                  <Chip
                    variant="solid"
                    className={`${config?.tailwindClass} flex items-center rounded-[4px] justify-center shadow-none border-none text-xs font-medium text-white w-full`}
                  >
                    {config?.label}
                  </Chip>
                </div>
              );
            })}
          </div>
        );
      },
    },
    {
      key: "actions" as keyof Notification,
      label: "View",
      render: (item: Notification) => {
        return (
          <div className="flex flex-col gap-2">
            {item.actions.map((action, index) => {
              return (
                <div key={`action-${index}`}>
                  {actionComponents[action.type](action)}
                </div>
              );
            })}
          </div>
        );
      },
    },
    {
      key: "id" as keyof Notification,
      label: "Editar",
      render: (item: Notification) => {
        return (
          <Dropdown>
            <DropdownTrigger className="cursor-pointer">
              <Icon
                icon="material-symbols:more-vert"
                width="28"
                height="28"
                className="text-light-neutral1"
              />
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Profile Actions"
              variant="flat"
              onAction={(key) => handleDropdownAction(key as string, item._id)}
            >
              <DropdownItem key="mark-as-read" showDivider>
                Marcar como leído
              </DropdownItem>

              <DropdownItem key="archive-notification">
                Archivar notificación
              </DropdownItem>
              <DropdownItem key="delete-notification">
                Eliminar notificación
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        );
      },
    },
  ];

  // Las funciones se pasan como props, no necesitamos exponerlas aquí

  return (
    <div className="flex flex-col justify-start gap-4 bg-light-neutral9 mt-4 p-4 rounded-lg w-full">
      <div className="flex justify-between items-center">
        <TabsFilter
          elements={simpleTabs2}
          variant="underlined"
          onChangeTabs={(status: string) => handleTabChange(status as any)}
        />
        <InfoPage
          currentPage={currentPage}
          totalItems={totalItems}
          totalPages={totalPages}
        />
      </div>
      {modeList === "table" && (
        <MlTable
          columns={dataTable}
          showHeader
          data={currentNotifications}
          pageSize={9}
          totalItems={totalItems}
          emptyContent={
            <div className="flex flex-col justify-center items-center gap-4 h-80">
              <AtTypographic level="p" color="neutral4">
                No tienes notificaciones nuevas.
              </AtTypographic>
            </div>
          }
          className="min-h-80"
          headerColor="neutral8"
          bodyColor="neutral9"
          isLoading={isLoading}
        />
      )}
      {modeList === "cards" && (
        <div className="flex flex-wrap gap-4">
          {/* {currentNotifications.map((item) => <OperationCard item={item} />)} */}
        </div>
      )}
      {totalPages > 1 && (
        <AtPagination
          pageSize={9}
          totalItems={totalItems}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          totalPages={totalPages}
        />
      )}
    </div>
  );
};

export default NotificationsTable;
