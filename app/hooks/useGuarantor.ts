import { useMutation } from "@apollo/client/index";
import {
  CREATE_FISIC_GUARANTOR,
  CREATE_MORAL_GUARANTOR,
  ADD_PUBLIC_FISIC_GUARANTOR,
  ADD_PUBLIC_MORAL_GUARANTOR,
  DELETE_GUARANTOR,
  UPDATE_GUARANTOR,
} from "~/api/guarantor/mutations";
import {
  AddFisicGuarantorVariables,
  AddMoralGuarantorVariables,
  AddPublicFisicGuarantorVariables,
  AddPublicMoralGuarantorVariables,
  CreateGuarantorResponse,
  DeleteGuarantorVariables,
  UpdateGuarantorVariables,
} from "~/api/guarantor/types";

/**
 * Hook básico para mutaciones de garantes
 *
 * Para un flujo completo con store integrado, usa useGuarantorFlow
 * @see ~/hooks/useGuarantorFlow
 */
export const useGuarantor = () => {
  const createFisicGuarantor = useMutation<
    CreateGuarantorResponse,
    AddFisicGuarantorVariables
  >(CREATE_FISIC_GUARANTOR);

  const createMoralGuarantor = useMutation<
    CreateGuarantorResponse,
    AddMoralGuarantorVariables
  >(CREATE_MORAL_GUARANTOR);

  const addPublicFisicGuarantor = useMutation<
    CreateGuarantorResponse,
    AddPublicFisicGuarantorVariables
  >(ADD_PUBLIC_FISIC_GUARANTOR);

  const addPublicMoralGuarantor = useMutation<
    CreateGuarantorResponse,
    AddPublicMoralGuarantorVariables
  >(ADD_PUBLIC_MORAL_GUARANTOR);

  const updateGuarantor = useMutation<
    CreateGuarantorResponse,
    UpdateGuarantorVariables
  >(UPDATE_GUARANTOR);

  const deleteGuarantor = useMutation<
    { deleteGuarantor: String },
    DeleteGuarantorVariables
  >(DELETE_GUARANTOR);

  return {
    createFisicGuarantor,
    createMoralGuarantor,
    addPublicFisicGuarantor,
    addPublicMoralGuarantor,
    updateGuarantor,
    deleteGuarantor,
  };
};
