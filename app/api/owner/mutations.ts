import { gql } from "@apollo/client/index";

export const CREATE_FISIC_OWNER = gql`
  mutation CreateFisicOwner($input: FisicOwnerInput!) {
    createFisicOwner(input: $input) {
      owner
      clientId
      message
    }
  }
`;

// Variante pública (formulario compartido con propietarios externos). Requiere
// workspaceId y se marca con isPublicForm en el input.
export const CREATE_PUBLIC_FISIC_OWNER = gql`
  mutation CreatePublicFisicOwner($input: FisicOwnerInput!, $workspaceId: ID!) {
    createPublicFisicOwner(input: $input, workspaceId: $workspaceId) {
      owner
      clientId
      message
    }
  }
`;

export const CREATE_MORAL_OWNER = gql`
  mutation CreateMoralOwner($input: OwnerMoral!) {
    createMoralOwner(input: $input) {
      owner
      clientId
      message
    }
  }
`;

// Variante pública (formulario compartido con propietarios persona moral).
// Requiere workspaceId, análoga a createPublicFisicOwner.
export const CREATE_PUBLIC_MORAL_OWNER = gql`
  mutation CreatePublicMoralOwner($input: OwnerMoral!, $workspaceId: ID!) {
    createPublicMoralOwner(input: $input, workspaceId: $workspaceId) {
      owner
      clientId
      message
    }
  }
`;

export const UPDATE_OWNER = gql`
  mutation UpdateOwner($id: ID!, $input: UpdateOwnerInput!) {
    updateOwner(id: $id, input: $input) {
      id
      name
      email
      phone
      status
      createdAt
    }
  }
`;

export const DELETE_OWNER = gql`
  mutation DeleteOwner($id: ID!) {
    deleteOwner(id: $id)
  }
`;

export const CHANGE_OWNER_STATUS = gql`
  mutation ChangeOwnerStatus($id: ID!, $status: String!) {
    changeOwnerStatus(id: $id, status: $status) {
      id
      status
    }
  }
`;

export const SEND_PUBLIC_FORM = gql`
  mutation SendPublicForm($data: PublicFormInput!) {
    sendPublicForm(data: $data)
  }
`;
