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
import { AtTypographic } from "~/lib/atomic";

interface ModalStepProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  footerContent?: React.ReactNode;
  title?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  backdrop?: "blur" | "opaque" | "transparent";
  className?: string;
}

const ModalStep = ({
  isOpen,
  onClose,
  children,
  footerContent,
  title,
  size = "lg",
  backdrop = "blur",
  className = "min-w-[700px] min-h-[350px]",
}: ModalStepProps) => {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onOpenChange={onClose}
      backdrop={backdrop}
      size={size}
      className={` ${className} `}
    >
      <ModalContent className="p-4 py-4 ">
        <ModalHeader className="flex flex-col justify-center gap-1 p-0">
          <AtTypographic level="p">{title}</AtTypographic>
          <Divider className="my-2" />
        </ModalHeader>

        <ModalBody className="px-0 flex items-start justify-start gap-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`step`}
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
          <ModalFooter className="flex w-full justify-end gap-2 px-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`step-footer`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
                className="w-full flex justify-end gap-2"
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
