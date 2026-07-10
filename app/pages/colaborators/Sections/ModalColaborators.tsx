import {
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { RadioGroup } from "@heroui/radio";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  CollaboratorInput,
  CollaboratorRol,
  CollaboratorRolType,
} from "~/api/collaborators/types";
import { SelectedCardRadio } from "~/components";
import { useCollaborators } from "~/hooks/useCollaborators";
import { useToast } from "~/hooks/useToast";
import { AtButton, AtModal, AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import { inputsCreateColaborators } from "~/utils/forms/formsCreateClient";

interface ModalColaboratorsProps {
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  refetch: () => void;
}

type RoleCard = "manager" | "adviser";

const ModalColaborators = ({
  showModal,
  setShowModal,
  refetch,
}: ModalColaboratorsProps) => {
  const { createCollaborator } = useCollaborators();
  const { showToast } = useToast();
  const [selectedCard, setSelectedCard] = useState<RoleCard>("manager");

  const form = useForm<CollaboratorInput>({
    mode: "all",
  });

  const {
    formState: { errors },
    trigger,
    setFocus,
    setValue,
    getValues,
  } = form;

  const handleSubmit = async (data: CollaboratorInput) => {
    const collaboratorRol: CollaboratorRolType =
      selectedCard === "manager"
        ? CollaboratorRol.MANAGER
        : CollaboratorRol.ADVISER;

    try {
      await createCollaborator[0]({
        variables: {
          data: {
            ...data,
            collaboratorRol,
          },
        },
      });

      setShowModal(false);
      form.reset();
      setSelectedCard("manager");
      refetch();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "No se pudo crear el colaborador";

      showToast({
        type: "warning",
        title: "Error",
        description: message,
      });
    }
  };

  const handleCreateClick = async () => {
    // Tocar todos los campos para mostrar errores
    const fieldOrder: (keyof CollaboratorInput)[] = [
      "name",
      "surename",
      "email",
      "password",
    ];

    // Marcar todos los campos como "touched" forzando un setValue con el mismo valor
    const currentValues = getValues();
    fieldOrder.forEach((field) => {
      setValue(field, currentValues[field] || "", {
        shouldValidate: true,
        shouldTouch: true,
        shouldDirty: true,
      });
    });

    // Trigger validación en todos los campos
    const validationResults = await Promise.all(
      fieldOrder.map((field) => trigger(field)),
    );

    // Verificar si todos los campos son válidos
    const isFormValid = validationResults.every((result) => result);

    if (!isFormValid) {
      // Encontrar el primer campo con error y hacer focus
      for (const fieldName of fieldOrder) {
        if (errors[fieldName]) {
          setFocus(fieldName);
          break;
        }
      }

      return;
    }

    // Si la validación pasa, enviar el formulario
    form.handleSubmit(handleSubmit)();
  };

  const handleClose = () => {
    setShowModal(false);
    form.reset();
    setSelectedCard("manager");
  };

  // Los campos se validan automáticamente con react-hook-form
  // No necesitamos validación manual adicional

  return (
    <AtModal
      isOpen={showModal}
      onOpenChange={handleClose}
      backdrop="blur"
      size="xl"
      className="min-w-[700px] min-h-[350px]"
    >
      <ModalContent className="p-4">
        <ModalHeader className="flex flex-col gap-1 p-0">
          <AtTypographic level="p" color="neutral4">
            Crear nuevo colaborador
          </AtTypographic>
        </ModalHeader>

        <ModalBody className="flex flex-col gap-4 px-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key="step"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full"
            >
              <AtTypographic level="p" color="neutral4" className="mt-4">
                Selecciona el rol
              </AtTypographic>

              <RadioGroup
                className="py-4 w-full"
                // El wrapper interno de HeroUI es quien acomoda los hijos:
                // sin flex-nowrap las dos cards se van a dos líneas en el modal.
                classNames={{
                  wrapper: "flex flex-row flex-nowrap gap-4 w-full",
                }}
                orientation="horizontal"
                value={selectedCard}
                onValueChange={(value) => setSelectedCard(value as RoleCard)}
              >
                <SelectedCardRadio
                  id="manager"
                  title="Gerente"
                  isSelected={selectedCard === "manager"}
                />
                <SelectedCardRadio
                  id="adviser"
                  title="Asesor"
                  isSelected={selectedCard === "adviser"}
                />
              </RadioGroup>

              <OrForm form={form} inputs={inputsCreateColaborators} />
            </motion.div>
          </AnimatePresence>
        </ModalBody>

        <ModalFooter className="flex justify-end gap-2 px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key="footer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2"
            >
              <AtButton
                variant="ghost"
                onPress={handleClose}
                className="text-light-blue1"
              >
                Cancelar
              </AtButton>

              <AtButton
                variant="solid"
                onClick={handleCreateClick}
                className="bg-light-blue4 text-light-neutral9"
              >
                Crear cuenta
              </AtButton>
            </motion.div>
          </AnimatePresence>
        </ModalFooter>
      </ModalContent>
    </AtModal>
  );
};

export default ModalColaborators;
