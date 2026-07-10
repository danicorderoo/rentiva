import { gql } from "@apollo/client/index";

export const MARK_NOTIFICATION_AS_READ = gql`
  mutation MarkNotificationAsRead($id: [ID]!) {
    markNotificationAsRead(id: $id)
  }
`;

export const DELETE_NOTIFICATION = gql`
  mutation DeleteNotification($id: ID!) {
    deleteNotification(id: $id)
  }
`;

export const ARCHIVED_NOTIFICATIONS = gql`
  mutation ArchivedNotifications($ids: [ID!]) {
    archivedNotifications(ids: $ids)
  }
`;
