import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { useProspectStore } from "~/store/ProspectStore";

export const useProspectPage = () => {
  const {
    isOpen: isOpenCreateProspect,
    onOpen: onOpenCreateProspect,
    onOpenChange: onOpenChangeCreateProspect,
    onClose: onCloseCreateProspect,
  } = useDisclosure();
  const {
    isOpen: isOpenModalSaveProspect,
    onOpen: onOpenModalSaveProspect,
    onOpenChange: onOpenChangeModalSaveProspect,
    onClose: onCloseModalSaveProspect,
  } = useDisclosure();
  const {
    isOpen: isOpenModalShareProspect,
    onOpen: onOpenModalShareProspect,
    onClose: onCloseModalShareProspect,
  } = useDisclosure();
  const {
    isOpen: isOpenModalCompleteDataProspect,
    onOpen: onOpenModalCompleteDataProspect,
    onClose: onCloseModalCompleteDataProspect,
  } = useDisclosure();

  const [stepControl, setStepControl] = useState(0);

  // Integrar con ProspectStore
  const {
    data: prospectData,
    setCurrentStep,
    setProspectType,
    resetForm,
  } = useProspectStore();

  const handleNextStep = () => {
    setStepControl((prev) => {
      const nextStep = prev + 1;
      return nextStep <= 1 ? nextStep : prev;
    });
  };

  const handleBackStep = () => {
    setStepControl((prev) => Math.max(0, prev - 1));
  };

  const handleCloseProspect = () => {
    onCloseCreateProspect();
    setStepControl(0);
    setCurrentStep(0);
  };

  return {
    // Modal controls
    isOpenCreateProspect,
    onOpenCreateProspect,
    onOpenChangeCreateProspect,
    onCloseCreateProspect: handleCloseProspect,
    // Modal de guardar pasos de creacion de prospectos
    isOpenModalSaveProspect,
    onOpenModalSaveProspect,
    onOpenChangeModalSaveProspect,
    onCloseModalSaveProspect,
    // Modal de compartir
    isOpenModalShareProspect,
    onOpenModalShareProspect,
    onCloseModalShareProspect,
    // Modal de enviar formulario de completa datos de clientes
    isOpenModalCompleteDataProspect,
    onOpenModalCompleteDataProspect,
    onCloseModalCompleteDataProspect,

    // Step controls
    handleNextStep,
    handleBackStep,
    stepControl,
    setStepControl,
    // Prospect store integration
    prospectData,
    resetProspectForm: resetForm,
  };
};
