import { useState, useRef, useCallback } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { AtButton, AtTypographic } from "~/lib/atomic";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useToast } from "~/hooks";
import { useLoginStore } from "~/store/loginStore";
import { MlInputCode } from "~/lib/atomic/molecules";

const CODE_LENGTH = 6;

interface PhoneVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVerified: () => void;
  phoneNumber: string;
}

const PhoneVerificationModal = ({
  isOpen,
  onClose,
  onVerified,
  phoneNumber,
}: PhoneVerificationModalProps) => {
  const { verifyOTPCode } = useFirebaseAuth();
  const { showToast } = useToast();
  const { otpConfirmation } = useLoginStore();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [localCode, setLocalCode] = useState<string[]>(
    Array(CODE_LENGTH).fill(""),
  );
  const [isVerifying, setIsVerifying] = useState(false);

  const handleChange = useCallback(
    (index: number, value: string) => {
      const digit = value.slice(-1);
      const newCode = [...localCode];
      newCode[index] = digit;
      setLocalCode(newCode);

      if (digit && index < CODE_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [localCode],
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !localCode[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [localCode],
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData("text/plain").trim();

      if (pastedData.length === CODE_LENGTH && /^\d+$/.test(pastedData)) {
        const newCode = pastedData.split("");
        setLocalCode(newCode);
        inputRefs.current[CODE_LENGTH - 1]?.focus();
      }
    },
    [],
  );

  const handleVerify = async () => {
    if (!otpConfirmation) {
      showToast({
        type: "danger",
        title: "Error",
        description: "No hay confirmación de OTP. Intenta reenviar el código.",
      });
      return;
    }

    const completeCode = localCode.join("");
    setIsVerifying(true);

    try {
      await verifyOTPCode(otpConfirmation, completeCode);

      showToast({
        type: "success",
        title: "Teléfono verificado",
        description: "Tu número de teléfono ha sido verificado exitosamente",
      });

      onVerified();
      onClose();
    } catch (error: any) {
      console.error("Error verificando código:", error);

      let errorMessage = "El código ingresado no es correcto";

      if (error.code === "auth/invalid-verification-code") {
        errorMessage = "Código inválido. Verifica e intenta de nuevo";
      } else if (error.code === "auth/code-expired") {
        errorMessage = "El código ha expirado. Solicita uno nuevo";
      }

      showToast({
        type: "danger",
        title: "Error",
        description: errorMessage,
      });

      setLocalCode(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    } finally {
      setIsVerifying(false);
    }
  };

  const handleClose = () => {
    setLocalCode(Array(CODE_LENGTH).fill(""));
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1">
          <AtTypographic level="h3">Verificar teléfono</AtTypographic>
          <AtTypographic level="p" color="neutral4">
            Ingresa el código de 6 dígitos que enviamos a {phoneNumber}
          </AtTypographic>
        </ModalHeader>
        <ModalBody>
          <div className="flex flex-col items-center gap-4 py-4">
            <MlInputCode
              code={localCode}
              inputRefs={inputRefs}
              handleChange={handleChange}
              handleKeyDown={handleKeyDown}
              handlePaste={handlePaste}
              CODE_LENGTH={CODE_LENGTH}
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <AtButton
            variant="ghost"
            onClick={handleClose}
            isDisabled={isVerifying}
          >
            Cancelar
          </AtButton>
          <AtButton
            className="bg-light-blue1 text-white"
            onClick={handleVerify}
            isDisabled={localCode.some((digit) => !digit) || isVerifying}
            isLoading={isVerifying}
          >
            {isVerifying ? "Verificando..." : "Verificar"}
          </AtButton>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default PhoneVerificationModal;
