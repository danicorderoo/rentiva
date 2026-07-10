import { useLazyQuery, useMutation, useQuery } from "@apollo/client/index";

import {
  CHANGE_OWNER_STATUS,
  CREATE_FISIC_OWNER,
  CREATE_PUBLIC_FISIC_OWNER,
  CREATE_MORAL_OWNER,
  CREATE_PUBLIC_MORAL_OWNER,
  DELETE_OWNER,
  SEND_PUBLIC_FORM,
  UPDATE_OWNER,
} from "~/api/owner/mutations";

import {
  GET_OWNERS,
  GET_OWNER_BY_ID,
  GET_PUBLIC_FORM_URL,
} from "~/api/owner/queries";

import {
  CreateFisicOwnerResponse,
  CreateFisicOwnerVariables,
  CreatePublicFisicOwnerResponse,
  CreatePublicFisicOwnerVariables,
  CreateMoralOwnerResponse,
  CreateMoralOwnerVariables,
  CreatePublicMoralOwnerResponse,
  CreatePublicMoralOwnerVariables,
  DeleteOwnerResponse,
  DeleteOwnerVariables,
  GetOwnerByIdResponse,
  GetOwnerByIdVariables,
  GetOwnersResponse,
  GetOwnersVariables,
  GetPublicFormUrlResponse,
  GetPublicFormUrlVariables,
  SendPublicFormResponse,
  SendPublicFormVariables,
  UpdateOwnerResponse,
  UpdateOwnerVariables,
} from "~/api/owner/types";

export const useOwner = () => {
  const getOwners = useQuery<GetOwnersResponse, GetOwnersVariables>(GET_OWNERS);

  const getOwnerById = useQuery<GetOwnerByIdResponse, GetOwnerByIdVariables>(
    GET_OWNER_BY_ID,
  );

  const createFisicOwner = useMutation<
    CreateFisicOwnerResponse,
    CreateFisicOwnerVariables
  >(CREATE_FISIC_OWNER);

  const createPublicFisicOwner = useMutation<
    CreatePublicFisicOwnerResponse,
    CreatePublicFisicOwnerVariables
  >(CREATE_PUBLIC_FISIC_OWNER);

  const createMoralOwner = useMutation<
    CreateMoralOwnerResponse,
    CreateMoralOwnerVariables
  >(CREATE_MORAL_OWNER);

  const createPublicMoralOwner = useMutation<
    CreatePublicMoralOwnerResponse,
    CreatePublicMoralOwnerVariables
  >(CREATE_PUBLIC_MORAL_OWNER);

  const updateOwner = useMutation<UpdateOwnerResponse, UpdateOwnerVariables>(
    UPDATE_OWNER,
  );

  const deleteOwner = useMutation<DeleteOwnerResponse, DeleteOwnerVariables>(
    DELETE_OWNER,
  );

  const changeOwnerStatus = useMutation<
    CreateMoralOwnerResponse,
    CreateMoralOwnerVariables
  >(CHANGE_OWNER_STATUS);

  const getPublicFormUrl = useLazyQuery<
    GetPublicFormUrlResponse,
    GetPublicFormUrlVariables
  >(GET_PUBLIC_FORM_URL);

  const sendPublicForm = useMutation<
    SendPublicFormResponse,
    SendPublicFormVariables
  >(SEND_PUBLIC_FORM);

  /* ===================== API ===================== */

  return {
    getOwners,
    getOwnerById,
    createFisicOwner,
    createPublicFisicOwner,
    updateOwner,
    deleteOwner,
    changeOwnerStatus,
    createMoralOwner,
    createPublicMoralOwner,
    getPublicFormUrl,
    sendPublicForm,
  };
};
