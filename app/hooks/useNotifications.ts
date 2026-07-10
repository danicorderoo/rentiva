import { GET_NOTIFICATIONS } from "~/api/notifications/queries";
import { useMutation, useQuery } from "@apollo/client/index";

import {
  ARCHIVED_NOTIFICATIONS,
  DELETE_NOTIFICATION,
  MARK_NOTIFICATION_AS_READ,
} from "~/api/notifications/mutations";
import {
  ArchivedNotificationsResponse,
  ArchivedNotificationsVariables,
  DeleteNotificationResponse,
  DeleteNotificationVariables,
  GetNotificationsResponse,
  GetNotificationsVariables,
  MarkNotificationAsReadResponse,
  MarkNotificationAsReadVariables,
} from "~/api/notifications/types";

export const useNotifications = () => {
  const getNotifications = useQuery<
    GetNotificationsResponse,
    GetNotificationsVariables
  >(GET_NOTIFICATIONS);

  const markNotificationAsRead = useMutation<
    MarkNotificationAsReadResponse,
    MarkNotificationAsReadVariables
  >(MARK_NOTIFICATION_AS_READ);

  const deleteNotification = useMutation<
    DeleteNotificationResponse,
    DeleteNotificationVariables
  >(DELETE_NOTIFICATION);

  const archivedNotifications = useMutation<
    ArchivedNotificationsResponse,
    ArchivedNotificationsVariables
  >(ARCHIVED_NOTIFICATIONS);

  return {
    getNotifications,
    markNotificationAsRead,
    deleteNotification,
    archivedNotifications,
  };
};
