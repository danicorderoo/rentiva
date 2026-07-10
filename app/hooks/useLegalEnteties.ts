import { useQuery, useMutation, useLazyQuery } from "@apollo/client/index";
import {
  CREATE_LEGAL_ENTITY,
  UPDATE_LEGAL_ENTITY,
  DELETE_LEGAL_ENTITY,
  ADD_COLLABORATOR_TO_LEGAL_ENTITY,
  REMOVE_COLLABORATOR_FROM_LEGAL_ENTITY,
  CHANGE_STATUS,
  CHANGE_COLABORATOR_TO_LEGAL_ENTITY,
} from "~/api/legalEntity/mutations";
import {
  GET_LEGAL_ENTITIES,
  GET_LEGAL_ENTITY,
  SEARCH_LEGAL_ENTITY,
} from "~/api/legalEntity/querys";
import {
  AddCollaboratorToLegalEntityResponse,
  AddCollaboratorToLegalEntityVariables,
  ChangeCollaboratorsLegalEntityResponse,
  ChangeCollaboratorsLegalEntityVariables,
  ChangeStatusLegalEntityResponse,
  ChangeStatusLegalEntityVariables,
  CreateLegalEntityResponse,
  CreateLegalEntityVariables,
  DeleteLegalEntityResponse,
  DeleteLegalEntityVariables,
  GetLegalEntitiesResponse,
  GetLegalEntitiesVariables,
  GetLegalEntityResponse,
  GetLegalEntityVariables,
  RemoveCollaboratorFromLegalEntityResponse,
  RemoveCollaboratorFromLegalEntityVariables,
  UpdateLegalEntityResponse,
  UpdateLegalEntityVariables,
  SearchLegalEntityResponse,
  SearchLegalEntityVariables,
} from "~/api/legalEntity/types";

export const useLegalEntity = (): {
  getLegalEntities: ReturnType<
    typeof useQuery<GetLegalEntitiesResponse, GetLegalEntitiesVariables>
  >;
  getLegalEntity: ReturnType<
    typeof useQuery<GetLegalEntityResponse, GetLegalEntityVariables>
  >;
  searchLegalEntity: ReturnType<
    typeof useLazyQuery<SearchLegalEntityResponse, SearchLegalEntityVariables>
  >;
  createLegalEntity: ReturnType<
    typeof useMutation<CreateLegalEntityResponse, CreateLegalEntityVariables>
  >;
  updateLegalEntity: ReturnType<
    typeof useMutation<UpdateLegalEntityResponse, UpdateLegalEntityVariables>
  >;
  deleteLegalEntity: ReturnType<
    typeof useMutation<DeleteLegalEntityResponse, DeleteLegalEntityVariables>
  >;
  addCollaboratorToLegalEntity: ReturnType<
    typeof useMutation<
      AddCollaboratorToLegalEntityResponse,
      AddCollaboratorToLegalEntityVariables
    >
  >;
  removeCollaboratorFromLegalEntity: ReturnType<
    typeof useMutation<
      RemoveCollaboratorFromLegalEntityResponse,
      RemoveCollaboratorFromLegalEntityVariables
    >
  >;
  changeStatusLegalEntity: ReturnType<
    typeof useMutation<
      ChangeStatusLegalEntityResponse,
      ChangeStatusLegalEntityVariables
    >
  >;
  changeCollaboratorToLegalEntity: ReturnType<
    typeof useMutation<
      ChangeCollaboratorsLegalEntityResponse,
      ChangeCollaboratorsLegalEntityVariables
    >
  >;
} => {
  // Queries
  const getLegalEntities = useQuery<
    GetLegalEntitiesResponse,
    GetLegalEntitiesVariables
  >(GET_LEGAL_ENTITIES);

  const getLegalEntity = useQuery<
    GetLegalEntityResponse,
    GetLegalEntityVariables
  >(GET_LEGAL_ENTITY);

  const searchLegalEntity = useLazyQuery<
    SearchLegalEntityResponse,
    SearchLegalEntityVariables
  >(SEARCH_LEGAL_ENTITY);

  // Mutations
  const createLegalEntity = useMutation<
    CreateLegalEntityResponse,
    CreateLegalEntityVariables
  >(CREATE_LEGAL_ENTITY);

  const updateLegalEntity = useMutation<
    UpdateLegalEntityResponse,
    UpdateLegalEntityVariables
  >(UPDATE_LEGAL_ENTITY);

  const deleteLegalEntity = useMutation<
    DeleteLegalEntityResponse,
    DeleteLegalEntityVariables
  >(DELETE_LEGAL_ENTITY);

  const addCollaboratorToLegalEntity = useMutation<
    AddCollaboratorToLegalEntityResponse,
    AddCollaboratorToLegalEntityVariables
  >(ADD_COLLABORATOR_TO_LEGAL_ENTITY);

  const removeCollaboratorFromLegalEntity = useMutation<
    RemoveCollaboratorFromLegalEntityResponse,
    RemoveCollaboratorFromLegalEntityVariables
  >(REMOVE_COLLABORATOR_FROM_LEGAL_ENTITY);

  const changeStatusLegalEntity = useMutation<
    ChangeStatusLegalEntityResponse,
    ChangeStatusLegalEntityVariables
  >(CHANGE_STATUS);

  const changeCollaboratorToLegalEntity = useMutation<
    ChangeCollaboratorsLegalEntityResponse,
    ChangeCollaboratorsLegalEntityVariables
  >(CHANGE_COLABORATOR_TO_LEGAL_ENTITY);

  return {
    getLegalEntities,
    getLegalEntity,
    createLegalEntity,
    updateLegalEntity,
    deleteLegalEntity,
    addCollaboratorToLegalEntity,
    removeCollaboratorFromLegalEntity,
    changeStatusLegalEntity,
    changeCollaboratorToLegalEntity,
    searchLegalEntity,
  };
};
