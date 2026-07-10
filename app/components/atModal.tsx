import type { ModalProps } from "@heroui/modal";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { useState } from "react";

type CustomModalProps = {
    title: string;
    content: React.ReactNode;
    trigger: React.ReactNode;
    cancelText?: string;
    confirmText?: string;
    onConfirm?: () => void | Promise<void>;
    onCancel?: () => void;
    size?: "sm" | "md" | "lg" | "xl" | "full";
    isDismissable?: boolean;
    hideFooter?: boolean;
}
    & ModalProps;

const AtModal = ({
    title,
    content,
    trigger,
    cancelText = "Cancel",
    confirmText = "Confirm",
    onConfirm,
    onCancel,
    size = "md",
    isDismissable = true,
    hideFooter = false,
    ...props
}: CustomModalProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleOpenChange = (open: boolean) => {
        setIsOpen(open);
        if (!open && onCancel) {
            onCancel();
        }
    };

    const handleConfirm = async () => {
        if (onConfirm) {
            setIsLoading(true);
            try {
                await onConfirm();
                setIsOpen(false);
            } finally {
                setIsLoading(false);
            }
        } else {
            setIsOpen(false);
        }
    };

    return (
        <>
            <div onClick={() => setIsOpen(true)}>{trigger}</div>

            <Modal
                isOpen={isOpen}
                onOpenChange={handleOpenChange}
                size={size}
                isDismissable={isDismissable}
                {...props}
            >
                <ModalContent>
                    <ModalHeader className="flex flex-col gap-1">{title}</ModalHeader>
                    <ModalBody>{content}</ModalBody>

                    {!hideFooter && (
                        <ModalFooter>
                            <Button
                                color="danger"
                                variant="light"
                                onPress={() => {
                                    setIsOpen(false);
                                    onCancel?.();
                                }}
                                disabled={isLoading}
                            >
                                {cancelText}
                            </Button>
                            <Button
                                color="primary"
                                onPress={handleConfirm}
                                isLoading={isLoading}
                            >
                                {confirmText}
                            </Button>
                        </ModalFooter>
                    )}
                </ModalContent>
            </Modal>
        </>
    );
}

export default AtModal;