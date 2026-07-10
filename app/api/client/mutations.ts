// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_CLIENT = gql`
  mutation CreateClient($data: CreateClientInput!) {
    createClient(data: $data) {
      clientId
      message
    }
  }
`;

export const UPDATE_CLIENT = gql`
  mutation UpdateClient($data: UpdateClientInput!) {
    updateClient(data: $data)
  }
`;

export const UPDATE_LOG_IN_COLLABORATOR = gql`
  mutation UpdateLogInCollaborator($data: UpdateLogInCollaboratorInput!) {
    updateLogInCollaborator(data: $data)
  }
`;

export const DELETE_CLIENT = gql`
  mutation DeleteClientById($id: ID!) {
    deleteClientById(id: $id)
  }
`;

export const ADD_COLLABORATOR = gql`
  mutation AddCollaboratorToClient($id: ID!, $collaboratorId: ID!) {
    addCollaboratorToClient(id: $id, collaboratorId: $collaboratorId)
  }
`;

export const REMOVE_COLLABORATOR = gql`
  mutation RemoveCollaboratorFromClient($clientId: ID!, $collaboratorId: ID!) {
    removeCollaboratorFromClient(
      clientId: $clientId
      collaboratorId: $collaboratorId
    )
  }
`;

export const CHANGE_STATUS = gql`
  mutation ChangeStatusClient($idClient: ID!, $status: ClientStatus!) {
    changeStatusClient(idClient: $idClient, status: $status)
  }
`;

export const CHANGE_COLABORATOR_TO_CLIENT = gql`
  mutation ChangeCollaboratorToClient(
    $idClient: ID!
    $collaboratorId: ID!
    $newCollaboratorId: ID!
  ) {
    changeCollaboratorToClient(
      idClient: $idClient
      collaboratorId: $collaboratorId
      newCollaboratorId: $newCollaboratorId
    )
  }
`;
