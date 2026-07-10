import { AnimatePresence, motion } from "framer-motion";
import { createPortal } from "react-dom";
import { AtIcon } from "~/lib/atomic";

interface ModalCustomProps {
  isOpen: boolean;
  onClose: () => void;
  fullSteps: {
    id: string;
    header?: React.ReactNode;
    body?: React.ReactNode;
    footer?: React.ReactNode;
  }[];
  stepControl?: number;
  widthClass?: string;
  heightClass?: string;
  border?: boolean;
  // Si es false, el clic en el fondo no cierra el modal (solo la X o los botones)
  isDismissable?: boolean;
}

const ModalCustom = ({
  isOpen,
  onClose,
  fullSteps,
  stepControl = 0,
  heightClass,
  widthClass,
  border = false,
  isDismissable = true,
}: ModalCustomProps) => {
  if (!isOpen) return null;
  return createPortal(
    <div
      onClick={isDismissable ? onClose : undefined}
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
        <div
          className={`px-6 pt-6 flex justify-between shrink-0 ${
            border ? "border-b pb-3" : ""
          }`}
        >
          {fullSteps[stepControl]?.header}
          <AtIcon
            library="iconify"
            name="material-symbols:close-small-outline-rounded"
            color="neutral1"
            colorSource="text-color"
            onClick={onClose}
            size={25}
            className="hover:bg-neutral3 rounded-full cursor-pointer"
          />
        </div>

        {/* Body */}
        <div className="flex-1 px-6 py-4 overflow-y-auto custom-scrollbar">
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
