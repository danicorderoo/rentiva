import { BreadcrumbItem, Breadcrumbs } from "@heroui/breadcrumbs";
import { Divider } from "@heroui/divider";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { Icon } from "@iconify/react/dist/iconify.js";
import { AnimatePresence, motion } from "framer-motion";

interface Step {
  key: string;
  label: string;
  stepIndex: number;
}

interface ModalStepProps {
  isOpen: boolean;
  onClose: () => void;
  steps?: Step[];
  currentStep: number;
  setCurrentStep: (step: number) => void;
  children: React.ReactNode;
  footerContent?: React.ReactNode;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  backdrop?: "blur" | "opaque" | "transparent";
}

const ModalStep = ({
  isOpen,
  onClose,
  steps,
  currentStep,
  setCurrentStep,
  children,
  footerContent,
  title,
  size = "lg",
  backdrop = "blur",
}: ModalStepProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onOpenChange={onClose}
      backdrop={backdrop}
      size={size}
      className="min-w-[700px] min-h-[350px]"
    >
      <ModalContent className="p-4 py-4">
        <ModalHeader className="flex flex-col justify-center gap-1 p-0">
          <Breadcrumbs
            separator={
              <Icon icon="lucide:chevron-right" className="text-gray-400" />
            }
            itemClasses={{
              item: ["text-gray-500", "hover:text-gray-700"],
              separator: "px-2",
              base: ["font-medium"],
            }}
            className="cursor-pointer"
          >
            {steps?.map(({ key, label, stepIndex }) => (
              <BreadcrumbItem
                key={key}
                isCurrent={currentStep === stepIndex}
                onClick={() => {
                  if (stepIndex <= currentStep) {
                    setCurrentStep(stepIndex);
                  }
                }}
              >
                <p
                  className={
                    currentStep === stepIndex
                      ? "text-light-blue1 font-semibold"
                      : ""
                  }
                >
                  {label}
                </p>
              </BreadcrumbItem>
            ))}
          </Breadcrumbs>

          <Divider className="my-2" />
        </ModalHeader>

        <ModalBody className="flex flex-1 justify-around items-start gap-4 px-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`step-${currentStep}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </ModalBody>

        {footerContent && (
          <ModalFooter className="flex justify-end gap-2 px-4 w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={`step-${currentStep}-footer`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-1 justify-end gap-2 w-full"
              >
                {footerContent}
              </motion.div>
            </AnimatePresence>
          </ModalFooter>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ModalStep;
