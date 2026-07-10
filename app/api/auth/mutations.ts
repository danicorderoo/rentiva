import { gql } from "@apollo/client/index";

export const REGISTER_USER_MUTATION = gql`
  mutation RegisterUser($data: RegisterUserInput!) {
    registerUser(data: $data)
  }
`;
export const VALIDATE_INVITATION_TOKEN = gql`
  mutation ValidateInvitationToken($token: String!) {
    validateInvitationToken(token: $token) {
      token
      metadata {
        email
        name
        surename
        role
        workspaceId
      }
    }
  }
`;

export const SEND_INVITATION_EMAIL = gql`
  mutation SendInvitationEmail($data: sendInviteEmailInput!) {
    sendInvitationEmail(data: $data)
  }
`;

export const SEND_CONFIRMATION_EMAIL = gql`
  mutation SendConfirmationEmail($email: String!) {
    sendConfirmationEmail(email: $email)
  }
`;

export const VALIDATE_CONFIRMATION_TOKEN = gql`
  mutation ValidateConfirmationToken($token: String!) {
    validateConfirmationToken(token: $token)
  }
`;
