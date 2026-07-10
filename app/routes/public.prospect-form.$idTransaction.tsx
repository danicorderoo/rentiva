import { useParams } from "@remix-run/react";
import { ApolloProvider } from "@apollo/client/react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { useLazyQuery, useMutation } from "@apollo/client/index";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { Checkbox } from "@heroui/checkbox";
import { OrForm } from "~/lib/atomic/organisms";
import { AtButton, AtIcon, AtLoader, AtTypographic } from "~/lib/atomic/atoms";
import { usePublicApolloClient } from "~/hooks";
import { FormBanner } from "~/components";
import { moneyRules } from "~/utils/validation";
import { CREATE_PUBLIC_FISIC_PROSPECT } from "~/api/prospect/mutations";
import {
  ClientMaritalStatus,
  FisicProspectInput,
  type CreatePublicFisicProspectResponse,
  type CreatePublicFisicProspectVariables,
} from "~/api/prospect/types";
import { VALIDATE_PUBLIC_FORM_TOKEN } from "~/api/owner/queries";
import type {
  ValidatePublicFormTokenData,
  ValidatePublicFormTokenVariables,
} from "~/api/owner/types";

// ─── Types ───────────────────────────────────────────────────────────────────

interface ProspectFormValues {
  // 1. Datos personales
  name: string;
  surename: string;
  email: string;
  phone: string;
  localPhone?: string;
  maritalStatus?: ClientMaritalStatus;
  // 2. Datos de vivienda
  numberOfOccupants?: number;
  numberOfAdults?: number;
  // 3. Datos laborales
  occupation?: string;
  companyName?: string;
  monthlyIncome?: number;
}

const maritalStatusOptions = [
  { value: "SINGLE", label: "Soltero/a" },
  { value: "MARRIED", label: "Casado/a" },
  { value: "DIVORCED", label: "Divorciado/a" },
  { value: "SEPARATED", label: "Separado/a" },
  { value: "WIDOWED", label: "Viudo/a" },
];

// ─── Main Form Content ─────────────────────────────────────────────────────────

export function ProspectFormContent({
  workspaceId,
  prefilledEmail,
}: {
  // workspaceId obtenido al validar el token del link, requerido por
  // createPublicFisicProspect.
  workspaceId: string;
  /**
   * Correo definido por la inmobiliaria al compartir el formulario (link
   * tokenizado del inquilino): viene pre-llenado y no se puede modificar.
   */
  prefilledEmail?: string | null;
}) {
  const form = useForm<ProspectFormValues>({
    mode: "onChange",
    defaultValues: { email: prefilledEmail ?? "" },
  });

  const [createProspect, { loading }] = useMutation<
    CreatePublicFisicProspectResponse,
    CreatePublicFisicProspectVariables
  >(CREATE_PUBLIC_FISIC_PROSPECT);

  const [submitted, setSubmitted] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // El correo lo define la inmobiliaria al compartir el link: pre-llenado y de
  // solo lectura.
  useEffect(() => {
    if (prefilledEmail) {
      form.setValue("email", prefilledEmail, { shouldValidate: true });
    }
  }, [prefilledEmail]);

  const inputsPersonal = useMemo(
    () => [
      // ── 1. Datos personales ──────────────────────────────────────────────
      {
        type: "component",
        name: "banner-1",
        component: FormBanner,
        componentProps: { number: 1, title: "Datos personales" },
      },
      [
        {
          type: "text",
          name: "name",
          variant: "bordered",
          input: { placeholder: "Ingresa tu nombre" },
          labeled: { label: { title: "Nombre" }, required: true },
          rules: {
            required: "Campo requerido",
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
        // Correo pre-llenado vía validatePublicFormToken: no editable.
        input: { placeholder: "correo@ejemplo.com", isReadOnly: true },
        labeled: { label: { title: "Correo electrónico" }, required: true },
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
          name: "phone",
          variant: "bordered",
          input: { placeholder: "Teléfono celular" },
          labeled: { label: { title: "Teléfono celular" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" },
          },
        },
        {
          type: "text",
          name: "localPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono local (opcional)" },
          labeled: { label: { title: "Teléfono local" } },
          rules: {
            pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" },
          },
        },
      ],
      {
        type: "select",
        name: "maritalStatus",
        variant: "bordered",
        input: { placeholder: "Selecciona tu estado civil" },
        labeled: { label: { title: "Estado civil" } },
        options: maritalStatusOptions,
      },
    ],
    [],
  );

  const inputsHousing = useMemo(
    () => [
      // ── 2. Datos de vivienda ─────────────────────────────────────────────
      {
        type: "component",
        name: "banner-2",
        component: FormBanner,
        componentProps: { number: 2, title: "Datos de vivienda" },
      },
      [
        {
          type: "number",
          name: "numberOfOccupants",
          variant: "bordered",
          input: { placeholder: "¿Cuántas personas vivirán?" },
          labeled: { label: { title: "Número de ocupantes" } },
          rules: {
            min: { value: 1, message: "Debe ser mayor a 0" },
          },
        },
        {
          type: "number",
          name: "numberOfAdults",
          variant: "bordered",
          input: { placeholder: "¿Cuántos adultos?" },
          labeled: { label: { title: "Número de adultos" } },
          rules: {
            min: { value: 1, message: "Debe ser mayor a 0" },
          },
        },
      ],
    ],
    [],
  );

  const inputsWork = useMemo(
    () => [
      // ── 3. Datos laborales ───────────────────────────────────────────────
      {
        type: "component",
        name: "banner-3",
        component: FormBanner,
        componentProps: { number: 3, title: "Datos laborales" },
      },
      [
        {
          type: "text",
          name: "occupation",
          variant: "bordered",
          input: { placeholder: "Ej: Ingeniero, Contador, etc." },
          labeled: { label: { title: "Ocupación" } },
        },
        {
          type: "text",
          name: "companyName",
          variant: "bordered",
          input: { placeholder: "Nombre de la empresa" },
          labeled: { label: { title: "Empresa" } },
        },
      ],
      {
        type: "number",
        name: "monthlyIncome",
        variant: "bordered",
        input: { placeholder: "Ingreso mensual aproximado" },
        labeled: { label: { title: "Ingreso mensual" } },
        rules: moneyRules({ required: false }),
      },
    ],
    [],
  );

  const onSubmit = async (values: ProspectFormValues) => {
    if (!workspaceId) {
      addToast({
        title: "Error",
        description:
          "No se pudo validar el formulario. Verifica el enlace o intenta más tarde.",
        color: "danger",
        timeout: 4000,
      });
      return;
    }
    try {
      const input: FisicProspectInput = {
        // El backend deriva el contexto real del workspaceId; el prospect
        // público no tiene una transacción asociada todavía.
        transactionId: "public-form",
        basicData: {
          name: values.name,
          surename: values.surename,
          email: values.email,
          phone: values.phone,
          localPhone: values.localPhone,
        },
        maritalStatus: values.maritalStatus || undefined,
        numberOfOccupants: values.numberOfOccupants
          ? Number(values.numberOfOccupants)
          : undefined,
        numberOfAdults: values.numberOfAdults
          ? Number(values.numberOfAdults)
          : undefined,
        workData: {
          occupation: values.occupation || undefined,
          companyName: values.companyName || undefined,
          monthlyIncome: values.monthlyIncome
            ? Number(values.monthlyIncome)
            : undefined,
        },
      };

      await createProspect({ variables: { data: input, workspaceId } });

      addToast({
        title: "Formulario enviado",
        description: "Tus datos han sido enviados correctamente.",
        color: "success",
        timeout: 4000,
      });
      setSubmitted(true);
    } catch (error) {
      console.error("Error creating prospect:", error);
      addToast({
        title: "Error",
        description: "No se pudo enviar la solicitud. Intenta nuevamente.",
        color: "danger",
        timeout: 4000,
      });
    }
  };

  if (submitted) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-rentiva.svg"
                alt="Logo"
                className="w-auto h-9"
              />
              <div>
                <AtTypographic level="h1" color="neutral2">
                  Solicitud de arrendamiento
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para continuar con tu solicitud.
                </AtTypographic>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-white shadow-sm px-4 py-2 rounded-xl">
              <AtTypographic level="span" className="px-2 text-gray-400">
                Datos
              </AtTypographic>
              <AtTypographic level="span" className="px-2 text-gray-900">
                Enviado
              </AtTypographic>
            </div>
          </div>
          <Card className="shadow-none">
            <CardBody className="flex flex-col items-center gap-6 px-8 py-12">
              <AtIcon
                name="material-symbols:check-circle-outline"
                color="green1"
                className="text-6xl"
              />
              <AtTypographic level="h2" color="neutral2" className="text-center">
                ¡Formulario enviado correctamente!
              </AtTypographic>
              <AtTypographic
                level="p"
                className="max-w-md text-gray-600 text-center"
              >
                Tus datos han sido recibidos. El equipo de RG revisará tu
                información y se pondrá en contacto contigo.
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

  return (
    <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
      <div className="mx-auto max-w-[911px]">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <img src="/images/logo-rentiva.svg" alt="Logo" className="w-auto h-9" />
            <div>
              <AtTypographic level="h1" color="neutral2">
                Solicitud de arrendamiento
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa tus datos para continuar con tu solicitud.
              </AtTypographic>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-white shadow-sm px-4 py-2 rounded-xl">
            <AtTypographic level="span" className="px-2 text-gray-900">
              Datos
            </AtTypographic>
            <AtTypographic level="span" className="px-2 text-gray-400">
              Pendiente
            </AtTypographic>
          </div>
        </div>
        <Card className="shadow-xl">
          <CardBody className="p-6">
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <OrForm form={form} inputs={inputsPersonal as any} />
              <OrForm form={form} inputs={inputsHousing as any} />
              <OrForm form={form} inputs={inputsWork as any} />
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
                    de Rentiva{" "}
                    <AtTypographic level="span" className="text-red-500">
                      *
                    </AtTypographic>
                  </AtTypographic>
                </Checkbox>
              </div>
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <AtIcon name="material-symbols:lock-outline" color="neutral1" />
                <AtTypographic level="span">
                  <strong>Tu información está protegida</strong> y sólo será
                  utilizada para esta operación inmobiliaria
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
                  Enviar formulario
                </AtButton>
              </div>
            </form>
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

// ─── Gateway: valida el token del link y pre-llena el correo ───────────────────

function ProspectFormGate({ idTransaction }: { idTransaction: string }) {
  const [validatePublicFormToken] = useLazyQuery<
    ValidatePublicFormTokenData,
    ValidatePublicFormTokenVariables
  >(VALIDATE_PUBLIC_FORM_TOKEN);

  const [validatingToken, setValidatingToken] = useState(true);
  const [tokenInvalid, setTokenInvalid] = useState(false);
  const [tokenData, setTokenData] = useState<{
    workspaceId: string;
    email: string | null;
  } | null>(null);

  useEffect(() => {
    const handleInvalid = (message?: string) => {
      setTokenInvalid(true);
      addToast({
        title: "Enlace no válido",
        description:
          message || "El enlace del formulario es inválido o ha expirado.",
        color: "danger",
        timeout: 5000,
      });
    };

    if (!idTransaction) {
      setValidatingToken(false);
      handleInvalid();
      return;
    }

    validatePublicFormToken({ variables: { token: idTransaction } })
      .then((res) => {
        const data = res.data?.validatePublicFormToken;
        // El servidor devuelve null + error (UNAUTHORIZED) si el token es
        // inválido o expiró.
        if (res.error || !data?.workspaceId) {
          handleInvalid(res.error?.message);
          return;
        }
        setTokenData({
          workspaceId: data.workspaceId,
          email: data.email ?? null,
        });
      })
      .catch((err) => {
        console.error("Error validando el token del formulario:", err);
        handleInvalid(err?.graphQLErrors?.[0]?.message);
      })
      .finally(() => setValidatingToken(false));
  }, [idTransaction]);

  // Mientras se valida el token del link no mostramos el formulario.
  if (validatingToken) {
    return (
      <div className="flex justify-center items-center bg-light-blue8 min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  // Token inválido o expirado: no se permite llenar el formulario.
  if (tokenInvalid || !tokenData) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex items-center gap-4 mb-10">
            <img src="/images/logo-rentiva.svg" alt="Logo" className="w-auto h-9" />
            <div>
              <AtTypographic level="h1" color="neutral2">
                Solicitud de arrendamiento
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa tus datos para continuar con tu solicitud.
              </AtTypographic>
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
                Enlace inválido o expirado
              </AtTypographic>
              <AtTypographic
                level="p"
                className="max-w-md text-gray-600 text-center"
              >
                El enlace del formulario no es válido o ya expiró. Solicita al
                equipo de RG un nuevo enlace para completar tu información.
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

  return (
    <ProspectFormContent
      workspaceId={tokenData.workspaceId}
      prefilledEmail={tokenData.email}
    />
  );
}

// ─── Route Export ─────────────────────────────────────────────────────────────

export default function PublicProspectForm() {
  const { idTransaction } = useParams<{ idTransaction: string }>();
  const client = usePublicApolloClient();

  if (!client || !idTransaction) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  return (
    <ApolloProvider client={client}>
      <ProspectFormGate idTransaction={idTransaction} />
    </ApolloProvider>
  );
}
