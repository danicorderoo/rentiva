import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { Checkbox } from "@heroui/checkbox";
import { useMutation } from "@apollo/client/index";
import { OrForm, type OrFormProps } from "~/lib/atomic/organisms";
import { AtButton, AtIcon, AtTypographic } from "~/lib/atomic/atoms";
import { FormBanner } from "~/components";
import { createPostalCodeFields } from "~/utils/forms/addressFields";
import { ADD_PUBLIC_FISIC_GUARANTOR } from "~/api/guarantor/mutations";
import {
  ClientMaritalStatus,
  PropertyGuaranteeStatus,
  PropertyTypeEnum,
  type AddPublicFisicGuarantorVariables,
  type CreateGuarantorResponse,
} from "~/api/guarantor/types";

// ─── Types ───────────────────────────────────────────────────────────────────

interface FisicGuarantorFormValues {
  // 1. Datos personales (basicData)
  name: string;
  surename: string;
  email: string; // correo (pre-llenado, no editable)
  phone: string;
  localPhone?: string;
  nationality?: string;
  rfc: string;
  // 2. Estado civil
  maritalStatus: ClientMaritalStatus;
  relationshipToApplicant?: string;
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
  antiquity?: string;
  // 5. Domicilio personal (address)
  personalAddress: {
    street: string;
    exteriorNumber: string;
    interiorNumber?: string;
    zipCode: string;
    neighborhood: string;
    municipality: string;
    state: string;
  };
  // 6. Inmueble en garantía (guaranteeProperty)
  propertyType: PropertyTypeEnum;
  propertyGuaranteeStatus: PropertyGuaranteeStatus;
  guaranteeAddress: {
    street: string;
    exteriorNumber: string;
    interiorNumber?: string;
    zipCode: string;
    neighborhood: string;
    municipality: string;
    state: string;
  };
  // 7. Referencia personal (references[0], opcional)
  refName?: string;
  refYearsKnown?: string;
  refPhone?: string;
  refRelation?: string;
}

const maritalStatusOptions = [
  { value: ClientMaritalStatus.SINGLE, label: "Soltero/a" },
  { value: ClientMaritalStatus.MARRIED, label: "Casado/a" },
  { value: ClientMaritalStatus.DIVORCED, label: "Divorciado/a" },
  { value: ClientMaritalStatus.SEPARATED, label: "Separado/a" },
  { value: ClientMaritalStatus.WIDOWED, label: "Viudo/a" },
];

// Domicilio personal validado por código postal.
const guarantorPersonalAddress = createPostalCodeFields({
  groupKey: "publicFisicGuarantorPersonalAddress",
  zipFieldName: "personalAddress.zipCode",
  stateFieldName: "personalAddress.state",
  municipalityFieldName: "personalAddress.municipality",
  neighborFieldName: "personalAddress.neighborhood",
  municipalityLabel: "Demarcación",
  required: true,
});

// Dirección del inmueble ofrecido en garantía, validada por código postal.
const guarantorGuaranteeAddress = createPostalCodeFields({
  groupKey: "publicFisicGuarantorGuaranteeAddress",
  zipFieldName: "guaranteeAddress.zipCode",
  stateFieldName: "guaranteeAddress.state",
  municipalityFieldName: "guaranteeAddress.municipality",
  neighborFieldName: "guaranteeAddress.neighborhood",
  municipalityLabel: "Demarcación",
  required: true,
});

// ─── Component ─────────────────────────────────────────────────────────────────

export function FisicGuarantorForm({
  workspaceId,
  clientId,
  email,
}: {
  workspaceId: string;
  clientId: string | null;
  email: string | null;
}) {
  const form = useForm<FisicGuarantorFormValues>({
    mode: "onChange",
    defaultValues: {
      // Correo definido por la inmobiliaria (viene del token, no editable).
      email: email ?? "",
    },
  });

  const [addPublicFisicGuarantor, { loading }] = useMutation<
    CreateGuarantorResponse,
    AddPublicFisicGuarantorVariables
  >(ADD_PUBLIC_FISIC_GUARANTOR);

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
    ] as OrFormProps<FisicGuarantorFormValues>["inputs"],
    [],
  );

  const inputsCivil = useMemo(
    () => [
      // ── 2. Estado civil ──────────────────────────────────────────────────
      {
        type: "component",
        name: "banner-2",
        component: FormBanner,
        componentProps: { number: 2, title: "Estado civil" },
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
          type: "text",
          name: "relationshipToApplicant",
          variant: "bordered",
          input: { placeholder: "Relación con el solicitante" },
          labeled: { label: { title: "Relación con el solicitante" } },
        },
      ],
    ] as OrFormProps<FisicGuarantorFormValues>["inputs"],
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
        : []) as OrFormProps<FisicGuarantorFormValues>["inputs"],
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
        {
          type: "text",
          name: "antiquity",
          variant: "bordered",
          input: { placeholder: "Ej: 3 años" },
          labeled: { label: { title: "Antigüedad" } },
        },
      ],
    ] as OrFormProps<FisicGuarantorFormValues>["inputs"],
    [],
  );

  const inputsAddress = useMemo(
    () => [
      // ── 5. Domicilio personal ────────────────────────────────────────────
      {
        type: "component",
        name: "banner-5",
        component: FormBanner,
        componentProps: { number: 5, title: "Domicilio personal" },
      },
      [
        {
          type: "text",
          name: "personalAddress.street",
          variant: "bordered",
          input: { placeholder: "Calle" },
          labeled: { label: { title: "Calle" }, required: true },
          rules: { required: "Campo requerido" },
        },
        {
          type: "text",
          name: "personalAddress.exteriorNumber",
          variant: "bordered",
          input: { placeholder: "Número exterior" },
          labeled: { label: { title: "Número exterior" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      [
        {
          type: "text",
          name: "personalAddress.interiorNumber",
          variant: "bordered",
          input: { placeholder: "Número interior (opcional)" },
          labeled: { label: { title: "Número interior" } },
        },
        guarantorPersonalAddress.zip,
      ],
      [
        guarantorPersonalAddress.state,
        guarantorPersonalAddress.municipality,
        guarantorPersonalAddress.colonia,
      ],
    ] as OrFormProps<FisicGuarantorFormValues>["inputs"],
    [],
  );

  const inputsGuaranteeProperty = useMemo(
    () => [
      // ── 6. Inmueble en garantía ──────────────────────────────────────────
      {
        type: "component",
        name: "banner-6",
        component: FormBanner,
        componentProps: { number: 6, title: "Inmueble en garantía" },
      },
      [
        {
          type: "select",
          name: "propertyType",
          variant: "bordered",
          input: { placeholder: "Selecciona una opción" },
          labeled: { label: { title: "Tipo de inmueble" }, required: true },
          rules: { required: "Campo requerido" },
          options: [
            { value: PropertyTypeEnum.HOUSE, label: "Casa" },
            { value: PropertyTypeEnum.APARTMENT, label: "Departamento" },
            { value: PropertyTypeEnum.LAND, label: "Terreno" },
            { value: PropertyTypeEnum.COMMERCIAL, label: "Local comercial" },
          ],
        },
        {
          type: "select",
          name: "propertyGuaranteeStatus",
          variant: "bordered",
          input: { placeholder: "Selecciona una opción" },
          labeled: {
            label: { title: "Estatus de la propiedad" },
            required: true,
          },
          rules: { required: "Campo requerido" },
          options: [
            { value: PropertyGuaranteeStatus.OWN, label: "Propia" },
            { value: PropertyGuaranteeStatus.MORTGAGED, label: "Hipotecada" },
            { value: PropertyGuaranteeStatus.RENTED, label: "Rentada" },
          ],
        },
      ],
      [
        {
          type: "text",
          name: "guaranteeAddress.street",
          variant: "bordered",
          input: { placeholder: "Calle" },
          labeled: { label: { title: "Calle" }, required: true },
          rules: { required: "Campo requerido" },
        },
        {
          type: "text",
          name: "guaranteeAddress.exteriorNumber",
          variant: "bordered",
          input: { placeholder: "Número exterior" },
          labeled: { label: { title: "Número exterior" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      [
        {
          type: "text",
          name: "guaranteeAddress.interiorNumber",
          variant: "bordered",
          input: { placeholder: "Número interior (opcional)" },
          labeled: { label: { title: "Número interior" } },
        },
        guarantorGuaranteeAddress.zip,
      ],
      [
        guarantorGuaranteeAddress.state,
        guarantorGuaranteeAddress.municipality,
        guarantorGuaranteeAddress.colonia,
      ],
    ] as OrFormProps<FisicGuarantorFormValues>["inputs"],
    [],
  );

  const inputsReference = useMemo(
    () => [
      // ── 7. Referencia personal (opcional) ────────────────────────────────
      {
        type: "component",
        name: "banner-7",
        component: FormBanner,
        componentProps: { number: 7, title: "Referencia personal (opcional)" },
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
    ] as OrFormProps<FisicGuarantorFormValues>["inputs"],
    [],
  );

  const onSubmit = async (values: FisicGuarantorFormValues) => {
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
    try {
      await addPublicFisicGuarantor({
        variables: {
          workspaceId,
          data: {
            // El backend deriva el contexto real del workspaceId; idProspect es
            // el inquilino al que se liga (clientId del token).
            idTransaction: "public-form",
            idProspect: clientId ?? "",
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
            relationshipToApplicant: values.relationshipToApplicant,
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
              antiquity: values.antiquity,
            },
            address: {
              street: values.personalAddress.street,
              number: values.personalAddress.exteriorNumber,
              interior: values.personalAddress.interiorNumber ?? "",
              neighbor: values.personalAddress.neighborhood,
              zip: values.personalAddress.zipCode,
              city: values.personalAddress.municipality,
              territorialDivision: values.personalAddress.municipality,
              state: values.personalAddress.state,
              country: "Mexico",
            },
            guaranteeProperty: {
              propertyType: values.propertyType,
              propertyGuaranteeStatus: values.propertyGuaranteeStatus,
              address: {
                street: values.guaranteeAddress.street,
                number: values.guaranteeAddress.exteriorNumber,
                interior: values.guaranteeAddress.interiorNumber ?? "",
                neighbor: values.guaranteeAddress.neighborhood,
                zip: values.guaranteeAddress.zipCode,
                city: values.guaranteeAddress.municipality,
                territorialDivision: values.guaranteeAddress.municipality,
                state: values.guaranteeAddress.state,
                country: "Mexico",
              },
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
                  Formulario del fiador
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
                Formulario del fiador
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
              <OrForm form={form} inputs={inputsAddress} />
              <OrForm form={form} inputs={inputsGuaranteeProperty} />
              <OrForm form={form} inputs={inputsReference} />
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
