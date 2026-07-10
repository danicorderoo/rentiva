import { useQuery, useMutation, useLazyQuery } from "@apollo/client/index";
import {
  CREATE_CLIENT,
  UPDATE_CLIENT,
  DELETE_CLIENT,
  ADD_COLLABORATOR,
  REMOVE_COLLABORATOR,
  CHANGE_STATUS,
  CHANGE_COLABORATOR_TO_CLIENT,
  UPDATE_LOG_IN_COLLABORATOR,
} from "~/api/client/mutations";
import {
  GET_FISIC_CLIENTS,
  GET_CURRENT_USER,
  GET_CLIENT_BY_ID,
  SEARCH_CLIENT,
} from "~/api/client/querys";
import {
  AddCollaboratorResponse,
  AddCollaboratorVariables,
  ChangeCollaboratorsClientResponse,
  ChangeCollaboratorsClientVariables,
  ChangeStatusClientResponse,
  ChangeStatusClientVariables,
  CreateClientResponse,
  CreateClientVariables,
  DeleteClientResponse,
  DeleteClientVariables,
  GetClientByIdResponse,
  GetClientByIdVariables,
  GetCurrentLoginUserResponse,
  GetFisicClientsResponse,
  GetFisicClientsVariables,
  RemoveCollaboratorResponse,
  RemoveCollaboratorVariables,
  SearchClientResponse,
  SearchClientVariables,
  UpdateClientResponse,
  UpdateClientVariables,
} from "~/api/client/types";
import { UpdateLogInCollaboratorVariables } from "~/api/collaborators/types";

export const useClient = () => {
  // Queries
  const getFisicClients = useLazyQuery<
    GetFisicClientsResponse,
    GetFisicClientsVariables
  >(GET_FISIC_CLIENTS);

  const getFisicClientById = useQuery<
    GetClientByIdResponse,
    GetClientByIdVariables
  >(GET_CLIENT_BY_ID);

  const getCurrentLoginUser =
    useQuery<GetCurrentLoginUserResponse>(GET_CURRENT_USER);

  // Mutations
  const createClient = useMutation<CreateClientResponse, CreateClientVariables>(
    CREATE_CLIENT,
  );

  const updateClient = useMutation<UpdateClientResponse, UpdateClientVariables>(
    UPDATE_CLIENT,
  );

  const updateLogInCollaborator = useMutation<
    { updateLogInCollaborator: string },
    UpdateLogInCollaboratorVariables
  >(UPDATE_LOG_IN_COLLABORATOR);

  const deleteClient = useMutation<DeleteClientResponse, DeleteClientVariables>(
    DELETE_CLIENT,
  );

  const addCollaborator = useMutation<
    AddCollaboratorResponse,
    AddCollaboratorVariables
  >(ADD_COLLABORATOR);

  const removeCollaborator = useMutation<
    RemoveCollaboratorResponse,
    RemoveCollaboratorVariables
  >(REMOVE_COLLABORATOR);

  const changeStatusClient = useMutation<
    ChangeStatusClientResponse,
    ChangeStatusClientVariables
  >(CHANGE_STATUS);

  const changeCollaboratorToClient = useMutation<
    ChangeCollaboratorsClientResponse,
    ChangeCollaboratorsClientVariables
  >(CHANGE_COLABORATOR_TO_CLIENT);

  const searchClient = useLazyQuery<
    SearchClientResponse,
    SearchClientVariables
  >(SEARCH_CLIENT);

  return {
    searchClient,
    getCurrentLoginUser,
    getFisicClients,
    createClient,
    updateClient,
    deleteClient,
    addCollaborator,
    removeCollaborator,
    changeStatusClient,
    changeCollaboratorToClient,
    updateLogInCollaborator,
    getFisicClientById,
  };
};
