// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_FISIC_GUARANTOR = gql`
  mutation AddFisicGuarantor($data: FiadorInput!) {
    addFisicGuarantor(data: $data) {
      message
      id
    }
  }
`;

// Variante pública (formulario compartido con garantes persona física).
// Requiere workspaceId (obtenido al validar el token del link).
export const ADD_PUBLIC_FISIC_GUARANTOR = gql`
  mutation AddPublicFisicGuarantor($data: FiadorInput!, $workspaceId: ID!) {
    addPublicFisicGuarantor(data: $data, workspaceId: $workspaceId) {
      message
      id
    }
  }
`;

export const CREATE_MORAL_GUARANTOR = gql`
  mutation AddMoralGuarantor($data: MoralProspectGuarantorInput!) {
    addMoralGuarantor(data: $data) {
      id
      message
    }
  }
`;

// Variante pública (formulario compartido con garantes persona moral).
// Requiere workspaceId (obtenido al validar el token del link).
export const ADD_PUBLIC_MORAL_GUARANTOR = gql`
  mutation AddPublicMoralGuarantor($data: MoralProspectGuarantorInput!, $workspaceId: ID!) {
    addPublicMoralGuarantor(data: $data, workspaceId: $workspaceId) {
      message
      id
    }
  }
`;
export const DELETE_GUARANTOR = gql`
  mutation DeleteGuarantor($idProspect: ID!) {
    deleteGuarantor(idProspect: $idProspect)
  }
`;

export const UPDATE_GUARANTOR = gql`
  mutation UpdateGuarantor($data: UpdateGuarantorInput!) {
    updateGuarantor(data: $data) {
      message
      id
    }
  }
`;
