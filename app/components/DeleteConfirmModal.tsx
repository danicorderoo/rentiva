import { Icon } from "@iconify/react";
import { AtButton, AtTypographic } from "~/lib/atomic";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  isDeleting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  title,
  message,
  isDeleting,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="z-50 fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
      <div className="bg-white mx-4 p-6 rounded-lg w-full max-w-md">
        <div className="flex items-center gap-3 mb-4">
          <AtTypographic level="h3" color="neutral1">{title}</AtTypographic>
        </div>
        <AtTypographic level="p" className="mb-6" color="neutral2">{message}</AtTypographic>
        <div className="flex justify-end gap-3">
          <AtButton
            variant="light"
            color="blue4"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancelar
          </AtButton>
          <AtButton
            variant="solid"
            color="blue4"
            onClick={onConfirm}
            disabled={isDeleting}
          >
            {isDeleting ? "Eliminando..." : "Eliminar"}
          </AtButton>
        </div>
      </div>
    </div>
  );
}
