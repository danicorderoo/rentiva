// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_FISIC_OBLIGADO_SOLIDARIO = gql`
  mutation AddFisicObligadoSolidario($data: ObligadoSolidario!) {
    addFisicObligadoSolidario(data: $data)
  }
`;

// Variante pública (formulario compartido con obligados solidarios persona
// física). Requiere workspaceId (obtenido al validar el token del link).
export const ADD_PUBLIC_FISIC_OBLIGADO_SOLIDARIO = gql`
  mutation AddPublicFisicObligadoSolidario($data: ObligadoSolidario!, $workspaceId: ID!) {
    addPublicFisicObligadoSolidario(data: $data, workspaceId: $workspaceId)
  }
`;

export const CREATE_MORAL_OBLIGADO_SOLIDARIO = gql`
  mutation AddMoralObligadoSolidario($data: MoralObligadoSolidario!) {
    addMoralObligadoSolidario(data: $data)
  }
`;

// Variante pública (formulario compartido con obligados solidarios persona
// moral). Requiere workspaceId (obtenido al validar el token del link).
export const ADD_PUBLIC_MORAL_OBLIGADO_SOLIDARIO = gql`
  mutation AddPublicMoralObligadoSolidario($data: MoralObligadoSolidario!, $workspaceId: ID!) {
    addPublicMoralObligadoSolidario(data: $data, workspaceId: $workspaceId)
  }
`;

export const UPDATE_FISIC_OBLIGADO_SOLIDARIO = gql`
  mutation UpdateFisicObligadoSolidario($data: UpdateFisicObligadoSolidario!) {
    updateFisicObligadoSolidario(data: $data)
  }
`;

export const UPDATE_MORAL_OBLIGADO_SOLIDARIO = gql`
  mutation UpdateMoralObligadoSolidario($data: UpdateMoralObligadoSolidario!) {
    updateMoralObligadoSolidario(data: $data)
  }
`;

export const DELETE_OBLIGADO_SOLIDARIO = gql`
  mutation DeleteObligadoSolidario($deleteObligadoSolidarioId: ID!) {
    deleteObligadoSolidario(id: $deleteObligadoSolidarioId)
  }
`;
