import { AtButton, AtTypographic } from "~/lib/atomic";

interface RejectProspectModalProps {
  isOpen: boolean;
  prospectName: string;
  isRejecting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function RejectProspectModal({
  isOpen,
  prospectName,
  isRejecting,
  onConfirm,
  onCancel,
}: RejectProspectModalProps) {
  if (!isOpen) return null;

  return (
    <div className="z-50 fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
      <div className="bg-white mx-4 p-6 rounded-lg w-full max-w-md">
        <div className="flex justify-between items-start mb-4">
          <AtTypographic level="h3" color="neutral1">
            Rechazar prospecto
          </AtTypographic>
          <button
            type="button"
            onClick={onCancel}
            disabled={isRejecting}
            className="text-light-neutral3 hover:text-light-neutral1"
          >
            ✕
          </button>
        </div>

        <AtTypographic level="p" color="neutral2" className="mb-2">
          Está a punto de rechazar al prospecto "{prospectName}"
        </AtTypographic>

        <AtTypographic level="p" color="neutral2" className="mb-4">
          Esta acción lo eliminará de la lista y permitirá a los demás
          prospectos ser investigados.
        </AtTypographic>

        <AtTypographic level="p" color="neutral1" className="mb-6">
          ¿Desea continuar?
        </AtTypographic>

        <div className="flex justify-end gap-3">
          <AtButton
            variant="light"
            color="blue1"
            onClick={onCancel}
            disabled={isRejecting}
          >
            Cancelar
          </AtButton>
          <AtButton
            variant="solid"
            color="blue4"
            onClick={onConfirm}
            isLoading={isRejecting}
          >
            Rechazar prospecto
          </AtButton>
        </div>
      </div>
    </div>
  );
}
