import React from "react";
import { AtButton } from "~/lib/atomic/atoms";
import { useJointObligorHandlers } from "../hooks/useJointObligorHandlers";
import { useStepValidation } from "../hooks/useStepValidation";

interface JointObligorSubmitButtonProps {
  onSuccess?: (result: any) => void;
  onError?: (error: any) => void;
}

const JointObligorSubmitButton: React.FC<JointObligorSubmitButtonProps> = ({
  onSuccess,
  onError,
}) => {
  const { handleSubmit, isLoading } = useJointObligorHandlers();
  const { isFormComplete } = useStepValidation();

  const handleClick = async () => {
    try {
      const result = await handleSubmit();
      onSuccess?.(result);
    } catch (error) {
      onError?.(error);
    }
  };

  return (
    <AtButton
      variant="solid"
      color="primary"
      onClick={handleClick}
      disabled={!isFormComplete() || isLoading}
      loading={isLoading}
      className="w-full"
    >
      Crear Obligado Solidario
    </AtButton>
  );
};

export default JointObligorSubmitButton;
