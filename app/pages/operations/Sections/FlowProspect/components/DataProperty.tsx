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
import type { FirebaseUser as User } from "~/config/firebase";

interface CustomModalProps {
  title: string;
  description: string;
  inputLabel: string;
  inputPlaceholder: string;
  cancelButtonText: string;
  confirmButtonText: string;
  onConfirm: (email: string) => void;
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
  const [email, setEmail] = React.useState("");

  const handleConfirm = () => {
    onConfirm(email);
    onClose();
  };

  const form = useForm<User>({
    mode: "onTouched",
  });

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
                value: email,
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
            className="text-light-blue1 font-semibold"
          >
            {cancelButtonText}
          </AtButton>
          <AtButton
            className="bg-light-blue4 text-white"
            onPress={handleConfirm}
          >
            {confirmButtonText}
          </AtButton>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};
