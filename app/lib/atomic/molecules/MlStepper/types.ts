export interface Step {
  id: number;
  label: string;
}

export interface MlStepperProps {
  steps: Step[];
  activeStep: number;
  setStepControl: (val: number) => void;
  className?: string;
}
