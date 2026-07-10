import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import { useJointObligorStore } from "~/store/JointObligorStore";

export const useJointObligorPage = () => {
  const {
    isOpen: isOpenCreateJointObligor,
    onOpen: onOpenCreateJointObligor,
    onOpenChange: onOpenChangeCreateJointObligor,
    onClose: onCloseCreateJointObligor,
  } = useDisclosure();
  const {
    isOpen: isOpenModalSaveJointObligor,
    onOpen: onOpenModalSaveJointObligor,
    onOpenChange: onOpenChangeModalSaveJointObligor,
    onClose: onCloseModalSaveJointObligor,
  } = useDisclosure();

  const [stepControl, setStepControl] = useState(0);

  // Integrar con JointObligorStore
  const {
    data: jointObligorData,
    setCurrentStep,
    setJointObligorType,
    resetForm,
  } = useJointObligorStore();

  const handleNextStep = () => {
    setStepControl((prev) => {
      const nextStep = prev + 1;
      return nextStep <= 1 ? nextStep : prev;
    });
  };

  const handleBackStep = () => {
    setStepControl((prev) => Math.max(0, prev - 1));
  };

  const handleCloseJointObligor = () => {
    onCloseCreateJointObligor();
    // Opcional: resetear el formulario al cerrar
    // resetForm();
    setStepControl(0);
    setCurrentStep(0);
  };

  return {
    // Modal controls
    isOpenCreateJointObligor,
    onOpenCreateJointObligor,
    onOpenChangeCreateJointObligor,
    onCloseCreateJointObligor: handleCloseJointObligor,
    // Modal de guardar pasos de creacion de obligado solidario
    isOpenModalSaveJointObligor,
    onOpenModalSaveJointObligor,
    onOpenChangeModalSaveJointObligor,
    onCloseModalSaveJointObligor,

    // Step controls
    handleNextStep,
    handleBackStep,
    stepControl,
    setStepControl,
    // JointObligor store integration
    jointObligorData,
    resetJointObligorForm: resetForm,
  };
};
