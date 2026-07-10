import { ButtonBack } from "~/components";
import { useState } from "react";
import { useNavigate } from "@remix-run/react";
import { AtTooltip, AtButton, AtIcon, AtTypographic } from "@/atomic/atoms";
import { OrForm } from "~/lib/atomic/organisms";
import { useForm } from "react-hook-form";
import { CollaboratorRole } from "~/api/auth/types";
import { usePublicApolloClient } from "~/hooks/usePublicApolloClient";
import { SEND_INVITATION_EMAIL } from "~/api/auth/mutations";
import { addToast } from "@heroui/toast";
import { useRegisterStore } from "~/store/registerStore";

export function useDisclosure(defaultIsOpen = false) {
  const [isOpen, setIsOpen] = useState(defaultIsOpen);

  const onOpen = () => setIsOpen(true);
  const onClose = () => setIsOpen(false);
  const onToggle = () => setIsOpen(!isOpen);

  return { isOpen, onOpen, onClose, onToggle };
}

interface InvitationForm {
  email: string;
  rol: string;
}

interface Invitation {
  id: string;
  email: string;
  rol: string;
}

const NewEnterprice = () => {
  const navigate = useNavigate();
  const { reset } = useRegisterStore();
  const [invitations, setInvitations] = useState<Invitation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const publicClient = usePublicApolloClient();

  const form = useForm<InvitationForm>({
    defaultValues: {
      email: "",
      rol: "",
    },
  });

  const rols = [
    { label: "Agente", value: "ADVISER" },
    { label: "Gerente", value: "MANAGER" },
  ];

  const handleAddInvitation = (data: InvitationForm) => {
    if (data.email && data.rol) {
      const newInvitation: Invitation = {
        id: Date.now().toString(),
        email: data.email,
        rol: data.rol,
      };
      setInvitations([...invitations, newInvitation]);
      form.reset();
    }
  };

  const handleRemoveInvitation = (id: string) => {
    setInvitations(invitations.filter((inv) => inv.id !== id));
  };

  const handleSendInvitations = async () => {
    console.log("=== Iniciando envío de invitaciones ===");
    console.log("Invitaciones a enviar:", invitations);

    if (!publicClient) {
      console.error("Cliente público no está disponible");
      addToast({
        title: "Error",
        description: "Cliente no disponible",
        color: "danger",
      });
      return;
    }

    setIsLoading(true);
    const workspaceId =
      localStorage.getItem("workspaceId") || "683744475e750d1a39d5074c";
    console.log("WorkspaceId obtenido:", workspaceId);

    let successCount = 0;
    let errorCount = 0;
    const errors: string[] = [];

    try {
      for (const invitation of invitations) {
        console.log("Enviando invitación para:", invitation.email);

        try {
          const result = await publicClient.mutate({
            mutation: SEND_INVITATION_EMAIL,
            variables: {
              data: {
                email: invitation.email,
                name: "",
                surename: "",
                role: invitation.rol as CollaboratorRole,
                workspaceId: workspaceId,
              },
            },
          });

          console.log("Resultado de invitación:", result);

          // Verificar si hay errores en la respuesta
          if (result.errors && result.errors.length > 0) {
            const errorMessage = result.errors[0].message;
            console.error(`Error para ${invitation.email}:`, errorMessage);
            errors.push(`${invitation.email}: ${errorMessage}`);
            errorCount++;
          } else {
            successCount++;
          }
        } catch (error: any) {
          console.error(
            `Error al enviar invitación a ${invitation.email}:`,
            error,
          );

          // Extraer mensaje de error de GraphQL
          const errorMessage =
            error?.graphQLErrors?.[0]?.message ||
            error?.message ||
            "Error desconocido";

          errors.push(`${invitation.email}: ${errorMessage}`);
          errorCount++;
        }
      }

      console.log(
        `Proceso completado: ${successCount} exitosas, ${errorCount} fallidas`,
      );

      // Mostrar resultados
      if (successCount > 0 && errorCount === 0) {
        addToast({
          title: "¡Éxito!",
          description: `${successCount} invitación(es) enviada(s) exitosamente`,
          color: "success",
        });
        reset();
        navigate("/auth/login");
      } else if (successCount > 0 && errorCount > 0) {
        addToast({
          title: "Parcialmente completado",
          description: `${successCount} enviada(s), ${errorCount} fallida(s)`,
          color: "warning",
        });

        // Mostrar errores específicos
        errors.forEach((error) => {
          addToast({
            title: "Error en invitación",
            description: error,
            color: "danger",
          });
        });
      } else {
        addToast({
          title: "Error",
          description: "No se pudo enviar ninguna invitación",
          color: "danger",
        });

        // Mostrar errores específicos
        errors.forEach((error) => {
          addToast({
            title: "Error",
            description: error,
            color: "danger",
          });
        });
      }
    } catch (error) {
      console.error("Error general al enviar invitaciones:", error);
      addToast({
        title: "Error",
        description: "Ocurrió un error al procesar las invitaciones",
        color: "danger",
      });
    } finally {
      setIsLoading(false);
      console.log("=== Proceso finalizado ===");
    }
  };

  const handleSkipToLogin = () => {
    reset();
    navigate("/auth/login");
  };

  return (
    <div className="flex flex-col justify-start items-center w-full h-full">
      <div className="flex flex-col gap-4 w-full min-w-[435px]">
        <ButtonBack to="/auth/formRegister" className="mb-8 -ml-16 w-fit" />

        <AtTypographic level="h2" className="mt-8 mb-2 text-center">
          Agrega colaborador
        </AtTypographic>

        <div className="flex justify-center items-center gap-1 mb-8 w-full">
          <AtTypographic
            level="span"
            color="neutral4"
            className="flex items-center gap-1 w-full text-center"
          >
            Agrega colaborador a tu inmobiliaria (opcional)
            <AtTooltip
              content=""
              icon={
                <AtIcon
                  library="heroicons"
                  name="InformationCircleIcon"
                  variant="outline"
                  size={16}
                  className="text-light-neutral4"
                />
              }
              title="Podrás agregar colaboradores a tu inmobiliaria más tarde desde tu cuenta"
            />
          </AtTypographic>
        </div>

        <OrForm
          form={form}
          onSubmit={handleAddInvitation}
          inputs={[
            {
              type: "text",
              name: "email",
              variant: "bordered",
              color: "neutral1",
              labeled: {
                label: { title: "Correo del usuario" },
              },
              input: {
                placeholder:
                  "Ingresa el correo del usuario para enviar la invitación",
                variant: "bordered",
              },
              rules: {
                required: "El correo es requerido",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Correo electrónico inválido",
                },
              },
            },
            {
              type: "select",
              name: "rol",
              variant: "bordered",
              color: "neutral1",
              labeled: {
                label: { title: "Selecciona el rol" },
                required: true,
              },
              input: {
                placeholder: "Selecciona el rol",
                variant: "bordered",
              },
              options: rols,
              rules: {
                required: "El rol es requerido",
              },
            },
          ]}
          buttons={[
            {
              type: "submit",
              children: "Agregar invitación",
              className: "w-full",
              size: "sm",
              variant: "light",
              color: "blue4",
            },
          ]}
        />

        {invitations.length > 0 && (
          <div className="flex flex-col gap-3 mt-6">
            <AtTypographic level="h3" color="neutral2">
              Invitaciones agregadas
            </AtTypographic>
            <div className="flex flex-col gap-2 pr-2 max-h-[200px] overflow-y-auto custom-scrollbar">
              {invitations.map((invitation) => (
                <div
                  key={invitation.id}
                  className="flex justify-between items-center gap-3 bg-light-neutral8 p-2 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <AtIcon
                      library="heroicons"
                      name="CheckCircleIcon"
                      variant="outline"
                      size={20}
                      className="text-green-500"
                    />
                    <div>
                      <AtTypographic level="p" color="neutral1">
                        {invitation.email}
                      </AtTypographic>
                      <AtTypographic level="p" color="neutral4">
                        {rols.find((r) => r.value === invitation.rol)?.label}
                      </AtTypographic>
                    </div>
                  </div>
                  <AtButton
                    isIconOnly
                    variant="light"
                    color="fbRed1"
                    onPress={() => handleRemoveInvitation(invitation.id)}
                    icon={{
                      library: "heroicons",
                      name: "TrashIcon",
                      variant: "outline",
                      size: 20,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3 mt-6">
          <AtButton
            className="rounded-lg w-full"
            size="lg"
            variant="solid"
            color="blue4"
            onPress={handleSendInvitations}
            isDisabled={invitations.length === 0 || isLoading}
            isLoading={isLoading}
          >
            Enviar invitación y finalizar
          </AtButton>

          <AtButton
            className="rounded-lg w-full"
            size="lg"
            variant="light"
            color="blue1"
            onPress={handleSkipToLogin}
          >
            Finalizar sin agregar colaborador
          </AtButton>
        </div>
      </div>
    </div>
  );
};

export default NewEnterprice;
