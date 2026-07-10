import { useMutation, useQuery } from "@apollo/client/index";
import {
  CREATE_FISIC_PROSPECT,
  CREATE_MORAL_PROSPECT,
  CREATE_PUBLIC_FISIC_PROSPECT,
  CREATE_PUBLIC_MORAL_PROSPECT,
  GET_PROSPECT,
  DELETE_PROSPECT,
  UPDATE_PROSPECT,
  UPDATE_MORAL_PROSPECT,
} from "~/api/prospect/mutations";
import {
  CreateMoralProspectVariables,
  CreatePublicFisicProspectResponse,
  CreatePublicFisicProspectVariables,
  CreatePublicMoralProspectResponse,
  CreatePublicMoralProspectVariables,
  CreateProspectResponse,
  DeleteProspectResponse,
  DeleteProspectVariables,
  FisicProspectInput,
  GetProspectsResponse,
  GetProspectsVariables,
  UpdateProspectVariables,
  UpdateMoralProspectVariables,
} from "~/api/prospect/types";
import { useProspectStore } from "~/store/ProspectStore";
import { useCallback } from "react";

export const useProspect = () => {
  const {
    data,
    setLoading,
    setError,
    clearErrors,
    getFisicProspectData,
    getMoralProspectData,
  } = useProspectStore();

  const [createFisicProspectMutation] = useMutation<
    CreateProspectResponse,
    { data: FisicProspectInput }
  >(CREATE_FISIC_PROSPECT);

  const [createMoralProspectMutation] = useMutation<
    CreateProspectResponse,
    CreateMoralProspectVariables
  >(CREATE_MORAL_PROSPECT);

  const createPublicMoralProspect = useMutation<
    CreatePublicMoralProspectResponse,
    CreatePublicMoralProspectVariables
  >(CREATE_PUBLIC_MORAL_PROSPECT);

  const createPublicFisicProspect = useMutation<
    CreatePublicFisicProspectResponse,
    CreatePublicFisicProspectVariables
  >(CREATE_PUBLIC_FISIC_PROSPECT);

  const getProspect = useQuery<GetProspectsResponse, GetProspectsVariables>(
    GET_PROSPECT,
  );

  const deleteProspect = useMutation<
    DeleteProspectResponse,
    DeleteProspectVariables
  >(DELETE_PROSPECT);

  const [updateProspectMutation] = useMutation<
    CreateProspectResponse,
    UpdateProspectVariables
  >(UPDATE_PROSPECT);

  const [updateMoralProspectMutation] = useMutation<
    CreateProspectResponse,
    UpdateMoralProspectVariables
  >(UPDATE_MORAL_PROSPECT);

  const createFisicProspect = useCallback(async () => {
    try {
      setLoading(true);
      clearErrors();

      const fisicData = getFisicProspectData();

      const { data: response } = await createFisicProspectMutation({
        variables: { data: fisicData },
      });

      return response;
    } catch (error: any) {
      setError(
        "createFisicProspect",
        error.message || "Error al crear prospecto físico",
      );
      throw error;
    } finally {
      setLoading(false);
    }
  }, [
    createFisicProspectMutation,
    getFisicProspectData,
    setLoading,
    setError,
    clearErrors,
  ]);

  const createMoralProspect = useCallback(async () => {
    try {
      setLoading(true);
      clearErrors();

      const moralData = getMoralProspectData();

      const { data: response } = await createMoralProspectMutation({
        variables: { data: moralData },
      });

      return response;
    } catch (error: any) {
      setError(
        "createMoralProspect",
        error.message || "Error al crear prospecto moral",
      );
      throw error;
    } finally {
      setLoading(false);
    }
  }, [
    createMoralProspectMutation,
    getMoralProspectData,
    setLoading,
    setError,
    clearErrors,
  ]);

  // Función para crear prospecto basado en el tipo seleccionado
  const createProspect = useCallback(async () => {
    if (data.prospectType === "FISIC") {
      return await createFisicProspect();
    } else if (data.prospectType === "MORAL") {
      return await createMoralProspect();
    } else {
      throw new Error("Tipo de prospecto no seleccionado");
    }
  }, [data.prospectType, createFisicProspect, createMoralProspect]);

  return {
    createMoralProspect: [createMoralProspectMutation],
    createPublicMoralProspect,
    createPublicFisicProspect,
    createFisicProspect: [createFisicProspectMutation],
    getProspect,
    deleteProspect,
    createProspect,
    createFisicProspectWithStore: createFisicProspect,
    createMoralProspectWithStore: createMoralProspect,
    updateProspect: updateProspectMutation,
    updateMoralProspect: updateMoralProspectMutation,

    isLoading: data.isLoading,
    errors: data.errors,
    prospectType: data.prospectType,
  };
};
