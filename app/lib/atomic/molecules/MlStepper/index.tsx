import React from "react";
import { Icon } from "@iconify/react";
import { MlStepperProps } from "./types";
export * from "./types";

const MlStepper: React.FC<MlStepperProps> = ({
  steps,
  activeStep,
  setStepControl,
  className,
}) => {
  return (
    <div
      className={`flex w-full items-center pb-12 max-w-4xl mx-auto ${className}`}
    >
      {steps.map((step, index) => {
        const isCompleted = index < activeStep;
        const isActive = index === activeStep;

        return (
          <React.Fragment key={step.id}>
            {/* Step */}
            <div className="relative flex flex-col items-center shrink-0">
              {/* Círculo */}
              <div className="relative">
                {isActive && (
                  <div className="absolute inset-0 bg-light-green2 opacity-40 rounded-full animate-ping" />
                )}
                <div
                  className={`relative flex items-center justify-center size-8 rounded-full border-2 transition-all duration-500
                    ${
                      isCompleted
                        ? "bg-light-green2 border-light-neutral9 text-light-neutral9"
                        : isActive
                        ? "bg-light-fbGreen3 border-light-neutral9 text-light-green1"
                        : "bg-light-neutral6 border-light-neutral6 text-light-neutral4"
                    }`}
                >
                  {isCompleted && (
                    <Icon icon="mdi:check-bold" className="text-sm" />
                  )}
                </div>
              </div>

              {/* Label — absolute para no afectar altura del stepper */}
              <span
                className={`absolute top-full mt-1 text-[10px] xl:text-xs font-semibold text-center leading-tight w-[56px] xl:w-[80px] transition-colors
                  ${
                    isCompleted
                      ? "text-light-neutral1"
                      : isActive
                      ? "text-light-green1"
                      : "text-light-neutral4"
                  }`}
              >
                {step.label}
              </span>
            </div>

            {/* Línea entre pasos — pegada al círculo */}
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-[2px] transition-all duration-300
                  ${isCompleted ? "bg-light-green2" : "bg-light-neutral6"}`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default MlStepper;
