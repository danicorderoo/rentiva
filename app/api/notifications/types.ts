export enum NotificationStatus {
  UNREAD = "UNREAD",
  READ = "READ",
  ARCHIVED = "ARCHIVED",
}

export enum NotificationType {
  JURIDICAL_POLICY = "JURIDICAL_POLICY",
  INTELLIGENT_CONTRACT = "INTELLIGENT_CONTRACT",
  RPP_PROCEDURE = "RPP_PROCEDURE",
}

export enum NotificationLabel {
  INVESTIGATION = "INVESTIGATION",
  PENDING_PAYMENT = "PENDING_PAYMENT",
  COMPLETED = "COMPLETED",
}

export enum NotificationActionType {
  VIEW_FOLDER = "VIEW_FOLDER",
  MARK_AS_READ = "MARK_AS_READ",
  DOWNLOAD_DOCUMENT = "DOWNLOAD_DOCUMENT",
  START_PROCEDURE = "START_PROCEDURE",
}

export interface NotificationAction {
  label: string;
  type: NotificationActionType;
  url?: string | null;
}

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: NotificationType;
  labels: NotificationLabel[];
  actions: NotificationAction[];
  status: NotificationStatus;
  createdAgo?: string | null;
  readAgo?: string | null;
  readAt?: string | null;
  workSpaceID: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationInput {
  page: number;
  limit: number;
}

export interface PageInfo {
  totalItems: number;
  totalPages: number;
}

export interface NotificationsPagination {
  notifications: Notification[];
  pageInfo: PageInfo;
}

export interface GetNotificationsVariables {
  status?: NotificationStatus;
  pagination?: PaginationInput;
}

export interface GetNotificationsResponse {
  notifications: NotificationsPagination;
}

export interface MarkNotificationAsReadVariables {
  id: string[];
}

export interface MarkNotificationAsReadResponse {
  markNotificationAsRead: string;
}

export interface DeleteNotificationVariables {
  id: string;
}

export interface DeleteNotificationResponse {
  deleteNotification: string;
}

export interface ArchivedNotificationsVariables {
  ids: string[];
}

export interface ArchivedNotificationsResponse {
  archivedNotifications: string;
}
