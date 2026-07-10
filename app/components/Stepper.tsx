import { motion } from "framer-motion";
import { AtTypographic } from "~/lib/atomic";

interface Step {
  id: number;
  label: string;
}

interface StepperProps {
  steps: Step[];
  activeStep: number;
  setStepControl: (val: number) => void;
}

const Stepper = ({ steps, activeStep, setStepControl }: StepperProps) => {
  return (
    <div className="flex justify-center items-center mx-auto w-full max-w-3xl">
      {steps.map((step, index) => (
        <div key={step.id} className="flex items-center">
          <div className="relative">
            {index === activeStep && (
              <div className="absolute -inset-[1px] bg-light-neutral9 border-1 border-light-blue4 rounded-full animate-ping" />
            )}
            <div
              className={`cursor-pointer relative p-[1px] flex items-center justify-center size-6 rounded-full ${
                index === activeStep
                  ? "bg-light-blue4 text-light-neutral9"
                  : index <= activeStep
                  ? "bg-light-blue1 text-light-neutral9"
                  : "bg-light-neutral6 text-default-500"
              }`}
              onClick={() => {
                setStepControl(index);
              }}
            >
              <AtTypographic level="span">{step.id}</AtTypographic>
            </div>
          </div>

          {index < steps.length - 1 && (
            <div className="relative bg-light-neutral6 w-16 h-1 overflow-hidden">
              <motion.div
                className={`absolute inset-0 ${
                  index < activeStep - 1
                    ? "bg-light-blue1"
                    : index < activeStep
                    ? "bg-light-blue4"
                    : "bg-light-neutral6"
                } origin-left`}
                initial={false}
                animate={{
                  scaleX: index < activeStep ? 1 : 0,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Stepper;
