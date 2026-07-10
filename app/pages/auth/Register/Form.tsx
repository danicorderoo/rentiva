import { useState } from "react";
import { useNavigate } from "@remix-run/react";
import { useForm } from "react-hook-form";
import { useMutation } from "@apollo/client/index";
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
import { OrForm } from "~/lib/atomic/organisms";
import { useRegisterStore } from "~/store/registerStore";
import { WorkspaceRol } from "~/api/workspace/types";
import { CREATE_WORKSPACE } from "~/api/workspace/mutations";
import type {
  CreateWorkspaceResponse,
  CreateWorkspaceVariables,
} from "~/api/workspace/types";
import { useToast } from "~/hooks";

export function useDisclosure(defaultIsOpen = false) {
  const [isOpen, setIsOpen] = useState(defaultIsOpen);
  return {
    isOpen,
    onOpen: () => setIsOpen(true),
    onClose: () => setIsOpen(false),
    onToggle: () => setIsOpen((v) => !v),
  };
}

type FormValues = {
  name: string;
  lastName: string;
  typeAccount: WorkspaceRol | "";
  nameEnterprise: string;
};

const TYPE_OPTIONS = [
  { label: "Inmobiliaria", value: WorkspaceRol.REALSTATE },
  { label: "Asesor independiente", value: WorkspaceRol.ADVISER },
  { label: "Propietario independiente", value: WorkspaceRol.OWNER },
];

const Form = () => {
  const navigate = useNavigate();
  const { setFormData } = useRegisterStore();
  const { data } = useRegisterStore();
  const { isOpen, onOpen, onToggle } = useDisclosure();
  const { showToast } = useToast();

  const [createWorkspace] = useMutation<
    CreateWorkspaceResponse,
    CreateWorkspaceVariables
  >(CREATE_WORKSPACE);

  const form = useForm<FormValues>({
    mode: "onChange",
    defaultValues: {
      name: data.name ?? "",
      lastName: data.lastName ?? "",
      typeAccount: data.typeAccount ?? "",
      nameEnterprise: data.nameEnterprise ?? "",
    },
  });

  const [modalData, setModalData] = useState({
    title: "",
    content: null as React.ReactNode,
    button: "Continuar",
    onConfirm: () => {},
  });

  // El campo del nombre depende del tipo de cuenta: para Asesor/Propietario
  // independiente se titula "Espacio de trabajo"; para Inmobiliaria se mantiene
  // "Franquicia / inmobiliaria" con su texto original.
  const typeAccount = form.watch("typeAccount");
  const isIndependent =
    typeAccount === WorkspaceRol.ADVISER || typeAccount === WorkspaceRol.OWNER;

  const enterprisePlaceholder = isIndependent
    ? "Ingresa el nombre de tu espacio de trabajo"
    : "Ingresa el nombre de tu inmobiliaria";

  const enterpriseLabel = isIndependent
    ? "Espacio de trabajo"
    : "Franquicia / inmobiliaria";

  const enterpriseTooltip = isIndependent
    ? {
        title:
          "¿Por qué es importante elegir correctamente tu espacio de trabajo?",
        content:
          "Este campo es clave para que podamos identificar correctamente tu espacio de trabajo. Al elegir el nombre correcto, garantizas que tu cuenta quede vinculada al espacio adecuado y que obtengas acceso a las herramientas y configuraciones específicas para ti. Si aún no existe, no te preocupes, puedes crearlo como nuevo.",
      }
    : {
        title:
          "¿Por qué es importante elegir correctamente tu franquicia o inmobiliaria?",
        content:
          "Este campo es clave para que podamos identificar correctamente a la franquicia o inmobiliaria a la que perteneces. Al seleccionar la franquicia correcta, garantizas que tu cuenta esté vinculada al grupo adecuado, y que obtengas acceso a las herramientas y configuraciones específicas para tu empresa. Si no ves tu franquicia en la lista, no te preocupes, puedes agregarla como nueva.",
      };

  const onSubmit = async (values: FormValues) => {
    const { name, lastName, nameEnterprise, typeAccount } = values;

    try {
      const { data: wsData } = await createWorkspace({
        variables: {
          data: {
            name: nameEnterprise,
            workspaceRol: typeAccount as WorkspaceRol,
          },
        },
      });

      const workspaceId = wsData?.createWorkspace?.workspaceId ?? "";

      // Workspace creado — no existía, guardamos y mostramos modal
      setFormData({
        name,
        lastName,
        nameEnterprise,
        typeAccount,
        isEnterprise: true,
        workspaceId,
      });
      setModalData({
        title: "¿Agregar nueva franquicia / inmobiliaria?",
        content: (
          <AtTypographic level="p" color="neutral4">
            La franquicia o inmobiliaria que has ingresado no existe en nuestro
            sistema. Si deseas crear una nueva franquicia/inmobiliaria bajo el
            nombre <AtTypographic level="span" color="neutral1">{nameEnterprise}</AtTypographic>
            , haz clic en 'Continuar'.
          </AtTypographic>
        ),
        button: "Continuar",
        onConfirm: () => navigate("/auth/password"),
      });
      onOpen();
    } catch (error: any) {
      const msg = error?.graphQLErrors?.[0]?.message ?? error?.message ?? "";
      if (msg.toLowerCase().includes("ya existe")) {
        showToast({
          type: "danger",
          title: "Inmobiliaria ya registrada",
          description: `"${nameEnterprise}" ya existe en el sistema. Se requiere autorización del propietario para activar tu cuenta.`,
        });
        setFormData({
          name,
          lastName,
          nameEnterprise,
          typeAccount,
          isEnterprise: false,
          workspaceId: "",
        });
      } else {
        showToast({
          type: "danger",
          title: "Error",
          description: msg || "Ocurrió un error, intenta de nuevo.",
        });
      }
    }
  };

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-full">
      <div className="flex flex-col gap-4 w-full min-w-[435px]">
        <ButtonBack to="/auth/register" className="mb-8 -ml-16 w-fit" />
        <AtTypographic level="h2" className="mt-8 mb-12 text-center">
          Regístrate
        </AtTypographic>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-3"
        >
          <OrForm
            form={form as any}
            inputs={[
              {
                type: "text",
                name: "name",
                variant: "bordered",
                color: "neutral1",
                input: { placeholder: "Ingresa tu nombre" },
                labeled: { label: { title: "Nombre(s)" }, required: true },
                rules: { required: "Este campo es requerido" },
              },
              {
                type: "text",
                name: "lastName",
                variant: "bordered",
                color: "neutral1",
                input: { placeholder: "Ingresa tu apellido" },
                labeled: { label: { title: "Apellido(s)" }, required: true },
                rules: { required: "Este campo es requerido" },
              },
              {
                type: "select",
                name: "typeAccount",
                variant: "bordered",
                color: "neutral1",
                placeholder: "Selecciona el tipo de cuenta",
                options: TYPE_OPTIONS,
                labeled: { label: { title: "Tipo de cuenta" }, required: true },
                rules: { required: "Este campo es requerido" },
              },
              {
                type: "text",
                name: "nameEnterprise",
                variant: "bordered",
                color: "neutral1",
                input: { placeholder: enterprisePlaceholder },
                labeled: {
                  label: { title: enterpriseLabel },
                  required: true,
                  tooltip: enterpriseTooltip,
                },
                rules: { required: "Este campo es requerido" },
              },
            ]}
          />

          <AtTypographic level="span" color="neutral4" className="-mt-4 mb-12">
            Nota: Podrás editar esta información más adelante.
          </AtTypographic>

          <AtButton
            size="lg"
            variant="solid"
            className="bg-light-blue4 w-full text-light-neutral9"
            radius="sm"
            type="submit"
            isDisabled={!form.formState.isValid || form.formState.isSubmitting}
            isLoading={form.formState.isSubmitting}
          >
            Continuar
          </AtButton>
        </form>

        <Modal backdrop="blur" isOpen={isOpen} onOpenChange={onToggle}>
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1 font-semibold text-light-neutral1 text-base">
                  {modalData.title}
                </ModalHeader>
                <ModalBody>{modalData.content}</ModalBody>
                <ModalFooter>
                  <Button
                    className="text-light-blue1"
                    variant="light"
                    onPress={onClose}
                  >
                    Cancelar
                  </Button>
                  <Button
                    color="primary"
                    onPress={() => {
                      onClose();
                      modalData.onConfirm();
                    }}
                  >
                    {modalData.button}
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

export default Form;
