import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { useGuarantorStore } from "~/store/GuarantorStore";

export const useGuarantorPage = () => {
  const {
    isOpen: isOpenCreateGuarantor,
    onOpen: onOpenCreateGuarantor,
    onOpenChange: onOpenChangeCreateGuarantor,
    onClose: onCloseCreateGuarantor,
  } = useDisclosure();
  const {
    isOpen: isOpenModalSaveGuarantor,
    onOpen: onOpenModalSaveGuarantor,
    onOpenChange: onOpenChangeModalSaveGuarantor,
    onClose: onCloseModalSaveGuarantor,
  } = useDisclosure();
  const {
    isOpen: isOpenModalShareGuarantor,
    onOpen: onOpenModalShareGuarantor,
    onClose: onCloseModalShareGuarantor,
  } = useDisclosure();
  const {
    isOpen: isOpenModalCompleteDataGuarantor,
    onOpen: onOpenModalCompleteDataGuarantor,
    onClose: onCloseModalCompleteDataGuarantor,
  } = useDisclosure();

  const [stepControl, setStepControl] = useState(0);

  // Integrar con GuarantorStore
  const {
    data: guarantorData,
    setCurrentStep,
    setGuarantorType,
    resetForm,
  } = useGuarantorStore();

  const handleNextStep = () => {
    setStepControl((prev) => {
      const nextStep = prev + 1;
      return nextStep <= 1 ? nextStep : prev;
    });
  };

  const handleBackStep = () => {
    setStepControl((prev) => Math.max(0, prev - 1));
  };

  const handleCloseGuarantor = () => {
    onCloseCreateGuarantor();
    // Opcional: resetear el formulario al cerrar
    // resetForm();
    setStepControl(0);
    setCurrentStep(0);
  };

  return {
    // Modal controls
    isOpenCreateGuarantor,
    onOpenCreateGuarantor,
    onOpenChangeCreateGuarantor,
    onCloseCreateGuarantor: handleCloseGuarantor,
    // Modal de guardar pasos de creacion de garantes
    isOpenModalSaveGuarantor,
    onOpenModalSaveGuarantor,
    onOpenChangeModalSaveGuarantor,
    onCloseModalSaveGuarantor,
    // Modal de compartir
    isOpenModalShareGuarantor,
    onOpenModalShareGuarantor,
    onCloseModalShareGuarantor,
    // Modal de enviar formulario de completa datos de garantes
    isOpenModalCompleteDataGuarantor,
    onOpenModalCompleteDataGuarantor,
    onCloseModalCompleteDataGuarantor,

    // Step controls
    handleNextStep,
    handleBackStep,
    stepControl,
    setStepControl,
    // Guarantor store integration
    guarantorData,
    resetGuarantorForm: resetForm,
  };
};
