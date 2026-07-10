// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_LEGAL_ENTITY = gql`
  mutation CreateLegalEntity($data: CreateLegalEntityInput!) {
    createLegalEntity(data: $data) {
      clientId
      message
    }
  }
`;

export const UPDATE_LEGAL_ENTITY = gql`
  mutation UpdateLegalEntity($data: UpdateLegalEntityInput!) {
    updateLegalEntity(data: $data)
  }
`;

export const DELETE_LEGAL_ENTITY = gql`
  mutation DeleteLegalEntity($id: ID!) {
    deleteLegalEntity(id: $id)
  }
`;

export const ADD_COLLABORATOR_TO_LEGAL_ENTITY = gql`
  mutation AddCollaboratorToLegalEntity($id: ID!, $collaboratorId: ID!) {
    addCollaboratorToLegalEntity(id: $id, collaboratorId: $collaboratorId)
  }
`;

export const REMOVE_COLLABORATOR_FROM_LEGAL_ENTITY = gql`
  mutation RemoveCollaboratorFromLegalEntity(
    $clientId: ID!
    $collaboratorId: ID!
  ) {
    removeCollaboratorFromLegalEntity(
      clientId: $clientId
      collaboratorId: $collaboratorId
    )
  }
`;

export const CHANGE_STATUS = gql`
  mutation ChangeStatusLegalEntity($idClient: ID!, $status: ClientStatus!) {
    changeStatusLegalEntity(idClient: $idClient, status: $status)
  }
`;

export const CHANGE_COLABORATOR_TO_LEGAL_ENTITY = gql`
  mutation ChangeCollaboratorToLegalEntity(
    $idClient: ID!
    $collaboratorId: ID!
    $newCollaboratorId: ID!
  ) {
    changeCollaboratorToLegalEntity(
      idClient: $idClient
      collaboratorId: $collaboratorId
      newCollaboratorId: $newCollaboratorId
    )
  }
`;
