import { gql } from "@apollo/client/index";

// Create Cotizacion Mutation
export const CREATE_COTIZACION_MUTATION = gql`
  mutation CreateCotizacion($data: createCotizacionInput!) {
    createCotizacion(data: $data)
  }
`;

// Update Cotizacion Mutation
export const UPDATE_COTIZACION_MUTATION = gql`
  mutation UpdateCotizacion($data: updateCotizacionInput!) {
    updateCotizacion(data: $data)
  }
`;

// Archive Cotizacion Mutation
export const ARCHIVE_COTIZACION_MUTATION = gql`
  mutation ArchiveCotizacion($input: ArchiveCotizacionInput!) {
    archiveCotizacion(input: $input)
  }
`;
export const CHANGE_STATUS_COTIZACION_MUTATION = gql`
  mutation ChangeStatusCotizacion(
    $changeStatusCotizacionId: ID!
    $status: Status!
  ) {
    changeStatusCotizacion(id: $changeStatusCotizacionId, status: $status)
  }
`;

// Delete Cotizacion Mutation
export const DELETE_COTIZACION_MUTATION = gql`
  mutation DeleteCotizacion($deleteCotizacionId: ID!) {
    deleteCotizacion(id: $deleteCotizacionId)
  }
`;

// Send Reminder Mutation
export const SEND_REMINDER_MUTATION = gql`
  mutation SendReminder($email: String!) {
    sendReminder(email: $email)
  }
`;

export const SEND_COTIZATION_MUTATION = gql`
  mutation SendCotizacion($input: SendReminderInput) {
    sendCotizacion(input: $input)
  }
`;
