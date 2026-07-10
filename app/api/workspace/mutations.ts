// mutations.ts
import { gql } from "@apollo/client/index";

export const CREATE_WORKSPACE = gql`
  mutation CreateWorkspace($data: WorkspaceInput!) {
    createWorkspace(data: $data) {
      message
      workspaceId
    }
  }
`;

export const UPDATE_WORKSPACE = gql`
  mutation UpdateWorkspace($data: updateWorkspaceInput!) {
    updateWorkspace(data: $data)
  }
`;
