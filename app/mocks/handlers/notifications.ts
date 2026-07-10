/* eslint-disable @typescript-eslint/no-explicit-any */
import { nowISO } from "../db";
import type { MockHandler } from "../registry";

export const notificationHandlers: Record<string, MockHandler> = {
  GetNotifications: (vars, { db }) => {
    let notifications = db.notifications;
    if (vars.status) {
      notifications = notifications.filter(
        (item: any) => item.status === vars.status,
      );
    }
    const page = vars.pagination?.page ?? 1;
    const limit = vars.pagination?.limit ?? 20;
    const start = (page - 1) * limit;
    return {
      notifications: notifications.slice(start, start + limit),
      pageInfo: {
        totalItems: notifications.length,
        totalPages: Math.max(1, Math.ceil(notifications.length / limit)),
      },
    };
  },

  MarkNotificationAsRead: (vars, { db }) => {
    const ids: string[] = Array.isArray(vars.id) ? vars.id : [vars.id];
    for (const notification of db.notifications) {
      if (ids.includes(notification._id)) {
        notification.status = "READ";
        notification.readAt = nowISO();
        notification.readAgo = "justo ahora";
      }
    }
    return { success: true, message: "Notificaciones leídas (demo)" };
  },

  DeleteNotification: (vars, { db }) => {
    const index = db.notifications.findIndex(
      (item: any) => item._id === vars.id,
    );
    if (index >= 0) db.notifications.splice(index, 1);
    return { success: true, message: "Notificación eliminada (demo)" };
  },

  ArchivedNotifications: (vars, { db }) => {
    const ids: string[] = vars.ids ?? [];
    for (const notification of db.notifications) {
      if (ids.includes(notification._id)) {
        notification.status = "ARCHIVED";
      }
    }
    return { success: true, message: "Notificaciones archivadas (demo)" };
  },
};
