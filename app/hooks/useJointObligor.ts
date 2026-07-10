import { useMutation } from "@apollo/client/index";
import {
  CREATE_FISIC_OBLIGADO_SOLIDARIO,
  CREATE_MORAL_OBLIGADO_SOLIDARIO,
  ADD_PUBLIC_FISIC_OBLIGADO_SOLIDARIO,
  ADD_PUBLIC_MORAL_OBLIGADO_SOLIDARIO,
  UPDATE_FISIC_OBLIGADO_SOLIDARIO,
  UPDATE_MORAL_OBLIGADO_SOLIDARIO,
  DELETE_OBLIGADO_SOLIDARIO,
} from "~/api/obligadoSolidario/mutations";
import {
  AddFisicObligadoSolidarioVariables,
  AddMoralObligadoSolidarioVariables,
  AddPublicFisicObligadoSolidarioVariables,
  AddPublicMoralObligadoSolidarioVariables,
  UpdateFisicObligadoSolidarioVariables,
  UpdateMoralObligadoSolidarioVariables,
  DeleteObligadoSolidarioVariables,
} from "~/api/obligadoSolidario/types";

export const useJointObligor = () => {
  const createFisicJointObligor = useMutation<
    { addFisicObligadoSolidario: String },
    AddFisicObligadoSolidarioVariables
  >(CREATE_FISIC_OBLIGADO_SOLIDARIO);

  const createMoralJointObligor = useMutation<
    { addMoralObligadoSolidario: String },
    AddMoralObligadoSolidarioVariables
  >(CREATE_MORAL_OBLIGADO_SOLIDARIO);

  const addPublicFisicJointObligor = useMutation<
    { addPublicFisicObligadoSolidario: String },
    AddPublicFisicObligadoSolidarioVariables
  >(ADD_PUBLIC_FISIC_OBLIGADO_SOLIDARIO);

  const addPublicMoralJointObligor = useMutation<
    { addPublicMoralObligadoSolidario: String },
    AddPublicMoralObligadoSolidarioVariables
  >(ADD_PUBLIC_MORAL_OBLIGADO_SOLIDARIO);

  const updateFisicJointObligor = useMutation<
    { updateFisicObligadoSolidario: String },
    UpdateFisicObligadoSolidarioVariables
  >(UPDATE_FISIC_OBLIGADO_SOLIDARIO);

  const updateMoralJointObligor = useMutation<
    { updateMoralObligadoSolidario: String },
    UpdateMoralObligadoSolidarioVariables
  >(UPDATE_MORAL_OBLIGADO_SOLIDARIO);

  const deleteJointObligor = useMutation<
    { deleteObligadoSolidario: String },
    DeleteObligadoSolidarioVariables
  >(DELETE_OBLIGADO_SOLIDARIO);

  return {
    createFisicJointObligor,
    createMoralJointObligor,
    addPublicFisicJointObligor,
    addPublicMoralJointObligor,
    updateFisicJointObligor,
    updateMoralJointObligor,
    deleteJointObligor,
  };
};
