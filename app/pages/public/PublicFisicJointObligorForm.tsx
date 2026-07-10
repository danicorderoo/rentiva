import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { Checkbox } from "@heroui/checkbox";
import { useMutation } from "@apollo/client/index";
import { OrForm, type OrFormProps } from "~/lib/atomic/organisms";
import { AtButton, AtIcon, AtTypographic } from "~/lib/atomic/atoms";
import { FormBanner } from "~/components";
import { ADD_PUBLIC_FISIC_OBLIGADO_SOLIDARIO } from "~/api/obligadoSolidario/mutations";
import {
  ClientMaritalStatus,
  type AddPublicFisicObligadoSolidarioVariables,
} from "~/api/obligadoSolidario/types";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FisicJointObligorFormValues {
  // 1. Datos personales (basicData)
  name: string;
  surename: string;
  email: string; // correo (pre-llenado, no editable)
  phone: string;
  localPhone?: string;
  nationality?: string;
  rfc: string;
  // 2. Estado civil y vivienda
  maritalStatus: ClientMaritalStatus;
  numberOfOccupants?: string;
  numberOfAdults?: string;
  // 3. Datos del cónyuge (solo si casado)
  spouseName?: string;
  spouseSurename?: string;
  spouseRfc?: string;
  spouseCellPhone?: string;
  spouseEmail?: string;
  // 4. Datos laborales (workData)
  occupation?: string;
  companyName?: string;
  companyPhone?: string;
  position?: string;
  monthlyIncome?: string;
  jobSeniority?: string;
  // 5. Referencia personal (references[0], opcional)
  refName?: string;
  refYearsKnown?: string;
  refPhone?: string;
  refRelation?: string;
  // 6. Último arrendador (lastOwner, opcional)
  lastOwnerName?: string;
  lastOwnerPhone?: string;
  lastOwnerTime?: string;
}

const maritalStatusOptions = [
  { value: ClientMaritalStatus.SINGLE, label: "Soltero/a" },
  { value: ClientMaritalStatus.MARRIED, label: "Casado/a" },
  { value: ClientMaritalStatus.DIVORCED, label: "Divorciado/a" },
  { value: ClientMaritalStatus.SEPARATED, label: "Separado/a" },
  { value: ClientMaritalStatus.WIDOWED, label: "Viudo/a" },
];

// ─── Component ─────────────────────────────────────────────────────────────────

export function FisicJointObligorForm({
  workspaceId,
  clientId,
  email,
}: {
  workspaceId: string;
  clientId: string | null;
  email: string | null;
}) {
  const form = useForm<FisicJointObligorFormValues>({
    mode: "onChange",
    defaultValues: {
      // Correo definido por la inmobiliaria (viene del token, no editable).
      email: email ?? "",
    },
  });

  const [addPublicFisicJointObligor, { loading }] = useMutation<
    { addPublicFisicObligadoSolidario: string },
    AddPublicFisicObligadoSolidarioVariables
  >(ADD_PUBLIC_FISIC_OBLIGADO_SOLIDARIO);

  const [submitted, setSubmitted] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // El cónyuge solo aplica para estado civil casado.
  const isMarried = form.watch("maritalStatus") === ClientMaritalStatus.MARRIED;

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
          name: "surename",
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
        {
          type: "text",
          name: "phone",
          variant: "bordered",
          input: { placeholder: "Celular" },
          labeled: { label: { title: "Celular" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" },
          },
        },
      ],
      [
        {
          type: "text",
          name: "localPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono local (opcional)" },
          labeled: { label: { title: "Teléfono local" } },
          rules: {
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
          },
        },
        {
          type: "text",
          name: "nationality",
          variant: "bordered",
          input: { placeholder: "Nacionalidad" },
          labeled: { label: { title: "Nacionalidad" } },
        },
        {
          type: "text",
          name: "rfc",
          variant: "bordered",
          input: { placeholder: "RFC" },
          labeled: { label: { title: "RFC" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: {
              value: /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i,
              message: "RFC inválido",
            },
          },
        },
      ],
    ] as OrFormProps<FisicJointObligorFormValues>["inputs"],
    [],
  );

  const inputsCivil = useMemo(
    () => [
      // ── 2. Estado civil y vivienda ───────────────────────────────────────
      {
        type: "component",
        name: "banner-2",
        component: FormBanner,
        componentProps: { number: 2, title: "Estado civil y vivienda" },
      },
      [
        {
          type: "select",
          name: "maritalStatus",
          variant: "bordered",
          input: { placeholder: "Selecciona una opción" },
          labeled: { label: { title: "Estado civil" }, required: true },
          rules: { required: "Campo requerido" },
          options: maritalStatusOptions,
        },
        {
          type: "number",
          name: "numberOfOccupants",
          variant: "bordered",
          input: { placeholder: "N° de habitantes" },
          labeled: { label: { title: "N° de habitantes" } },
        },
        {
          type: "number",
          name: "numberOfAdults",
          variant: "bordered",
          input: { placeholder: "N° de adultos" },
          labeled: { label: { title: "N° de adultos" } },
        },
      ],
    ] as OrFormProps<FisicJointObligorFormValues>["inputs"],
    [],
  );

  const inputsSpouse = useMemo(
    () =>
      (isMarried
        ? [
            // ── 3. Datos del cónyuge (solo casado) ───────────────────────────
            {
              type: "component",
              name: "banner-3",
              component: FormBanner,
              componentProps: { number: 3, title: "Datos del cónyuge" },
            },
            [
              {
                type: "text",
                name: "spouseName",
                variant: "bordered",
                input: { placeholder: "Nombre(s)" },
                labeled: { label: { title: "Nombre(s)" }, required: true },
                rules: { required: "Campo requerido" },
              },
              {
                type: "text",
                name: "spouseSurename",
                variant: "bordered",
                input: { placeholder: "Apellidos" },
                labeled: { label: { title: "Apellidos" }, required: true },
                rules: { required: "Campo requerido" },
              },
            ],
            [
              {
                type: "text",
                name: "spouseRfc",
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
                name: "spouseCellPhone",
                variant: "bordered",
                input: { placeholder: "Celular (opcional)" },
                labeled: { label: { title: "Celular" } },
                rules: {
                  pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" },
                },
              },
              {
                type: "text",
                name: "spouseEmail",
                variant: "bordered",
                input: { placeholder: "Correo (opcional)" },
                labeled: { label: { title: "Correo" } },
                rules: {
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Correo inválido",
                  },
                },
              },
            ],
          ]
        : []) as OrFormProps<FisicJointObligorFormValues>["inputs"],
    [isMarried],
  );

  const inputsWork = useMemo(
    () => [
      // ── 4. Datos laborales ───────────────────────────────────────────────
      {
        type: "component",
        name: "banner-4",
        component: FormBanner,
        componentProps: { number: 4, title: "Datos laborales" },
      },
      [
        {
          type: "text",
          name: "occupation",
          variant: "bordered",
          input: { placeholder: "Ocupación" },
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
      [
        {
          type: "text",
          name: "companyPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono de la empresa" },
          labeled: { label: { title: "Teléfono de la empresa" } },
          rules: {
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
          },
        },
        {
          type: "text",
          name: "position",
          variant: "bordered",
          input: { placeholder: "Puesto" },
          labeled: { label: { title: "Puesto" } },
        },
      ],
      [
        {
          type: "number",
          name: "monthlyIncome",
          variant: "bordered",
          input: { placeholder: "Ingreso mensual" },
          labeled: { label: { title: "Ingreso mensual" } },
        },
        {
          type: "text",
          name: "jobSeniority",
          variant: "bordered",
          input: { placeholder: "Ej: 3 años" },
          labeled: { label: { title: "Antigüedad" } },
        },
      ],
    ] as OrFormProps<FisicJointObligorFormValues>["inputs"],
    [],
  );

  const inputsReference = useMemo(
    () => [
      // ── 5. Referencia personal (opcional) ────────────────────────────────
      {
        type: "component",
        name: "banner-5",
        component: FormBanner,
        componentProps: { number: 5, title: "Referencia personal (opcional)" },
      },
      [
        {
          type: "text",
          name: "refName",
          variant: "bordered",
          input: { placeholder: "Nombre completo" },
          labeled: { label: { title: "Nombre" } },
        },
        {
          type: "text",
          name: "refPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono" },
          labeled: { label: { title: "Teléfono" } },
          rules: {
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
          },
        },
      ],
      [
        {
          type: "number",
          name: "refYearsKnown",
          variant: "bordered",
          input: { placeholder: "Años de conocerse" },
          labeled: { label: { title: "Años de conocerse" } },
        },
        {
          type: "text",
          name: "refRelation",
          variant: "bordered",
          input: { placeholder: "Relación" },
          labeled: { label: { title: "Relación" } },
        },
      ],
    ] as OrFormProps<FisicJointObligorFormValues>["inputs"],
    [],
  );

  const inputsLastOwner = useMemo(
    () => [
      // ── 6. Último arrendador (opcional) ──────────────────────────────────
      {
        type: "component",
        name: "banner-6",
        component: FormBanner,
        componentProps: { number: 6, title: "Último arrendador (opcional)" },
      },
      [
        {
          type: "text",
          name: "lastOwnerName",
          variant: "bordered",
          input: { placeholder: "Nombre del arrendador" },
          labeled: { label: { title: "Nombre" } },
        },
        {
          type: "text",
          name: "lastOwnerPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono" },
          labeled: { label: { title: "Teléfono" } },
          rules: {
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
          },
        },
        {
          type: "text",
          name: "lastOwnerTime",
          variant: "bordered",
          input: { placeholder: "Ej: 2 años" },
          labeled: { label: { title: "Tiempo de renta" } },
        },
      ],
    ] as OrFormProps<FisicJointObligorFormValues>["inputs"],
    [],
  );

  const onSubmit = async (values: FisicJointObligorFormValues) => {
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
    const hasReference =
      values.refName || values.refPhone || values.refYearsKnown || values.refRelation;
    const hasLastOwner =
      values.lastOwnerName || values.lastOwnerPhone || values.lastOwnerTime;
    try {
      await addPublicFisicJointObligor({
        variables: {
          workspaceId,
          data: {
            // El backend deriva el contexto real del workspaceId; prospectId es
            // el inquilino al que se liga (clientId del token).
            transactionId: "public-form",
            prospectId: clientId ?? "",
            obligadoSolidarioData: [
              {
                basicData: {
                  name: values.name,
                  surename: values.surename,
                  email: values.email,
                  phone: values.phone,
                  localPhone: values.localPhone,
                  nationality: values.nationality,
                  rfc: values.rfc,
                },
                maritalStatus: values.maritalStatus,
                numberOfOccupants: values.numberOfOccupants
                  ? Number(values.numberOfOccupants)
                  : undefined,
                numberOfAdults: values.numberOfAdults
                  ? Number(values.numberOfAdults)
                  : undefined,
                spouse: isMarried
                  ? {
                      name: values.spouseName,
                      surename: values.spouseSurename,
                      rfc: values.spouseRfc,
                      cellPhone: values.spouseCellPhone,
                      email: values.spouseEmail,
                    }
                  : undefined,
                workData: {
                  occupation: values.occupation,
                  companyName: values.companyName,
                  companyPhone: values.companyPhone,
                  position: values.position,
                  jobSeniority: values.jobSeniority,
                  monthlyIncome: values.monthlyIncome
                    ? Number(values.monthlyIncome)
                    : undefined,
                },
                references: hasReference
                  ? [
                      {
                        name: values.refName ?? "",
                        yearsKnown: values.refYearsKnown
                          ? Number(values.refYearsKnown)
                          : undefined,
                        phone: values.refPhone ?? "",
                        relation: values.refRelation,
                      },
                    ]
                  : [],
                lastOwner: hasLastOwner
                  ? {
                      name: values.lastOwnerName,
                      phone: values.lastOwnerPhone,
                      timeOfRentInActualProperty: values.lastOwnerTime,
                    }
                  : undefined,
              },
            ],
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
                  Formulario del obligado solidario
                </AtTypographic>
                <AtTypographic level="p" className="text-gray-500">
                  Completa tus datos para continuar con la operación.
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
                Formulario del obligado solidario
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa tus datos para continuar con la operación.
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
              <OrForm form={form} inputs={inputsPersonal} />
              <OrForm form={form} inputs={inputsCivil} />
              {isMarried && <OrForm form={form} inputs={inputsSpouse} />}
              <OrForm form={form} inputs={inputsWork} />
              <OrForm form={form} inputs={inputsReference} />
              <OrForm form={form} inputs={inputsLastOwner} />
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
