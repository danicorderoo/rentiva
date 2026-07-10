import { useState } from "react";
import { useNavigate } from "@remix-run/react";
import { useForm } from "react-hook-form";
import { Button } from "@heroui/button";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { ButtonBack } from "~/components";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { MlValidationInput } from "~/lib/atomic/molecules";
import { OrForm } from "~/lib/atomic/organisms";
import { useRegisterStore } from "~/store/registerStore";
import { useAuth } from "~/hooks/useAuth";
import { useToast } from "~/hooks";
import { CollaboratorRole } from "~/api/auth/types";

const PASSWORD_RULES = [
  {
    label: "Al menos 8 caracteres",
    validator: (v: string) => (v ?? "").length >= 8,
  },
  {
    label: "Al menos una mayúscula",
    validator: (v: string) => /[A-Z]/.test(v ?? ""),
  },
  {
    label: "Al menos 1 carácter numérico",
    validator: (v: string) => /\d/.test(v ?? ""),
  },
  {
    label: "Al menos 1 carácter especial",
    validator: (v: string) => /[^A-Za-z0-9]/.test(v ?? ""),
  },
];

// Wrapper para usar MlValidationInput como component en OrForm
// OrForm pasa form y fieldName via componentProps
const PasswordValidationField = ({
  form,
  fieldName,
}: {
  form: any;
  fieldName: string;
}) => {
  const value = form.watch(fieldName) ?? "";
  return (
    <MlValidationInput
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        form.setValue(fieldName, e.target.value, {
          shouldValidate: true,
          shouldDirty: true,
        })
      }
      placeholder="Ingresa tu contraseña"
      rules={PASSWORD_RULES}
    />
  );
};

type PasswordForm = {
  password: string;
  confirmPassword: string;
};

function useDisclosure() {
  const [isOpen, setIsOpen] = useState(false);
  return {
    isOpen,
    onOpen: () => setIsOpen(true),
    onClose: () => setIsOpen(false),
    onToggle: () => setIsOpen((v) => !v),
  };
}

const Password = () => {
  const {
    registerUser: [registerUserCall],
  } = useAuth();
  const navigate = useNavigate();
  const { data, setPassword: savePassword, reset } = useRegisterStore();
  const { isOpen, onOpen, onClose, onToggle } = useDisclosure();
  const [isConfirming, setIsConfirming] = useState(false);
  const { showToast } = useToast();

  const contactMethod = data.email || data.phone;

  const form = useForm<PasswordForm>({
    mode: "onChange",
    defaultValues: { password: "", confirmPassword: "" },
  });

  const password = form.watch("password") ?? "";
  const isPasswordValid = PASSWORD_RULES.every((r) => r.validator(password));

  const handleConfirm = async () => {
    setIsConfirming(true);
    try {
      const currentData = useRegisterStore.getState().data;

      if (!currentData.workspaceId)
        throw new Error("No se encontró el workspaceId");

      await registerUserCall({
        variables: {
          data: {
            email: currentData.email,
            name: currentData.name,
            surename: currentData.lastName,
            phone: currentData.phone || "",
            password: currentData.password,
            workspaceId: currentData.workspaceId,
            role: CollaboratorRole.OWNER,
            registrationType: currentData.registrationType,
          },
        },
      });

      onClose();

      if (currentData.isEnterprise) {
        navigate("/auth/newEnterprice");
      } else {
        reset();
        navigate("/auth/login");
      }
    } catch (error: any) {
      const gqlMessage =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Error al registrar";
      showToast({
        type: "danger",
        title: "Error",
        description: gqlMessage,
      });
    } finally {
      setIsConfirming(false);
    }
  };

  const modalContent = (
    <>
      <AtTypographic level="p" color="neutral4">
        A continuación, te mostramos la información que has ingresado. Si
        necesitas hacer alguna corrección, haz clic en 'Editar'. Cuando estés
        listo, haz clic en 'Confirmar' para finalizar tu registro.
      </AtTypographic>
      <div className="bg-gray-50 shadow-sm mt-4 p-6 rounded-xl w-full">
        <div className="gap-x-8 gap-y-4 grid grid-cols-2">
          <div>
            <AtTypographic level="p" className="text-gray-800">Nombre(s)</AtTypographic>
            <AtTypographic level="p" className="text-gray-700">{data.name}</AtTypographic>
          </div>
          <div>
            <AtTypographic level="p" className="text-gray-800">Apellido(s)</AtTypographic>
            <AtTypographic level="p" className="text-gray-700">{data.lastName}</AtTypographic>
          </div>
          <div>
            <AtTypographic level="p" className="text-gray-800">
              {data.email ? "Correo electrónico" : "Número de celular"}
            </AtTypographic>
            <AtTypographic level="p" className="text-gray-700">{contactMethod}</AtTypographic>
          </div>
          <div>
            <AtTypographic level="p" className="text-gray-800">
              Franquicia / inmobiliaria
            </AtTypographic>
            <AtTypographic level="p" className="text-gray-700">{data.nameEnterprise}</AtTypographic>
          </div>
        </div>
      </div>
    </>
  );

  const onSubmit = ({ password }: PasswordForm) => {
    savePassword(password);
    onOpen();
  };

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-full">
      <div className="flex flex-col gap-4 w-full min-w-[435px]">
        <ButtonBack to="/auth/formRegister" className="mb-8 -ml-16 w-fit" />
        <AtTypographic level="h2" className="mt-8 mb-12 text-center">
          Regístrate
        </AtTypographic>

        <AtTypographic level="span" color="neutral4" className="-mt-12 mb-2 text-center">
          La contraseña debe contener al menos 8 caracteres alfanuméricos,
          <br />
          una mayúscula y un carácter especial.
        </AtTypographic>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <OrForm
            form={form as any}
            inputs={[
              {
                type: "component",
                name: "password",
                component: PasswordValidationField,
                rules: {
                  required: "Campo requerido",
                  validate: (v: string) =>
                    PASSWORD_RULES.every((r) => r.validator(v)) ||
                    "La contraseña no cumple los requisitos",
                },
              },
              {
                type: "text" as const,
                name: "confirmPassword" as any,
                variant: "bordered",
                color: "neutral1",
                input: {
                  placeholder: "Confirma tu contraseña",
                  type: "password",
                },
                labeled: {
                  label: { title: "Confirma la contraseña" },
                  required: true,
                },
                rules: {
                  required: "Campo requerido",
                  validate: (v: string) =>
                    v === form.getValues("password") ||
                    "Las contraseñas no coinciden",
                },
              },
            ]}
          />

          <AtButton
            type="submit"
            isDisabled={!form.formState.isValid || !isPasswordValid}
            className="bg-light-blue4 rounded-lg w-full text-light-neutral9"
            size="lg"
            variant="solid"
          >
            {data.isEnterprise ? "Continuar" : "Finalizar registro"}
          </AtButton>
        </form>

        <Modal
          backdrop="blur"
          isOpen={isOpen}
          onOpenChange={onToggle}
          size="2xl"
        >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1 font-semibold text-light-neutral1 text-base">
                  Revisa tu información antes de continuar
                </ModalHeader>
                <ModalBody>{modalContent}</ModalBody>
                <ModalFooter>
                  <Button
                    className="text-light-blue1"
                    variant="light"
                    onPress={onClose}
                  >
                    Editar
                  </Button>
                  <Button
                    color="primary"
                    isLoading={isConfirming}
                    onPress={handleConfirm}
                  >
                    Confirmar
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>
      </div>
    </div>
  );
};

export default Password;
