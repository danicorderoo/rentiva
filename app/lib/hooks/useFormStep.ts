import React, { useMemo } from "react";
import { UseFormReturn } from "react-hook-form";

export interface UseFormStepProps {
  forms: UseFormReturn<any, any>[];
  onSubmit?: () => void;
}

export interface UseFormStepReturn {
  currentStep: number;
  /* currentForm: UseFormReturn; */
  isFirstStep: boolean;
  isLastStep: boolean;
  totalSteps: number;
  handleNext: () => void;
  handlePrevious: () => void;
  goToStep: (stepIndex: number) => void;
  resetSteps: () => void;
  forms: UseFormReturn<any, any>[];
  getValues: () => Record<string, any>;
  onSubmit?: () => void;
}

export const useFormStep = (props: UseFormStepProps): UseFormStepReturn => {
  const [currentStep, setCurrentStep] = React.useState(0);

  // Obtiene los métodos del formulario actual

  // Verifica si es el primer paso
  const isFirstStep = currentStep === 0;

  // Verifica si es el último paso
  const isLastStep = currentStep === props.forms.length - 1;

  // Total de pasos
  const totalSteps = props.forms.length;

  // Avanza al siguiente paso
  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep(currentStep + 1);
    }
  };

  // Retrocede al paso anterior
  const handlePrevious = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Cambia directamente a un paso específico
  const goToStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < totalSteps) {
      setCurrentStep(stepIndex);
    }
  };

  // Reinicia todos los pasos al inicio
  const resetSteps = () => {
    setCurrentStep(0);
  };

  const getValues = (): Record<string, any> => {
    return props.forms.reduce((acc, form) => {
      acc = { ...acc, ...form.getValues() };
      return acc;
    }, {});
  };

  return {
    currentStep,
    /* currentForm, */
    isFirstStep,
    isLastStep,
    totalSteps,
    handleNext,
    handlePrevious,
    goToStep,
    resetSteps,
    forms: props.forms,
    getValues,
    onSubmit: props.onSubmit,
  };
};
