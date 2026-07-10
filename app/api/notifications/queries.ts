import { gql } from "@apollo/client/index";

export const GET_NOTIFICATIONS = gql`
  query GetNotifications(
    $status: NotificationStatus
    $pagination: PaginationInput
  ) {
    notifications(status: $status, pagination: $pagination) {
      notifications {
        _id
        title
        message
        type
        labels
        status
        createdAgo
        readAgo
        readAt
        createdAt
        updatedAt
        workSpaceID
        actions {
          label
          type
          url
        }
      }
      pageInfo {
        totalItems
        totalPages
      }
    }
  }
`;
