import { useQuery, useMutation } from "@apollo/client/index";
import { CREATE_WORKSPACE, UPDATE_WORKSPACE } from "~/api/workspace/mutations";
import { GET_WORKSPACE } from "~/api/workspace/querys";
import {
  CreateWorkspaceResponse,
  CreateWorkspaceVariables,
  GetWorkspaceResponse,
  UpdateWorkspaceResponse,
  UpdateWorkspaceVariables,
} from "~/api/workspace/types";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";

export const useWorkspace = () => {
  const { getCurrentUser } = useFirebaseAuth();
  // Queries
  const getWorkspace = useQuery<GetWorkspaceResponse>(GET_WORKSPACE);

  // Mutations
  const createWorkspace = useMutation<
    CreateWorkspaceResponse,
    CreateWorkspaceVariables
  >(CREATE_WORKSPACE);

  const updateWorkspace = useMutation<
    UpdateWorkspaceResponse,
    UpdateWorkspaceVariables
  >(UPDATE_WORKSPACE, {
    onCompleted: async () => {
      await getCurrentUser()
    }
  });

  return {
    getWorkspace,
    createWorkspace,
    updateWorkspace,
  };
};
