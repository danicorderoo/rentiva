import React from "react";
import { AtButton, AtInput, AtTypographic } from "~/lib/atomic";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { OrForm } from "~/lib/atomic/organisms";
import { useForm } from "react-hook-form";

interface CustomModalProps {
  title: string;
  description: string;
  inputLabel: string;
  inputPlaceholder: string;
  cancelButtonText: string;
  confirmButtonText: string;
  onConfirm: (email: string) => void | Promise<void>;
  open: boolean;
  onClose: () => void;
}

export const CustomModal: React.FC<CustomModalProps> = ({
  title,
  description,
  inputLabel,
  inputPlaceholder,
  cancelButtonText,
  confirmButtonText,
  onConfirm,
  open,
  onClose,
}) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<{ email: string }>({
    mode: "onTouched",
  });

  const handleConfirm = async () => {
    const isValid = await form.trigger("email");
    if (!isValid) return;

    const email = form.getValues("email");

    try {
      setIsSubmitting(true);
      await onConfirm(email);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={open}
      onOpenChange={onClose}
      placement="center"
      backdrop="opaque"
      classNames={{
        base: "bg-light-neutral9 w-[500px]",
      }}
    >
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1 text-base font-semibold">
          {title}
        </ModalHeader>
        <ModalBody>
          <AtTypographic level="p" color="neutral4">
            {description}
          </AtTypographic>
          <OrForm
            form={form}
            inputs={[
              {
                type: "text",
                name: "email",
                required: true,
                variant: "bordered",
                placeholder: inputPlaceholder,
                rules: {
                  required: "El correo es requerido",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Ingresa un correo válido",
                  },
                },
                labeled: {
                  required: true,
                  label: {
                    title: inputLabel,
                  },
                },
              },
            ]}
          />
        </ModalBody>
        <ModalFooter>
          <AtButton
            variant="flat"
            onPress={onClose}
            isDisabled={isSubmitting}
            className="text-light-blue1 font-semibold"
          >
            {cancelButtonText}
          </AtButton>
          <AtButton
            className="bg-light-blue4 text-white"
            onPress={handleConfirm}
            isLoading={isSubmitting}
          >
            {confirmButtonText}
          </AtButton>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
