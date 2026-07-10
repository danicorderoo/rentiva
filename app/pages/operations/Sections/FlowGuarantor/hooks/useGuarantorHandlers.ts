import { useCallback } from "react";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useGuarantorFlow } from "~/pages/operations/Sections/FlowGuarantor/hooks/useGuarantorFlow";
import { useToast } from "~/hooks";

export const useGuarantorHandlers = () => {
  const { data } = useGuarantorStore();
  const { createGuarantor, isLoading } = useGuarantorFlow();
  const { showToast } = useToast();

  const handleSubmitGuarantor = useCallback(async () => {
    try {
      const response = await createGuarantor();

      showToast({
        type: "success",
        title: "Garante creado",
        description:
          response?.message || "El garante se ha creado exitosamente",
      });

      return response;
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo crear el garante",
      });
      throw error;
    }
  }, [createGuarantor, showToast]);

  const validateCurrentStep = useCallback(
    (step: number): boolean => {
      const { guarantorType, fisicGuarantor, moralGuarantor } = data;

      switch (step) {
        case 0:
          return !!guarantorType;
        case 1:
          if (guarantorType === "FISIC") {
            return !!(
              fisicGuarantor.basicData?.name && fisicGuarantor.basicData?.email
            );
          } else if (guarantorType === "MORAL") {
            return !!(
              moralGuarantor.basicData?.legalName &&
              moralGuarantor.primaryContact?.email
            );
          }
          return false;
        case 2:
          // Validación de documentos (opcional por ahora)
          return true;
        case 3:
          // Validación de referencias (opcional por ahora)
          return true;
        default:
          return false;
      }
    },
    [data],
  );

  return {
    handleSubmitGuarantor,
    validateCurrentStep,
    isLoading,
  };
};
