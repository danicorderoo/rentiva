import React from "react";

import { useGuarantorHandlers } from "../hooks/useGuarantorHandlers";
import { Button } from "@heroui/button";

interface GuarantorSubmitButtonProps {
  onSuccess?: () => void;
  onError?: (error: any) => void;
  disabled?: boolean;
  children?: React.ReactNode;
}

const GuarantorSubmitButton: React.FC<GuarantorSubmitButtonProps> = ({
  onSuccess,
  onError,
  disabled = false,
  children = "Crear Garante",
}) => {
  const { handleSubmitGuarantor, isLoading } = useGuarantorHandlers();

  const handleClick = async () => {
    try {
      const result = await handleSubmitGuarantor();
      if (onSuccess) {
        onSuccess();
      }
    } catch (error) {
      if (onError) {
        onError(error);
      }
    }
  };

  return (
    <Button
      color="primary"
      onPress={handleClick}
      isLoading={isLoading}
      isDisabled={disabled || isLoading}
    >
      {children}
    </Button>
  );
};

export default GuarantorSubmitButton;
