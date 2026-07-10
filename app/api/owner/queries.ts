import { gql } from "@apollo/client/index";

export const GET_OWNERS = gql`
  query GetOwners($search: String) {
    getOwners(search: $search) {
      id
      name
      email
      phone
      status
      createdAt
    }
  }
`;

export const GET_OWNER_BY_ID = gql`
  query GetOwnerById($id: ID!) {
    getOwnerById(id: $id) {
      id
      name
      email
      phone
      status
      createdAt
    }
  }
`;

export const GET_PUBLIC_FORM_URL = gql`
  query GetPublicFormUrl($data: PublicFormInput!) {
    getPublicFormUrl(data: $data)
  }
`;

// Valida el token del formulario público (el parámetro del link) y devuelve los
// datos asociados, incluido el workspaceId requerido por createPublicFisicOwner.
export const VALIDATE_PUBLIC_FORM_TOKEN = gql`
  query ValidatePublicFormToken($token: String!) {
    validatePublicFormToken(token: $token) {
      typeOfProspect
      email
      clientId
      workspaceId
      personType
    }
  }
`;
