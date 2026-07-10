import React from "react";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { useProspect } from "~/hooks/useProspect";
import { useProspectStore } from "~/store/ProspectStore";
import { Spinner } from "@heroui/spinner";

interface ProspectSubmitButtonProps {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

const ProspectSubmitButton: React.FC<ProspectSubmitButtonProps> = ({
  onSuccess,
  onError,
}) => {
  const { data, isFormValid } = useProspectStore();
  const { createProspect, isLoading, errors } = useProspect();

  const handleSubmit = async () => {
    try {
      if (!isFormValid()) {
        onError?.("Por favor completa todos los campos requeridos");
        return;
      }

      const response = await createProspect();

      if (response?.id) {
        onSuccess?.();
      } else {
        onError?.("Error al crear el prospecto");
      }
    } catch (error: any) {
      onError?.(error.message || "Error inesperado");
    }
  };

  const getButtonText = () => {
    if (isLoading) return "";

    switch (data.prospectType) {
      case "FISIC":
        return "Crear Prospecto Físico";
      case "MORAL":
        return "Crear Prospecto Moral";
      default:
        return "Crear Prospecto";
    }
  };

  return (
    <div className="space-y-2">
      <AtButton
        variant="solid"
        onPress={handleSubmit}
        isDisabled={isLoading || !isFormValid()}
        className="bg-light-blue4 w-full text-light-neutral9"
      >
        {isLoading && <Spinner size="sm" color="current" />}
        {getButtonText()}
      </AtButton>

      {Object.keys(errors).length > 0 && (
        <div className="text-red-500 text-sm">
          {Object.values(errors).map((error, index) => (
            <AtTypographic level="p" key={index}>{error}</AtTypographic>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProspectSubmitButton;
