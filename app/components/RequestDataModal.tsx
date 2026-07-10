import { useEffect, useState } from "react";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { PersonType, TypeOfProspect } from "~/api/owner/types";
import { useOwner, useToast } from "~/hooks";
import { AtButton, AtInput, AtTypographic } from "~/lib/atomic";

// Etiqueta del rol según el tipo de formulario público.
const ROLE_LABEL: Partial<Record<TypeOfProspect, string>> = {
  [TypeOfProspect.OWNER]: "propietario",
  [TypeOfProspect.TENANT]: "inquilino",
  [TypeOfProspect.GUARANTOR]: "fiador",
  [TypeOfProspect.OBLIGATOR]: "obligado solidario",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Modal para solicitar al cliente que complete sus datos: envía el formulario
 * público a su correo mediante la mutation `sendPublicForm`. El correo viene
 * pre-llenado si se conoce, y es editable.
 */
const RequestDataModal = ({
  open,
  onClose,
  defaultEmail,
  typeOfProspect = TypeOfProspect.OWNER,
  personType,
}: {
  open: boolean;
  onClose: () => void;
  defaultEmail?: string | null;
  typeOfProspect?: TypeOfProspect;
  // Tipo de persona (FISICA/MORAL). Lo necesita el backend para generar el link
  // hacia el formulario público correcto (físico vs moral); si se omite, el
  // backend asume física.
  personType?: PersonType;
}) => {
  const { sendPublicForm } = useOwner();
  const [sendPublicFormMutation, { loading }] = sendPublicForm;
  const { showToast } = useToast();
  const [email, setEmail] = useState(defaultEmail ?? "");

  // Re-pre-llenar cada vez que se abre.
  useEffect(() => {
    if (open) setEmail(defaultEmail ?? "");
  }, [open, defaultEmail]);

  const roleLabel = ROLE_LABEL[typeOfProspect] ?? "cliente";
  const isValidEmail = EMAIL_REGEX.test(email);

  const handleSend = async () => {
    if (!isValidEmail) return;
    try {
      await sendPublicFormMutation({
        variables: {
          data: { email, typeOfProspect, ...(personType ? { personType } : {}) },
        },
      });
      showToast({
        type: "success",
        title: "Formulario enviado",
        description: `Se envió el formulario al correo ${email}`,
      });
      onClose();
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "No se pudo enviar",
        description:
          error?.graphQLErrors?.[0]?.message ||
          error?.message ||
          "Intenta de nuevo",
      });
    }
  };

  return (
    <Modal
      isOpen={open}
      onOpenChange={onClose}
      classNames={{ base: "bg-light-neutral9 w-[500px]", body: "py-4" }}
    >
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1 font-semibold text-light-neutral1">
              Solicitar datos al {roleLabel}
            </ModalHeader>
            <ModalBody>
              <AtTypographic level="p" color="neutral4">
                Se enviará un correo al {roleLabel} con el formulario para que
                complete sus datos.
              </AtTypographic>
              <AtInput
                type="email"
                variant="bordered"
                color="neutral1"
                label="Correo electrónico"
                labelPlacement="outside"
                classNames={{ label: "text-light-neutral1" }}
                placeholder="correo@ejemplo.com"
                value={email}
                onValueChange={setEmail}
                isInvalid={!!email && !isValidEmail}
                errorMessage={
                  !!email && !isValidEmail ? "Correo inválido" : undefined
                }
              />
            </ModalBody>
            <ModalFooter>
              <AtButton variant="light" onPress={onClose} isDisabled={loading}>
                Cancelar
              </AtButton>
              <AtButton
                className="bg-light-blue4 text-light-neutral9"
                onPress={handleSend}
                isLoading={loading}
                isDisabled={!isValidEmail || loading}
              >
                Enviar
              </AtButton>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default RequestDataModal;
