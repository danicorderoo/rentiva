import { useCallback } from "react";
import { useGuarantorStore } from "~/store/GuarantorStore";

export const useStepValidation = () => {
  const { data } = useGuarantorStore();

  const validateStep = useCallback(
    (step: number): boolean => {
      const { guarantorType, fisicGuarantor, moralGuarantor } = data;

      switch (step) {
        case 0:
          // Validar que se haya seleccionado un tipo de garante
          return !!guarantorType;

        case 1:
          // Validar datos básicos según el tipo
          if (guarantorType === "FISIC") {
            return !!(
              fisicGuarantor.basicData?.name &&
              fisicGuarantor.basicData?.surename &&
              fisicGuarantor.basicData?.email &&
              fisicGuarantor.idTransaction &&
              fisicGuarantor.idProspect
            );
          } else if (guarantorType === "MORAL") {
            return !!(
              moralGuarantor.basicData?.legalName &&
              moralGuarantor.primaryContact?.name &&
              moralGuarantor.primaryContact?.email &&
              moralGuarantor.transactionId &&
              moralGuarantor.idProspect
            );
          }
          return false;

        case 2:
          // Validar documentos (por ahora opcional)
          return true;

        case 3:
          // Validar referencias (por ahora opcional)
          return true;

        default:
          return false;
      }
    },
    [data],
  );

  const getStepErrors = useCallback(
    (step: number): string[] => {
      const errors: string[] = [];
      const { guarantorType, fisicGuarantor, moralGuarantor } = data;

      switch (step) {
        case 0:
          if (!guarantorType) {
            errors.push("Debe seleccionar un tipo de garante");
          }
          break;

        case 1:
          if (guarantorType === "FISIC") {
            if (!fisicGuarantor.basicData?.name) {
              errors.push("El nombre es requerido");
            }
            if (!fisicGuarantor.basicData?.surename) {
              errors.push("Los apellidos son requeridos");
            }
            if (!fisicGuarantor.basicData?.email) {
              errors.push("El email es requerido");
            }
            if (!fisicGuarantor.idTransaction) {
              errors.push("ID de transacción es requerido");
            }
            if (!fisicGuarantor.idProspect) {
              errors.push("ID de prospecto es requerido");
            }
          } else if (guarantorType === "MORAL") {
            if (!moralGuarantor.basicData?.legalName) {
              errors.push("La razón social es requerida");
            }
            if (!moralGuarantor.primaryContact?.name) {
              errors.push("El nombre del contacto principal es requerido");
            }
            if (!moralGuarantor.primaryContact?.email) {
              errors.push("El email del contacto principal es requerido");
            }
            if (!moralGuarantor.transactionId) {
              errors.push("ID de transacción es requerido");
            }
            if (!moralGuarantor.idProspect) {
              errors.push("ID de prospecto es requerido");
            }
          }
          break;
      }

      return errors;
    },
    [data],
  );

  return {
    validateStep,
    getStepErrors,
  };
};
