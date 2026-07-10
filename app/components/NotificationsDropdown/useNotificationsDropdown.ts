import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "@remix-run/react";
import { useNotifications } from "~/hooks/useNotifications";
import { useSettingsPage } from "~/pages/settings/useSettingsPage";
import { useNotificationsPause } from "~/hooks/useNotificationsPause";
import {
  GetNotificationsVariables,
  Notification,
  NotificationStatus,
} from "~/api/notifications/types";
import { NotificationActionType } from "./types";
import { useDisclosure } from "@heroui/modal";

interface UseNotificationsDropdownProps {
  initialStatus?: NotificationStatus;
  pageSize?: number;
  enablePagination?: boolean;
  initialPauseState?: boolean;
}

export const useNotificationsDropdown = ({
  initialStatus = NotificationStatus.UNREAD,
  pageSize = 9,
  enablePagination = false,
  initialPauseState = false,
}: UseNotificationsDropdownProps = {}) => {
  const navigate = useNavigate();
  const { workspace } = useSettingsPage();
  const { getNotifications, markNotificationAsRead } = useNotifications();
  const [selectedTab, setSelectedTab] =
    useState<NotificationStatus>(initialStatus);
  const [currentPage, setCurrentPage] = useState(1);
  const {
    isOpen: isOpenDeleteTransaction,
    onOpen: onOpenDeleteTransaction,
    onOpenChange: onOpenChangeDeleteTransaction,
    onClose: onCloseDeleteTransaction,
  } = useDisclosure();

  // Usar el hook de persistencia para el estado de pausa
  const { isNotificationsPaused, toggleNotificationsPause: togglePause } =
    useNotificationsPause(initialPauseState);

  // Variables para las consultas
  const notificationVariables: GetNotificationsVariables = useMemo(
    () => ({
      status: selectedTab,
      pagination: {
        page: currentPage,
        limit: pageSize,
      },
    }),
    [workspace?._id, selectedTab, currentPage, pageSize],
  );

  const {
    data: notificationsData,
    refetch: refetchNotifications,
    loading: isLoading,
  } = getNotifications;

  const refetchCurrentNotifications = useCallback(() => {
    refetchNotifications(notificationVariables);
  }, [refetchNotifications, notificationVariables]);

  // Refetch cuando cambian las variables
  useEffect(() => {
    refetchCurrentNotifications();
  }, [refetchCurrentNotifications]);

  // Refetch automático cada 3 minutos (solo si no están pausadas)
  useEffect(() => {
    if (isNotificationsPaused) {
      return; // No configurar el intervalo si están pausadas
    }
    const interval = setInterval(() => {
      refetchCurrentNotifications();
    }, 180000);

    return () => clearInterval(interval);
  }, [refetchCurrentNotifications, isNotificationsPaused]);

  // Reset page cuando cambia el tab
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTab]);

  const currentNotifications =
    notificationsData?.notifications?.notifications || [];
  const pageInfo = notificationsData?.notifications?.pageInfo;
  const totalItems = pageInfo?.totalItems || 0;
  const totalPages = pageInfo?.totalPages || 1;

  // Para el dropdown, mostrar siempre el conteo de notificaciones no leídas
  const unreadCount =
    selectedTab === NotificationStatus.UNREAD ? totalItems : 0;

  const handleNotificationClick = useCallback(
    (notification: Notification) => {
      navigate(`/notifications/${notification._id}`);
    },
    [navigate],
  );

  const handleMarkAsRead = useCallback(
    async (notificationId: string[]) => {
      try {
        await markNotificationAsRead[0]({
          variables: {
            id: [...notificationId],
          },
        });

        refetchCurrentNotifications();
      } catch (error) {
        console.error("Error marking notification as read:", error);
      }
    },
    [markNotificationAsRead, workspace?._id, refetchCurrentNotifications],
  );

  const handleNotificationAction = useCallback(
    (
      actionType: NotificationActionType,
      notification: Notification,
      actionUrl?: string | null,
      notificationsIds?: string[],
    ) => {
      switch (actionType) {
        case NotificationActionType.MARK_AS_READ:
          // Si se pasan notificationsIds específicos, usar esos
          // Si no, usar el ID de la notificación individual
          const idsToMarkAsRead = notificationsIds || [notification._id];
          handleMarkAsRead(idsToMarkAsRead);
          break;
        case NotificationActionType.VIEW_FOLDER:
          if (!actionUrl) return;
          navigate(actionUrl);
          break;

        case NotificationActionType.START_PROCEDURE:
          if (!actionUrl) return;
          navigate(actionUrl);
          break;

        case NotificationActionType.DOWNLOAD_DOCUMENT:
          if (!actionUrl) return;
          window.open(actionUrl, "_blank");
          break;

        default:
          console.warn(`Unhandled action type: ${actionType}`);
      }
    },
    [handleMarkAsRead, navigate],
  );

  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  const handleTabChange = useCallback((status: NotificationStatus) => {
    setSelectedTab(status);
  }, []);

  // Usar la función del hook de persistencia
  const toggleNotificationsPause = useCallback(() => {
    togglePause();
  }, [togglePause]);

  return {
    //Modal de eliminar
    isOpenDeleteTransaction,
    onOpenDeleteTransaction,
    onOpenChangeDeleteTransaction,
    onCloseDeleteTransaction,

    // Estado
    selectedTab,
    currentPage,
    currentNotifications,
    isLoading,
    isNotificationsPaused,

    // Información de paginación
    totalItems,
    totalPages,
    unreadCount,
    pageInfo,

    // Handlers
    handleNotificationClick,
    handleNotificationAction,
    handleMarkAsRead,
    handlePageChange,
    handleTabChange,
    setSelectedTab,
    toggleNotificationsPause,

    // Funciones de refetch
    refetchNotifications: refetchCurrentNotifications,
  };
};
