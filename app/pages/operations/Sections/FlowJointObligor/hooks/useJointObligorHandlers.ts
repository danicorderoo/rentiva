import { useCallback } from "react";
import {
  useJointObligorStore,
  enumJointObligorType,
} from "~/store/JointObligorStore";
import { useJointObligor } from "~/hooks/useJointObligor";
import { useToast } from "~/hooks/useToast";

export const useJointObligorHandlers = () => {
  const {
    data,
    setFisicBasicData,
    setFisicWorkData,
    setFisicSpouse,
    setFisicReferences,
    setFisicOccupants,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
    setMoralRepresentatives,
    setMoralDocuments,
    setMoralReferences,
    getFisicJointObligorData,
    getMoralJointObligorData,
    setLoading,
    setError,
    clearErrors,
  } = useJointObligorStore();

  const { createFisicJointObligor, createMoralJointObligor } =
    useJointObligor();
  const { showToast } = useToast();

  // Handlers para obligado solidario físico
  const handleFisicBasicDataChange = useCallback(
    (formData: any) => {
      setFisicBasicData(formData);
      clearErrors();
    },
    [setFisicBasicData, clearErrors],
  );

  const handleFisicWorkDataChange = useCallback(
    (formData: any) => {
      setFisicWorkData(formData);
      clearErrors();
    },
    [setFisicWorkData, clearErrors],
  );

  const handleFisicSpouseChange = useCallback(
    (formData: any) => {
      setFisicSpouse(formData);
      clearErrors();
    },
    [setFisicSpouse, clearErrors],
  );

  const handleFisicReferencesChange = useCallback(
    (references: any[]) => {
      setFisicReferences(references);
      clearErrors();
    },
    [setFisicReferences, clearErrors],
  );

  const handleFisicOccupantsChange = useCallback(
    (numberOfOccupants: number, numberOfAdults: number) => {
      setFisicOccupants(numberOfOccupants, numberOfAdults);
      clearErrors();
    },
    [setFisicOccupants, clearErrors],
  );

  // Handlers para obligado solidario moral
  const handleMoralBasicDataChange = useCallback(
    (formData: any) => {
      setMoralBasicData(formData);
      clearErrors();
    },
    [setMoralBasicData, clearErrors],
  );

  const handleMoralPrimaryContactChange = useCallback(
    (formData: any) => {
      setMoralPrimaryContact(formData);
      clearErrors();
    },
    [setMoralPrimaryContact, clearErrors],
  );

  const handleMoralAddressChange = useCallback(
    (formData: any) => {
      setMoralAddress(formData);
      clearErrors();
    },
    [setMoralAddress, clearErrors],
  );

  const handleMoralRepresentativesChange = useCallback(
    (representatives: any[]) => {
      setMoralRepresentatives(representatives);
      clearErrors();
    },
    [setMoralRepresentatives, clearErrors],
  );

  const handleMoralDocumentsChange = useCallback(
    (formData: any) => {
      setMoralDocuments(formData);
      clearErrors();
    },
    [setMoralDocuments, clearErrors],
  );

  const handleMoralReferencesChange = useCallback(
    (references: any[]) => {
      setMoralReferences(references);
      clearErrors();
    },
    [setMoralReferences, clearErrors],
  );

  // Handler para envío del formulario
  const handleSubmit = useCallback(async () => {
    try {
      setLoading(true);
      clearErrors();

      if (data.jointObligorType === enumJointObligorType.FISIC) {
        const fisicData = getFisicJointObligorData();
        const [result] = await createFisicJointObligor({
          variables: { data: fisicData },
        });

        if (result.data?.addFisicObligadoSolidario) {
          showToast({
            type: "success",
            message: "Obligado solidario físico creado exitosamente",
          });
          return result.data.addFisicObligadoSolidario;
        }
      } else if (data.jointObligorType === enumJointObligorType.MORAL) {
        const moralData = getMoralJointObligorData();
        const [result] = await createMoralJointObligor({
          variables: { data: moralData },
        });

        if (result.data?.addMoralObligadoSolidario) {
          showToast({
            type: "success",
            message: "Obligado solidario moral creado exitosamente",
          });
          return result.data.addMoralObligadoSolidario;
        }
      }

      throw new Error("No se pudo crear el obligado solidario");
    } catch (error: any) {
      console.error("Error creating joint obligor:", error);

      const errorMessage =
        error.message || "Error al crear el obligado solidario";
      setError("submit", errorMessage);

      showToast({
        type: "error",
        message: errorMessage,
      });

      throw error;
    } finally {
      setLoading(false);
    }
  }, [
    data.jointObligorType,
    getFisicJointObligorData,
    getMoralJointObligorData,
    createFisicJointObligor,
    createMoralJointObligor,
    setLoading,
    setError,
    clearErrors,
    showToast,
  ]);

  // Validación de formulario
  const validateCurrentStep = useCallback(() => {
    clearErrors();

    if (data.jointObligorType === enumJointObligorType.FISIC) {
      const fisicData = getFisicJointObligorData();
      const firstItem = fisicData.obligadoSolidarioData?.[0];

      if (!firstItem?.basicData?.name) {
        setError("name", "El nombre es requerido");
        return false;
      }

      if (!firstItem?.basicData?.email) {
        setError("email", "El email es requerido");
        return false;
      }

      if (!firstItem?.basicData?.phone) {
        setError("phone", "El teléfono es requerido");
        return false;
      }
    } else if (data.jointObligorType === enumJointObligorType.MORAL) {
      const moralData = getMoralJointObligorData();
      const firstItem = moralData.obligadoSolidarioData?.[0];

      if (!firstItem?.basicData?.legalName) {
        setError("legalName", "La razón social es requerida");
        return false;
      }

      if (!firstItem?.primaryContact?.email) {
        setError("email", "El email del contacto es requerido");
        return false;
      }

      if (!firstItem?.primaryContact?.phone) {
        setError("phone", "El teléfono del contacto es requerido");
        return false;
      }
    }

    return true;
  }, [
    data.jointObligorType,
    getFisicJointObligorData,
    getMoralJointObligorData,
    setError,
    clearErrors,
  ]);

  return {
    // Estado
    isLoading: data.isLoading,
    errors: data.errors,
    jointObligorType: data.jointObligorType,

    // Handlers para físico
    handleFisicBasicDataChange,
    handleFisicWorkDataChange,
    handleFisicSpouseChange,
    handleFisicReferencesChange,
    handleFisicOccupantsChange,

    // Handlers para moral
    handleMoralBasicDataChange,
    handleMoralPrimaryContactChange,
    handleMoralAddressChange,
    handleMoralRepresentativesChange,
    handleMoralDocumentsChange,
    handleMoralReferencesChange,

    // Utilidades
    handleSubmit,
    validateCurrentStep,
  };
};
