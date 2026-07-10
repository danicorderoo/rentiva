import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { Checkbox } from "@heroui/checkbox";
import { useMutation } from "@apollo/client/index";
import { OrForm, type OrFormProps } from "~/lib/atomic/organisms";
import { AtButton, AtIcon, AtTypographic } from "~/lib/atomic/atoms";
import { BankNameField, FormBanner } from "~/components";
import { createPostalCodeFields } from "~/utils/forms/addressFields";
import { CREATE_PUBLIC_MORAL_OWNER } from "~/api/owner/mutations";
import type {
  CreatePublicMoralOwnerResponse,
  CreatePublicMoralOwnerVariables,
} from "~/api/owner/types";

// ─── Types ───────────────────────────────────────────────────────────────────

interface MoralOwnerFormValues {
  // 1. Datos de la empresa
  name: string; // nombre comercial
  legalName: string; // razón social
  companyPhone: string; // teléfono de la empresa
  email: string; // correo (pre-llenado, no editable)
  // 2. Representante legal
  repName: string;
  repSurename: string;
  repRfc?: string;
  repLocalPhone?: string;
  repPhone: string; // celular del representante
  // 3. Domicilio fiscal
  fiscalAddress: {
    street: string;
    exteriorNumber: string;
    interiorNumber?: string;
    zipCode: string;
    neighborhood: string;
    municipality: string;
    state: string;
  };
  // 4. Datos bancarios
  isCashPayment: boolean;
  bankHolder?: string;
  bankName?: string;
  accountNumber?: string;
  clabe?: string;
}

// Domicilio fiscal validado por código postal (autocompleta estado, demarcación
// y colonia).
const moralFiscalAddress = createPostalCodeFields({
  groupKey: "publicMoralFiscalAddress",
  zipFieldName: "fiscalAddress.zipCode",
  stateFieldName: "fiscalAddress.state",
  municipalityFieldName: "fiscalAddress.municipality",
  neighborFieldName: "fiscalAddress.neighborhood",
  municipalityLabel: "Demarcación",
  required: true,
});

// ─── Component ─────────────────────────────────────────────────────────────────

export function MoralOwnerForm({
  workspaceId,
  clientId,
  email,
}: {
  workspaceId: string;
  clientId: string | null;
  email: string | null;
}) {
  const form = useForm<MoralOwnerFormValues>({
    mode: "onChange",
    defaultValues: {
      // Correo definido por la inmobiliaria (viene del token, no editable).
      email: email ?? "",
      isCashPayment: false,
    },
  });

  const [createPublicMoralOwner, { loading }] = useMutation<
    CreatePublicMoralOwnerResponse,
    CreatePublicMoralOwnerVariables
  >(CREATE_PUBLIC_MORAL_OWNER);

  const [submitted, setSubmitted] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const isCashPayment = form.watch("isCashPayment");

  const inputsCompany = useMemo(
    () => [
      // ── 1. Datos de la empresa ───────────────────────────────────────────
      {
        type: "component",
        name: "banner-1",
        component: FormBanner,
        componentProps: { number: 1, title: "Datos de la empresa" },
      },
      [
        {
          type: "text",
          name: "name",
          variant: "bordered",
          input: { placeholder: "Nombre comercial" },
          labeled: { label: { title: "Nombre comercial" }, required: true },
          rules: { required: "Campo requerido" },
        },
        {
          type: "text",
          name: "legalName",
          variant: "bordered",
          input: { placeholder: "Razón social" },
          labeled: { label: { title: "Razón social" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      [
        {
          type: "text",
          name: "companyPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono de la empresa" },
          labeled: { label: { title: "Teléfono" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
          },
        },
        {
          type: "text",
          name: "email",
          variant: "bordered",
          // Correo que la inmobiliaria definió al enviar el formulario: viene
          // pre-llenado (vía validatePublicFormToken) y no se puede modificar.
          input: { placeholder: "Correo electrónico", isReadOnly: true },
          labeled: { label: { title: "Correo electrónico" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Correo inválido",
            },
          },
        },
      ],
    ] as OrFormProps<MoralOwnerFormValues>["inputs"],
    [],
  );

  const inputsRepresentative = useMemo(
    () => [
      // ── 2. Representante legal ────────────────────────────────────────────
      {
        type: "component",
        name: "banner-2",
        component: FormBanner,
        componentProps: { number: 2, title: "Representante legal" },
      },
      [
        {
          type: "text",
          name: "repName",
          variant: "bordered",
          input: { placeholder: "Nombre(s)" },
          labeled: { label: { title: "Nombre(s)" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: {
              value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
              message: "Solo letras",
            },
          },
        },
        {
          type: "text",
          name: "repSurename",
          variant: "bordered",
          input: { placeholder: "Apellidos" },
          labeled: { label: { title: "Apellidos" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: {
              value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]+$/,
              message: "Solo letras",
            },
          },
        },
      ],
      [
        {
          type: "text",
          name: "repRfc",
          variant: "bordered",
          input: { placeholder: "RFC (opcional)" },
          labeled: { label: { title: "RFC" } },
          rules: {
            pattern: {
              value: /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i,
              message: "RFC inválido",
            },
          },
        },
        {
          type: "text",
          name: "repLocalPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono local (opcional)" },
          labeled: { label: { title: "Teléfono local" } },
          rules: {
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
          },
        },
        {
          type: "text",
          name: "repPhone",
          variant: "bordered",
          input: { placeholder: "Celular" },
          labeled: { label: { title: "Celular" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" },
          },
        },
      ],
    ] as OrFormProps<MoralOwnerFormValues>["inputs"],
    [],
  );

  const inputsAddress = useMemo(
    () => [
      // ── 3. Domicilio fiscal ──────────────────────────────────────────────
      {
        type: "component",
        name: "banner-3",
        component: FormBanner,
        componentProps: { number: 3, title: "Domicilio fiscal" },
      },
      [
        {
          type: "text",
          name: "fiscalAddress.street",
          variant: "bordered",
          input: { placeholder: "Calle" },
          labeled: { label: { title: "Calle" }, required: true },
          rules: { required: "Campo requerido" },
        },
        {
          type: "text",
          name: "fiscalAddress.exteriorNumber",
          variant: "bordered",
          input: { placeholder: "Número exterior" },
          labeled: { label: { title: "Número exterior" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      [
        {
          type: "text",
          name: "fiscalAddress.interiorNumber",
          variant: "bordered",
          input: { placeholder: "Número interior (opcional)" },
          labeled: { label: { title: "Número interior" } },
        },
        moralFiscalAddress.zip,
      ],
      [
        moralFiscalAddress.state,
        moralFiscalAddress.municipality,
        moralFiscalAddress.colonia,
      ],
    ] as OrFormProps<MoralOwnerFormValues>["inputs"],
    [],
  );

  const inputsBank = useMemo(
    () => [
      // ── 4. Datos bancarios ───────────────────────────────────────────────
      {
        type: "component",
        name: "banner-4",
        component: FormBanner,
        componentProps: {
          number: 4,
          title: "Datos bancarios para depósito de renta",
        },
      },
      {
        type: "radio",
        name: "isCashPayment",
        labeled: {
          label: { title: "¿El pago será en efectivo?" },
          required: true,
        },
        defaultValue: false,
        options: [
          { value: true, label: "Sí" },
          { value: false, label: "No" },
        ],
      },
      // Los datos del banco solo aplican cuando el pago NO es en efectivo
      ...(!isCashPayment
        ? [
            [
              {
                type: "text",
                name: "bankHolder",
                variant: "bordered",
                input: { placeholder: "Titular de la cuenta" },
                labeled: { label: { title: "Titular" }, required: true },
                rules: { required: "Campo requerido" },
              },
              {
                type: "text",
                name: "clabe",
                variant: "bordered",
                input: { placeholder: "CLABE interbancaria (18 dígitos)" },
                labeled: { label: { title: "Número de CLABE" }, required: true },
                rules: {
                  required: "Campo requerido",
                  pattern: { value: /^\d{18}$/, message: "Debe tener 18 dígitos" },
                },
              },
            ],
            [
              {
                type: "component",
                name: "bankName",
                component: BankNameField,
                componentProps: { clabeField: "clabe" },
                labeled: { label: { title: "Banco" }, required: true },
                rules: { required: "Campo requerido" },
              },
              {
                type: "text",
                name: "accountNumber",
                variant: "bordered",
                input: { placeholder: "Número de cuenta" },
                labeled: {
                  label: { title: "Número de cuenta" },
                  required: true,
                },
                rules: { required: "Campo requerido" },
              },
            ],
          ]
        : []),
    ] as OrFormProps<MoralOwnerFormValues>["inputs"],
    [isCashPayment],
  );

  const onSubmit = async (values: MoralOwnerFormValues) => {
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
      await createPublicMoralOwner({
        variables: {
          workspaceId,
          input: {
            clientId: clientId ?? "",
            basicData: {
              name: values.name,
              legalName: values.legalName,
              email: values.email,
              phone: values.repPhone,
              localPhone: values.companyPhone,
            },
            address: {
              street: values.fiscalAddress.street,
              number: values.fiscalAddress.exteriorNumber,
              interior: values.fiscalAddress.interiorNumber ?? "",
              zip: values.fiscalAddress.zipCode,
              neighbor: values.fiscalAddress.neighborhood,
              territorialDivision: values.fiscalAddress.municipality,
              state: values.fiscalAddress.state,
              province: values.fiscalAddress.municipality,
              country: "Mexico",
              city: values.fiscalAddress.municipality,
            },
            isCashPayment: values.isCashPayment,
            representatives: [
              {
                name: values.repName,
                surename: values.repSurename,
                rfc: values.repRfc,
                localPhone: values.repLocalPhone,
                phone: values.repPhone,
              },
            ],
            documents: {},
            bankDetails: values.isCashPayment
              ? undefined
              : {
                  bankName: values.bankName,
                  holder: values.bankHolder,
                  accountNumber: values.accountNumber,
                  CLABE: values.clabe,
                },
          },
        },
      });
      addToast({
        title: "Formulario enviado",
        description: "Tus datos han sido enviados correctamente.",
        color: "success",
        timeout: 4000,
      });
      setSubmitted(true);
    } catch {
      addToast({
        title: "Error",
        description: "No se pudo enviar el formulario. Intenta nuevamente.",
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
                  Formulario del propietario
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa los datos de la empresa para continuar con la
                  operación.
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
                Formulario del propietario
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa los datos de la empresa para continuar con la operación.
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
              <OrForm form={form} inputs={inputsCompany} />
              <OrForm form={form} inputs={inputsRepresentative} />
              <OrForm form={form} inputs={inputsAddress} />
              <OrForm form={form} inputs={inputsBank} />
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
