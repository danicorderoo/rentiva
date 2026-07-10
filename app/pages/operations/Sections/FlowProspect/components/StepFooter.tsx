import { AtButton } from "~/lib/atomic";
import React from "react";
import { Spinner } from "@heroui/spinner";

interface StepFooterProps {
  onBack: () => void;
  onNext: () => void;
  disabledBack?: boolean;
  disabledNext?: boolean;
  backTitle?: string;
  nextTitle?: string;
  loading?: boolean;
}

export const StepFooter: React.FC<StepFooterProps> = ({
  onBack,
  onNext,
  disabledNext = false,
  disabledBack = false,
  nextTitle,
  backTitle,
  loading,
}) => (
  <>
    <AtButton
      variant="ghost"
      onPress={() => onBack()}
      isDisabled={disabledBack}
      className="w-fit text-light-blue1 bg-light-neutral9"
    >
      {backTitle ? backTitle : "Regresar"}
    </AtButton>

    <AtButton
      variant="solid"
      onPress={onNext}
      isDisabled={disabledNext}
      className="w-fit bg-light-blue4 text-light-neutral9"
    >
      {loading ? <Spinner size="sm" color="current" /> : null}
      {nextTitle ? nextTitle : "Continuar"}
    </AtButton>
  </>
);
