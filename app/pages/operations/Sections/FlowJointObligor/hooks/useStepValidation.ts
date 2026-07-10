import { useCallback } from "react";
import {
  useJointObligorStore,
  enumJointObligorType,
} from "~/store/JointObligorStore";

export const useStepValidation = () => {
  const { data, getFisicJointObligorData, getMoralJointObligorData } =
    useJointObligorStore();

  const validateStep = useCallback(
    (stepIndex: number): boolean => {
      if (!data.jointObligorType) return false;

      switch (stepIndex) {
        case 0:
          // Paso de selección de tipo
          return data.jointObligorType !== null;

        case 1:
          // Paso de datos básicos
          if (data.jointObligorType === enumJointObligorType.FISIC) {
            const fisicData = getFisicJointObligorData();
            const firstItem = fisicData.obligadoSolidarioData?.[0];

            return !!(
              firstItem?.basicData?.name &&
              firstItem?.basicData?.surename &&
              firstItem?.basicData?.email &&
              firstItem?.basicData?.phone &&
              firstItem?.basicData?.nationality &&
              firstItem?.basicData?.typeOfId
            );
          } else {
            const moralData = getMoralJointObligorData();
            const firstItem = moralData.obligadoSolidarioData?.[0];

            return !!(
              firstItem?.basicData?.legalName &&
              firstItem?.basicData?.commercialName &&
              firstItem?.basicData?.rfc &&
              firstItem?.basicData?.giro &&
              firstItem?.primaryContact?.name &&
              firstItem?.primaryContact?.surename &&
              firstItem?.primaryContact?.email &&
              firstItem?.primaryContact?.phone
            );
          }

        case 2:
          // Paso de documentos
          return true; // Los documentos son opcionales en algunos casos

        case 3:
          // Paso de referencias
          if (data.jointObligorType === enumJointObligorType.FISIC) {
            const fisicData = getFisicJointObligorData();
            const firstItem = fisicData.obligadoSolidarioData?.[0];

            return !!(
              firstItem?.references &&
              firstItem.references.length >= 2 &&
              firstItem.references.every(
                (ref) => ref.name && ref.phone && ref.relation,
              )
            );
          } else {
            const moralData = getMoralJointObligorData();
            const firstItem = moralData.obligadoSolidarioData?.[0];

            return !!(
              firstItem?.references &&
              firstItem.references.length >= 2 &&
              firstItem.references.every(
                (ref) => ref.contactName && ref.phone && ref.email,
              )
            );
          }

        default:
          return false;
      }
    },
    [data.jointObligorType, getFisicJointObligorData, getMoralJointObligorData],
  );

  const getStepValidationErrors = useCallback(
    (stepIndex: number): string[] => {
      const errors: string[] = [];

      if (!data.jointObligorType) {
        errors.push("Debe seleccionar el tipo de obligado solidario");
        return errors;
      }

      switch (stepIndex) {
        case 1:
          if (data.jointObligorType === enumJointObligorType.FISIC) {
            const fisicData = getFisicJointObligorData();
            const firstItem = fisicData.obligadoSolidarioData?.[0];

            if (!firstItem?.basicData?.name)
              errors.push("El nombre es requerido");
            if (!firstItem?.basicData?.surename)
              errors.push("Los apellidos son requeridos");
            if (!firstItem?.basicData?.email)
              errors.push("El correo electrónico es requerido");
            if (!firstItem?.basicData?.phone)
              errors.push("El teléfono es requerido");
            if (!firstItem?.basicData?.nationality)
              errors.push("La nacionalidad es requerida");
            if (!firstItem?.basicData?.typeOfId)
              errors.push("El tipo de identificación es requerido");
          } else {
            const moralData = getMoralJointObligorData();
            const firstItem = moralData.obligadoSolidarioData?.[0];

            if (!firstItem?.basicData?.legalName)
              errors.push("La razón social es requerida");
            if (!firstItem?.basicData?.commercialName)
              errors.push("El nombre comercial es requerido");
            if (!firstItem?.basicData?.rfc) errors.push("El RFC es requerido");
            if (!firstItem?.basicData?.giro)
              errors.push("El giro de la empresa es requerido");
            if (!firstItem?.primaryContact?.name)
              errors.push("El nombre del contacto es requerido");
            if (!firstItem?.primaryContact?.surename)
              errors.push("Los apellidos del contacto son requeridos");
            if (!firstItem?.primaryContact?.email)
              errors.push("El correo del contacto es requerido");
            if (!firstItem?.primaryContact?.phone)
              errors.push("El teléfono del contacto es requerido");
          }
          break;

        case 3:
          if (data.jointObligorType === enumJointObligorType.FISIC) {
            const fisicData = getFisicJointObligorData();
            const firstItem = fisicData.obligadoSolidarioData?.[0];

            if (!firstItem?.references || firstItem.references.length < 2) {
              errors.push("Se requieren al menos 2 referencias personales");
            } else {
              firstItem.references.forEach((ref, index) => {
                if (!ref.name)
                  errors.push(
                    `El nombre de la referencia ${index + 1} es requerido`,
                  );
                if (!ref.phone)
                  errors.push(
                    `El teléfono de la referencia ${index + 1} es requerido`,
                  );
                if (!ref.relation)
                  errors.push(
                    `La relación con la referencia ${index + 1} es requerida`,
                  );
              });
            }
          } else {
            const moralData = getMoralJointObligorData();
            const firstItem = moralData.obligadoSolidarioData?.[0];

            if (!firstItem?.references || firstItem.references.length < 2) {
              errors.push("Se requieren al menos 2 referencias comerciales");
            } else {
              firstItem.references.forEach((ref, index) => {
                if (!ref.contactName)
                  errors.push(
                    `El nombre de contacto de la referencia ${
                      index + 1
                    } es requerido`,
                  );
                if (!ref.phone)
                  errors.push(
                    `El teléfono de la referencia ${index + 1} es requerido`,
                  );
                if (!ref.email)
                  errors.push(
                    `El correo de la referencia ${index + 1} es requerido`,
                  );
              });
            }
          }
          break;
      }

      return errors;
    },
    [data.jointObligorType, getFisicJointObligorData, getMoralJointObligorData],
  );

  const canProceedToNextStep = useCallback(
    (currentStep: number): boolean => {
      return validateStep(currentStep);
    },
    [validateStep],
  );

  const isFormComplete = useCallback((): boolean => {
    // Validar todos los pasos requeridos
    return validateStep(1) && validateStep(3); // Paso 2 (documentos) es opcional
  }, [validateStep]);

  return {
    validateStep,
    getStepValidationErrors,
    canProceedToNextStep,
    isFormComplete,
  };
};
