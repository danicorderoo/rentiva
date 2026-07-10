import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";

interface ModalCustomProps {
  isOpen: boolean;
  onClose: () => void;
  fullSteps: {
    id: string;
    header?: React.ReactNode;
    body?: React.ReactNode;
    footer?: React.ReactNode;
  }[];
  stepControl: number;
  widthClass?: string;
  heightClass?: string;
}

const ModalCustom = ({
  isOpen,
  onClose,
  fullSteps,
  stepControl,
  heightClass,
  widthClass,
}: ModalCustomProps) => {
  if (!isOpen) return null;

  return createPortal(
    <div
      onClick={onClose}
      className="z-40 fixed inset-0 flex justify-center items-center bg-black/50 backdrop-blur-sm"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`
          relative z-50 w-full ${
            heightClass ? heightClass : "min-h-[475px]"
          } bg-white rounded-2xl shadow-xl flex flex-col overflow-hidden
          ${widthClass ?? "max-w-4xl"}
          ${heightClass ?? "max-h-[90vh]"}
          `}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-3 border-b shrink-0">
          {fullSteps[stepControl]?.header}
        </div>

        {/* Body */}
        <div className="[&::-webkit-scrollbar]:hidden flex-1 px-6 py-4 [-ms-overflow-style:none] overflow-y-auto [scrollbar-width:none]">
          <AnimatePresence mode="wait">
            <motion.div
              key={fullSteps[stepControl]?.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {fullSteps[stepControl]?.body}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="px-6 pt-3 pb-6 shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={fullSteps[stepControl]?.id + "-footer"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="flex justify-end gap-2"
            >
              {fullSteps[stepControl]?.footer}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>,
    document.body,
  );
};

export default ModalCustom;
