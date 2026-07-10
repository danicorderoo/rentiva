import { useMutation } from "@apollo/client/index";
import {
  CREATE_FISIC_GUARANTOR,
  CREATE_MORAL_GUARANTOR,
  DELETE_GUARANTOR,
} from "~/api/guarantor/mutations";
import {
  AddFisicGuarantorVariables,
  AddMoralGuarantorVariables,
  CreateGuarantorResponse,
  DeleteGuarantorVariables,
  FiadorInput,
  MoralProspectGuarantorInput,
} from "~/api/guarantor/types";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useCallback } from "react";

export const useGuarantorFlow = () => {
  const {
    data,
    setLoading,
    setError,
    clearErrors,
    getFisicGuarantorData,
    getMoralGuarantorData,
  } = useGuarantorStore();

  const [createFisicGuarantorMutation] = useMutation<
    CreateGuarantorResponse,
    AddFisicGuarantorVariables
  >(CREATE_FISIC_GUARANTOR);

  const [createMoralGuarantorMutation] = useMutation<
    CreateGuarantorResponse,
    AddMoralGuarantorVariables
  >(CREATE_MORAL_GUARANTOR);

  const [deleteGuarantorMutation] = useMutation<
    { deleteGuarantor: String },
    DeleteGuarantorVariables
  >(DELETE_GUARANTOR);

  const createFisicGuarantor = useCallback(async () => {
    try {
      setLoading(true);
      clearErrors();

      const fisicData = getFisicGuarantorData();

      const { data: response } = await createFisicGuarantorMutation({
        variables: { data: fisicData },
      });

      return response;
    } catch (error: any) {
      setError(
        "createFisicGuarantor",
        error.message || "Error al crear garante físico",
      );
      throw error;
    } finally {
      setLoading(false);
    }
  }, [
    createFisicGuarantorMutation,
    getFisicGuarantorData,
    setLoading,
    setError,
    clearErrors,
  ]);

  const createMoralGuarantor = useCallback(async () => {
    try {
      setLoading(true);
      clearErrors();

      const moralData = getMoralGuarantorData();

      const { data: response } = await createMoralGuarantorMutation({
        variables: { data: moralData },
      });

      return response;
    } catch (error: any) {
      setError(
        "createMoralGuarantor",
        error.message || "Error al crear garante moral",
      );
      throw error;
    } finally {
      setLoading(false);
    }
  }, [
    createMoralGuarantorMutation,
    getMoralGuarantorData,
    setLoading,
    setError,
    clearErrors,
  ]);

  // Función para crear garante basado en el tipo seleccionado
  const createGuarantor = useCallback(async () => {
    if (data.guarantorType === "FISIC") {
      return await createFisicGuarantor();
    } else if (data.guarantorType === "MORAL") {
      return await createMoralGuarantor();
    } else {
      throw new Error("Tipo de garante no seleccionado");
    }
  }, [data.guarantorType, createFisicGuarantor, createMoralGuarantor]);

  const deleteGuarantor = useCallback(
    async (idProspect: string) => {
      try {
        setLoading(true);
        clearErrors();

        const { data: response } = await deleteGuarantorMutation({
          variables: { idProspect },
        });

        return response;
      } catch (error: any) {
        setError(
          "deleteGuarantor",
          error.message || "Error al eliminar garante",
        );
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [deleteGuarantorMutation, setLoading, setError, clearErrors],
  );

  return {
    // Mutations directas (para compatibilidad con useGuarantor)
    createFisicGuarantor: [createFisicGuarantorMutation],
    createMoralGuarantor: [createMoralGuarantorMutation],
    deleteGuarantor: [deleteGuarantorMutation],

    // Funciones con store integrado
    createGuarantor,
    createFisicGuarantorWithStore: createFisicGuarantor,
    createMoralGuarantorWithStore: createMoralGuarantor,
    deleteGuarantorWithStore: deleteGuarantor,

    // Estado del store
    isLoading: data.isLoading,
    errors: data.errors,
    guarantorType: data.guarantorType,
  };
};
