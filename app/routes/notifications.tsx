import { TmDashboard } from "~/lib/atomic/templates";
import { AtTypographic } from "~/lib/atomic";
import NotificationsTable from "~/pages/notifications/sections/NotificationsTable";
import { Button } from "@heroui/button";
import { Switch } from "@heroui/switch";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useNotificationsDropdown } from "~/components/NotificationsDropdown";
import { NotificationStatus } from "~/api/notifications/types";
import { useNotifications } from "~/hooks/useNotifications";
import { useState } from "react";

const NotificationsLayout = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const { archivedNotifications } = useNotifications();

  const {
    isNotificationsPaused,
    toggleNotificationsPause,
    handleMarkAsRead,
    refetchNotifications,
    selectedTab,
    currentPage,
    currentNotifications,
    isLoading,
    totalItems,
    totalPages,
    handleTabChange,
    handlePageChange,
  } = useNotificationsDropdown({
    initialStatus: NotificationStatus.READ,
    pageSize: 9,
    enablePagination: true,
  });

  const handleBulkMarkAsRead = async (ids: string[]) => {
    try {
      await handleMarkAsRead(ids);
      // Forzar refetch después de marcar como leído
      refetchNotifications();
      setSelectedIds([]);
    } catch (error) {
      // Error handling for marking notifications as read
    }
  };

  const handleBulkArchive = async (ids: string[]) => {
    try {
      await archivedNotifications[0]({
        variables: {
          ids: ids,
        },
      });
      // Forzar refetch después de archivar
      refetchNotifications();
      setSelectedIds([]);
    } catch (error) {
      // Error handling for archiving notifications
    }
  };

  return (
    <TmDashboard marginRight="w-[48px]">
      <div className="flex flex-col gap-4 p-6">
        <AtTypographic level="h3">Historial de notificaciones</AtTypographic>
        <div className="flex justify-between items-center">
          <div className="flex justify-center items-center gap-4">
            <Button
              variant="solid"
              size="md"
              className="bg-light-neutral9 font-semibold text-sm"
            >
              <Icon icon={"material-symbols:page-info-outline-rounded"} />
              Filtros
            </Button>
          </div>
          <div className="flex justify-center items-center gap-6">
            <div
              onClick={() => handleBulkMarkAsRead(selectedIds)}
              className={`font-semibold text-sm hover:underline truncate cursor-pointer ${
                selectedIds.length > 0
                  ? "text-light-blue1"
                  : "text-light-neutral4 cursor-not-allowed"
              }`}
            >
              Marcar como leído ({selectedIds.length})
            </div>
            <div
              onClick={() => handleBulkArchive(selectedIds)}
              className={`font-semibold text-sm hover:underline truncate cursor-pointer ${
                selectedIds.length > 0
                  ? "text-light-blue1"
                  : "text-light-neutral4 cursor-not-allowed"
              }`}
            >
              Archivar ({selectedIds.length})
            </div>

            <div className="flex justify-center items-center gap-4 ml-10">
              <Switch
                size="sm"
                color="primary"
                isSelected={!isNotificationsPaused}
                onValueChange={toggleNotificationsPause}
              />
              <AtTypographic level="p" color="blue1">
                {isNotificationsPaused
                  ? "Notificaciones pausadas"
                  : "Pausar notificaciones"}
              </AtTypographic>
            </div>
          </div>
        </div>
        <NotificationsTable
          selectedIds={selectedIds}
          onSelectionChange={setSelectedIds}
          onBulkMarkAsRead={handleBulkMarkAsRead}
          onBulkArchive={handleBulkArchive}
          refetchNotifications={refetchNotifications}
          currentNotifications={currentNotifications}
          isLoading={isLoading}
          totalItems={totalItems}
          totalPages={totalPages}
          currentPage={currentPage}
          handleTabChange={handleTabChange}
          handlePageChange={handlePageChange}
          handleMarkAsRead={handleMarkAsRead}
        />
      </div>
    </TmDashboard>
  );
};

export default NotificationsLayout;
