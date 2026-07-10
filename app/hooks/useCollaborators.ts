import { useMutation, useQuery } from "@apollo/client/index";
import {
  CREATE_COLLABORATOR,
  UPDATE_COLLABORATOR,
  UPDATE_LOGIN_COLLABORATOR,
  ADD_COLLABORATOR_TO_CLIENT,
  ADD_COLLABORATOR_TO_LEGAL_ENTITY,
  ADD_ADVISER_TO_COLABORATOR,
} from "~/api/collaborators/mutations";
import { GET_COLLABORATORS } from "~/api/collaborators/querys";
import {
  GetCollaboratorsResponse,
  CreateCollaboratorVariables,
  UpdateCollaboratorVariables,
  UpdateLogInCollaboratorVariables,
  GetCollaboratorsQueryVariables,
  AddCollaboratorResponse,
  AddCollaboratorVariables,
  AddCollaboratorToLegalEntityResponse,
  AddCollaboratorToLegalEntityVariables,
  AddAdviserToCollaboratorResponse,
  AddAdviserToCollaboratorInput,
} from "~/api/collaborators/types";

export const useCollaborators = () => {
  // Query para obtener colaboradores
  const getCollaborators = useQuery<
    GetCollaboratorsResponse,
    GetCollaboratorsQueryVariables
  >(GET_COLLABORATORS);

  // Mutaciones
  const addCollaboratorToClient = useMutation<
    AddCollaboratorResponse,
    AddCollaboratorVariables
  >(ADD_COLLABORATOR_TO_CLIENT);

  const addCollaboratorToLegalEntity = useMutation<
    AddCollaboratorToLegalEntityResponse,
    AddCollaboratorToLegalEntityVariables
  >(ADD_COLLABORATOR_TO_LEGAL_ENTITY);

  const createCollaborator = useMutation<
    { createCollaboratorByAdmin: string },
    CreateCollaboratorVariables
  >(CREATE_COLLABORATOR);

  const updateCollaborator = useMutation<
    { updateCollaborator: string },
    UpdateCollaboratorVariables
  >(UPDATE_COLLABORATOR);

  const updateLoginCollaborator = useMutation<
    { updateLogInCollaborator: string },
    UpdateLogInCollaboratorVariables
  >(UPDATE_LOGIN_COLLABORATOR);

  const addAdviserToClient = useMutation<
    AddAdviserToCollaboratorResponse,
    AddAdviserToCollaboratorInput
  >(ADD_ADVISER_TO_COLABORATOR);

  return {
    addAdviserToClient,
    getCollaborators,
    createCollaborator,
    updateCollaborator,
    updateLoginCollaborator,
    addCollaboratorToClient,
    addCollaboratorToLegalEntity,
  };
};
