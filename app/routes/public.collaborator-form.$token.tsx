import { useParams, useNavigate } from "@remix-run/react";
import { ApolloProvider } from "@apollo/client/react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { OrForm } from "~/lib/atomic/organisms";
import { AtButton, AtChip, AtIcon, AtLoader, AtTypographic } from "~/lib/atomic/atoms";
import { Checkbox } from "@heroui/checkbox";
import { usePublicApolloClient } from "~/hooks";
import { useMutation } from "@apollo/client/index";
import {
  VALIDATE_INVITATION_TOKEN,
  REGISTER_USER_MUTATION,
} from "~/api/auth/mutations";
import {
  ValidateInvitationTokenData,
  RegisterUserMutationVariables,
} from "~/api/auth/types";

interface CollaboratorFormData {
  name: string;
  surename: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function CollaboratorFormContent({ token }: { token: string }) {
  const navigate = useNavigate();
  const form = useForm<CollaboratorFormData>({
    mode: "onChange",
    defaultValues: {
      name: "",
      surename: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const [tokenData, setTokenData] = useState<
    ValidateInvitationTokenData["validateInvitationToken"] | null
  >(null);
  const [isValidating, setIsValidating] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [validateToken] = useMutation<ValidateInvitationTokenData>(
    VALIDATE_INVITATION_TOKEN,
  );
  const [registerUser, { loading }] = useMutation<
    void,
    RegisterUserMutationVariables
  >(REGISTER_USER_MUTATION);

  useEffect(() => {
    const validateInvitationToken = async () => {
      if (!token) {
        addToast({
          title: "Error",
          description: "Token de invitación no válido",
          color: "danger",
          timeout: 4000,
        });
        setIsValidating(false);
        return;
      }

      try {
        const result = await validateToken({
          variables: { token },
        });

        if (result.data?.validateInvitationToken) {
          const data = result.data.validateInvitationToken;
          setTokenData(data);

          // Pre-llenar el formulario con los datos del token
          form.setValue("email", data.metadata.email);
          form.setValue("name", data.metadata.name || "");
          form.setValue("surename", data.metadata.surename || "");
        } else {
          addToast({
            title: "Error",
            description: "Token inválido o expirado",
            color: "danger",
            timeout: 4000,
          });
        }
      } catch (error: any) {
        console.error("Error validating token:", error);
        addToast({
          title: "Error",
          description:
            error?.graphQLErrors?.[0]?.message || "Token inválido o expirado",
          color: "danger",
          timeout: 4000,
        });
      } finally {
        setIsValidating(false);
      }
    };

    validateInvitationToken();
  }, [token]);

  const onSubmit = async (data: CollaboratorFormData) => {
    if (!tokenData) {
      addToast({
        title: "Error",
        description: "No hay datos de invitación válidos",
        color: "danger",
        timeout: 4000,
      });
      return;
    }

    if (data.password !== data.confirmPassword) {
      addToast({
        title: "Error",
        description: "Las contraseñas no coinciden",
        color: "danger",
        timeout: 4000,
      });
      return;
    }

    try {
      await registerUser({
        variables: {
          data: {
            name: data.name,
            surename: data.surename,
            email: data.email,
            phone: "",
            password: data.password,
            workspaceId: tokenData.metadata.workspaceId,
            role: tokenData.metadata.role,
            registrationType: "EMAIL",
          },
        },
      });

      addToast({
        title: "¡Éxito!",
        description: "Tu cuenta ha sido creada exitosamente",
        color: "success",
        timeout: 4000,
      });

      setSubmitted(true);

      // Redirigir al login después de 3 segundos
      setTimeout(() => {
        navigate("/auth/login");
      }, 3000);
    } catch (error: any) {
      console.error("Error registering user:", error);
      const errorMessage =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "No se pudo crear la cuenta. Intenta nuevamente.";

      addToast({
        title: "Error",
        description: errorMessage,
        color: "danger",
        timeout: 4000,
      });
    }
  };

  // --- Loading validation ---
  if (isValidating) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  // --- Invalid token ---
  if (!tokenData) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Registro de Colaborador
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para unirte al equipo.
                </AtTypographic>
              </div>
            </div>
          </div>

          <Card className="shadow-none">
            <CardBody className="flex flex-col items-center gap-6 px-8 py-12">
              <AtIcon
                name="material-symbols:error-outline"
                color="fbRed1"
                className="text-6xl"
              />
              <AtTypographic level="h2" color="neutral2" className="text-center">
                Invitación inválida o expirada
              </AtTypographic>
              <AtTypographic
                level="p"
                className="max-w-md text-gray-600 text-center"
              >
                El enlace de invitación no es válido o ya expiró. Contacta con el
                administrador para obtener una nueva invitación.
              </AtTypographic>
            </CardBody>
          </Card>
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  // --- Success view ---
  if (submitted) {
    const fullName = `${form.getValues("name")} ${form.getValues("surename")}`;
    const roleName =
      tokenData.metadata.role === "ADVISER" ? "Agente" : "Gerente";

    return (
      <div className="relative bg-light-neutral9 px-4 py-12 min-h-screen">
        <div className="mx-auto w-full max-w-[911px]">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Registro de Colaborador
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Tu cuenta ha sido creada exitosamente.
                </AtTypographic>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-gray-100 px-4 py-2 rounded-xl">
              <AtTypographic level="span" className="px-2 text-gray-400">Registro</AtTypographic>
              <AtTypographic level="span" className="px-2 text-gray-900">
                Completado
              </AtTypographic>
            </div>
          </div>

          <div className="flex items-center gap-12">
            <div className="flex-shrink-0 rounded-2xl w-[300px] h-[420px] overflow-hidden">
              <img
                src="/images/approved.svg"
                alt="Aprobado"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-5">
              <AtTypographic level="h2" className="text-gray-900">
                ¡Bienvenido al equipo!
              </AtTypographic>
              <div className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg">
                <AtTypographic level="span" className="text-gray-800">
                  Cuenta creada exitosamente
                </AtTypographic>
                <AtChip variant="solid" color="green1" radius="sm">
                  Completado
                </AtChip>
              </div>
              <div>
                <AtTypographic level="p" className="text-gray-900">{fullName}</AtTypographic>
                <AtTypographic level="p" className="text-gray-500">{roleName}</AtTypographic>
              </div>
              <AtTypographic level="p" className="text-gray-600 leading-relaxed">
                Tu cuenta ha sido creada exitosamente. Serás redirigido al
                inicio de sesión en unos momentos.
              </AtTypographic>
            </div>
          </div>
        </div>
        <img
          src="/images/public.svg"
          alt=""
          className="right-10 bottom-0 fixed opacity-20 w-80 pointer-events-none"
        />
      </div>
    );
  }

  // --- Main form ---
  const roleName = tokenData.metadata.role === "ADVISER" ? "Agente" : "Gerente";

  const inputs = [
    [
      {
        type: "text",
        name: "name",
        variant: "bordered",
        input: { placeholder: "Ingresa tu nombre" },
        labeled: { label: { title: "Nombre" }, required: true },
        rules: {
          required: "Campo requerido",
          minLength: { value: 2, message: "Mínimo 2 caracteres" },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
            message: "Solo se permiten letras",
          },
        },
      },
      {
        type: "text",
        name: "surename",
        variant: "bordered",
        input: { placeholder: "Ingresa tu apellido" },
        labeled: { label: { title: "Apellido" }, required: true },
        rules: {
          required: "Campo requerido",
          minLength: { value: 2, message: "Mínimo 2 caracteres" },
          pattern: {
            value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
            message: "Solo se permiten letras",
          },
        },
      },
    ],
    {
      type: "text",
      name: "email",
      variant: "bordered",
      input: {
        placeholder: "correo@ejemplo.com",
        isReadOnly: true,
      },
      labeled: { label: { title: "Correo Electrónico" }, required: true },
      rules: {
        required: "Campo requerido",
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Correo inválido",
        },
      },
    },
    [
      {
        type: "text",
        name: "password",
        variant: "bordered",
        input: {
          placeholder: "Crea una contraseña segura",
          type: "password",
        },
        labeled: { label: { title: "Contraseña" }, required: true },
        rules: {
          required: "Campo requerido",
          minLength: {
            value: 6,
            message: "La contraseña debe tener al menos 6 caracteres",
          },
        },
      },
      {
        type: "text",
        name: "confirmPassword",
        variant: "bordered",
        input: {
          placeholder: "Confirma tu contraseña",
          type: "password",
        },
        labeled: { label: { title: "Confirmar Contraseña" }, required: true },
        rules: {
          required: "Campo requerido",
          validate: (value: string) =>
            value === form.getValues("password") ||
            "Las contraseñas no coinciden",
        },
      },
    ],
  ] as any;

  return (
    <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
      <div className="mx-auto max-w-[911px]">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <img src="/images/logo-rentiva.svg" alt="Logo" className="w-auto h-9" />
            <div>
              <AtTypographic level="h1" color="neutral2">
                Registro de Colaborador
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Has sido invitado como {roleName}
              </AtTypographic>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-white shadow-sm px-4 py-2 rounded-xl">
            <AtTypographic level="span" className="px-2 text-gray-900">
              Registro
            </AtTypographic>
            <AtTypographic level="span" className="px-2 text-gray-400">Completado</AtTypographic>
          </div>
        </div>

        <Card className="shadow-xl">
          <CardBody className="p-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <OrForm form={form as any} inputs={inputs} />

              <div className="flex items-start gap-2">
                <Checkbox
                  isSelected={acceptedTerms}
                  onValueChange={setAcceptedTerms}
                  color="primary"
                >
                  <AtTypographic level="span" className="text-gray-700">
                    Acepto los{" "}
                    <a href="#" className="font-medium text-blue-600 underline">
                      términos y condiciones
                    </a>{" "}
                    y el{" "}
                    <a href="#" className="font-medium text-blue-600 underline">
                      aviso de privacidad
                    </a>{" "}
                    de Rentiva <AtTypographic level="span" className="text-red-500">*</AtTypographic>
                  </AtTypographic>
                </Checkbox>
              </div>

              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <AtIcon name="material-symbols:lock-outline" color="neutral1" />
                <AtTypographic level="span">
                  <strong>Tu información está protegida</strong> y sólo será
                  utilizada para crear tu cuenta
                </AtTypographic>
              </div>

              <div className="flex justify-between items-center pt-1">
                <AtTypographic level="span" className="text-red-500">
                  * Campos obligatorios
                </AtTypographic>
                <AtButton
                  type="submit"
                  color="blue4"
                  variant="solid"
                  size="md"
                  isLoading={loading}
                  isDisabled={!acceptedTerms}
                >
                  Crear cuenta
                </AtButton>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
      <img
        src="/images/public.svg"
        alt=""
        className="right-0 bottom-0 fixed opacity-20 w-80 pointer-events-none"
      />
    </div>
  );
}

export default function PublicCollaboratorForm() {
  const { token } = useParams<{ token: string }>();
  const client = usePublicApolloClient();

  if (!client || !token) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <ApolloProvider client={client}>
      <CollaboratorFormContent token={token} />
    </ApolloProvider>
  );
}
