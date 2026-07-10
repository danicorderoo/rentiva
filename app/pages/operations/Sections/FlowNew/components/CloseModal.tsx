import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import React from "react";
import { AtButton, AtModal, AtTypographic } from "~/lib/atomic";

interface ModalConfirmCloseProps {
  isOpen: boolean;
  onCancel: () => void;
  onClose: () => void;
  onConfirm: (saveProgress: boolean) => void;
  title?: string;
  warningMessage?: string;
  description?: string;
  cancelText?: string;
  confirmText?: string;
  width?: string;
  maxWidth?: string;
}

const CloseModal: React.FC<ModalConfirmCloseProps> = ({
  isOpen,
  onCancel,
  onClose,
  onConfirm,
  title = "Cerrar la edición",
  warningMessage = "¿Está seguro que desea cerrar la edición?",
  description = "Tiene datos pendientes por completar que se perderán si no los guarda.",
  cancelText = "Cerrar",
  confirmText = "Guardar progreso",
  width = "361px",
  maxWidth = "500px",
}) => {
  return (
    <AtModal
      isOpen={isOpen}
      onOpenChange={onCancel}
      backdrop="blur"
      className={`w-full max-w-[${maxWidth}]`}
    >
      <ModalContent className={`w-[${width}]`}>
        <ModalHeader className="flex flex-col gap-1">
          <AtTypographic level="p">{title}</AtTypographic>
        </ModalHeader>
        <ModalBody className="flex flex-col gap-2">
          <AtTypographic level="p" color="neutral4">
            {warningMessage}
          </AtTypographic>
          <AtTypographic level="p" color="neutral4">
            {description}
          </AtTypographic>
        </ModalBody>
        <ModalFooter className="flex justify-end gap-2">
          <AtButton
            variant="ghost"
            onPress={() => onClose()}
            className="text-light-blue1"
          >
            {cancelText}
          </AtButton>
          <AtButton
            variant="solid"
            color="blue1"
            className="bg-light-blue4 text-light-neutral9"
            onPress={() => onConfirm(true)}
          >
            {confirmText}
          </AtButton>
        </ModalFooter>
      </ModalContent>
    </AtModal>
  );
};

export default CloseModal;
