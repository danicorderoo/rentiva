import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { AtButton } from "../../atoms";
import OrForm from "../OrForm";
import { OrFormStepProps } from "./types";
export * from "./types";

const OrFormStep = (props: OrFormStepProps) => {
  const color = (props.color || "blue4") as any;
  const helperForm = useForm({
    defaultValues: {
      step: props.control.currentStep.toString(),
    },
  });

  const {
    currentStep,
    goToStep,
    handleNext,
    handlePrevious,
    isFirstStep,
    isLastStep,
    resetSteps,
    totalSteps,
  } = props.control;

  // Animaciones más rápidas
  const formVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.2 }, // Reducido de 0.3 a 0.2
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      transition: { duration: 0.2 }, // Reducido de 0.3 a 0.2
    }),
  };

  const stepWatch = useWatch(helperForm);

  useEffect(() => {
    if (stepWatch.step === undefined) return;
    goToStep(parseInt(stepWatch.step, 10));
  }, [stepWatch]);

  const handleFormStepChange = (value: number) => {
    helperForm.setValue("step", value.toString());
    goToStep(value);
  };

  return (
    <div className="flex flex-col mx-auto p-4 w-full max-w-2xl h-full gap">
      <div className="flex justify-center">
        <OrForm
          form={helperForm}
          inputs={[
            {
              type: "radio",
              name: "step",
              options: props.forms.map((v, i) => ({
                value: `${i}`,
              })),
            },
          ]}
        />
      </div>

      <div className="relative flex-1 w-full min-h-[400px]">
        <AnimatePresence custom={currentStep} mode="wait" initial={false}>
          <motion.div
            key={currentStep}
            custom={currentStep}
            variants={formVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              type: "tween",
              ease: "easeInOut",
              duration: 0.2,
            }}
            className="w-full h-full"
          >
            <div className="h-full">
              <OrForm
                {...props.forms[currentStep]}
                form={props.control.forms[currentStep]}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between mt-6">
        <div>
          {!isFirstStep && (
            <AtButton
              type="button"
              onClick={() => {
                handleFormStepChange(currentStep - 1);
                handlePrevious();
              }}
              color={color}
              variant="solid"
            >
              ← Anterior
            </AtButton>
          )}
        </div>

        {props.enableControls && (
          <div className="flex items-center gap-4">
            {!isFirstStep && (
              <AtButton
                onClick={() => {
                  resetSteps();
                  handleFormStepChange(0);
                  goToStep(0);
                }}
                color={color}
                variant="solid"
              >
                Reiniciar
              </AtButton>
            )}

            {!isLastStep ? (
              <AtButton
                onClick={() => {
                  handleFormStepChange(currentStep + 1);
                  handleNext();
                }}
                color={color}
                variant="solid"
              >
                Siguiente →
              </AtButton>
            ) : (
              <AtButton
                color={color}
                variant="solid"
                onClick={() => {
                  if (props.control.onSubmit) {
                    props.control.onSubmit?.();
                    props.control.resetSteps();
                    handleFormStepChange(0);
                  }
                }}
              >
                Enviar
              </AtButton>
            )}
          </div>
        )}
        <div className="flex items-center gap-4">
          {props.buttons &&
            props.buttons.map((button) => (
              <AtButton key={button.key} {...button} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default OrFormStep;
