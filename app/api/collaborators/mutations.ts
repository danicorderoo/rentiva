// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_COLLABORATOR = gql`
  mutation CreateCollaboratorByAdmin($data: CreateCollaboratorByAdminInput!) {
    createCollaboratorByAdmin(data: $data)
  }
`;

export const UPDATE_COLLABORATOR = gql`
  mutation UpdateCollaborator($data: UpdateCollaboratorInput!) {
    updateCollaborator(data: $data)
  }
`;

export const UPDATE_LOGIN_COLLABORATOR = gql`
  mutation UpdateLogInCollaborator($data: UpdateLogInCollaboratorInput!) {
    updateLogInCollaborator(data: $data)
  }
`;

export const ADD_COLLABORATOR_TO_CLIENT = gql`
  mutation AddCollaboratorToClient(
    $addCollaboratorToClientId: ID!
    $collaboratorId: ID!
  ) {
    addCollaboratorToClient(
      id: $addCollaboratorToClientId
      collaboratorId: $collaboratorId
    )
  }
`;

export const ADD_COLLABORATOR_TO_LEGAL_ENTITY = gql`
  mutation AddCollaboratorToLegalEntity(
    $addCollaboratorToLegalEntityId: ID!
    $collaboratorId: ID!
  ) {
    addCollaboratorToLegalEntity(
      id: $addCollaboratorToLegalEntityId
      collaboratorId: $collaboratorId
    )
  }
`;

export const ADD_ADVISER_TO_COLABORATOR = gql`
  mutation AssignAdviser($data: AddAdviserToCollaboratorInput!) {
    assignAdviser(data: $data)
  }
`;
