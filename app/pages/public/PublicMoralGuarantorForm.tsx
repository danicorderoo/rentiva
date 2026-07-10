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
import { ADD_PUBLIC_MORAL_GUARANTOR } from "~/api/guarantor/mutations";
import {
  PropertyGuaranteeStatus,
  PropertyTypeEnum,
  type AddPublicMoralGuarantorVariables,
  type CreateGuarantorResponse,
} from "~/api/guarantor/types";

// ─── Types ───────────────────────────────────────────────────────────────────

// El AtDatePicker devuelve un objeto {day, month, year} (o un string ya
// formateado al pre-llenar).
type DateLike = string | { day: number; month: number; year: number };

interface MoralGuarantorFormValues {
  // 1. Datos de la empresa (basicData)
  commercialName: string; // nombre comercial
  legalName: string; // razón social
  rfc: string;
  giro: string; // actividad o giro
  constitutionDate?: DateLike;
  // 2. Contacto principal (primaryContact)
  contactName: string;
  contactSurename: string;
  contactEmail: string; // correo (pre-llenado, no editable)
  contactPhone: string;
  contactPosition?: string;
  // 3. Representante legal (representatives[0])
  repName: string;
  repSurename: string;
  repRfc?: string;
  repEmail?: string;
  repPhone: string;
  repPosition?: string;
  // 4. Domicilio fiscal (address)
  fiscalAddress: {
    street: string;
    exteriorNumber: string;
    interiorNumber?: string;
    zipCode: string;
    neighborhood: string;
    municipality: string;
    state: string;
  };
  // 5. Inmueble en garantía (guaranteeProperty)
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
  // 6. Referencia comercial (references[0], opcional)
  refLegalName?: string; // empresa
  refName?: string; // contacto
  refPhone?: string;
  refTimeOfRelation?: string;
  refRelationshipToApplicant?: string;
}

// Domicilio fiscal de la empresa, validado por código postal.
const guarantorFiscalAddress = createPostalCodeFields({
  groupKey: "publicMoralGuarantorFiscalAddress",
  zipFieldName: "fiscalAddress.zipCode",
  stateFieldName: "fiscalAddress.state",
  municipalityFieldName: "fiscalAddress.municipality",
  neighborFieldName: "fiscalAddress.neighborhood",
  municipalityLabel: "Demarcación",
  required: true,
});

// Dirección del inmueble ofrecido en garantía, validada por código postal.
const guaranteePropertyAddress = createPostalCodeFields({
  groupKey: "publicMoralGuarantorPropertyAddress",
  zipFieldName: "guaranteeAddress.zipCode",
  stateFieldName: "guaranteeAddress.state",
  municipalityFieldName: "guaranteeAddress.municipality",
  neighborFieldName: "guaranteeAddress.neighborhood",
  municipalityLabel: "Demarcación",
  required: true,
});

function toDateString(d?: DateLike): string | undefined {
  if (!d) return undefined;
  if (typeof d === "string") return d;
  const month = String(d.month).padStart(2, "0");
  const day = String(d.day).padStart(2, "0");
  return `${month}/${day}/${d.year}`;
}

// ─── Component ─────────────────────────────────────────────────────────────────

export function MoralGuarantorForm({
  workspaceId,
  email,
}: {
  workspaceId: string;
  email: string | null;
}) {
  const form = useForm<MoralGuarantorFormValues>({
    mode: "onChange",
    defaultValues: {
      // Correo definido por la inmobiliaria (viene del token, no editable).
      contactEmail: email ?? "",
    },
  });

  const [addPublicMoralGuarantor, { loading }] = useMutation<
    CreateGuarantorResponse,
    AddPublicMoralGuarantorVariables
  >(ADD_PUBLIC_MORAL_GUARANTOR);

  const [submitted, setSubmitted] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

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
          name: "commercialName",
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
          name: "rfc",
          variant: "bordered",
          input: { placeholder: "RFC de la empresa" },
          labeled: { label: { title: "RFC de la empresa" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: {
              value: /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i,
              message: "RFC inválido",
            },
          },
        },
        {
          type: "text",
          name: "giro",
          variant: "bordered",
          input: { placeholder: "Actividad o giro de la empresa" },
          labeled: { label: { title: "Actividad o giro" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      {
        type: "date",
        name: "constitutionDate",
        variant: "bordered",
        labeled: { label: { title: "Fecha de constitución" } },
      },
    ] as OrFormProps<MoralGuarantorFormValues>["inputs"],
    [],
  );

  const inputsContact = useMemo(
    () => [
      // ── 2. Contacto principal ────────────────────────────────────────────
      {
        type: "component",
        name: "banner-2",
        component: FormBanner,
        componentProps: { number: 2, title: "Contacto principal" },
      },
      [
        {
          type: "text",
          name: "contactName",
          variant: "bordered",
          input: { placeholder: "Nombre(s)" },
          labeled: { label: { title: "Nombre(s)" }, required: true },
          rules: { required: "Campo requerido" },
        },
        {
          type: "text",
          name: "contactSurename",
          variant: "bordered",
          input: { placeholder: "Apellidos" },
          labeled: { label: { title: "Apellidos" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      [
        {
          type: "text",
          name: "contactEmail",
          variant: "bordered",
          // Correo que la inmobiliaria definió al enviar el formulario: viene
          // pre-llenado (vía validatePublicFormToken) y no se puede modificar.
          input: { placeholder: "Correo electrónico", isReadOnly: true },
          labeled: { label: { title: "Correo del contacto" }, required: true },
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
          name: "contactPhone",
          variant: "bordered",
          input: { placeholder: "Celular del contacto" },
          labeled: { label: { title: "Celular" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: { value: /^\d{10}$/, message: "Debe tener 10 dígitos" },
          },
        },
        {
          type: "text",
          name: "contactPosition",
          variant: "bordered",
          input: { placeholder: "Cargo (opcional)" },
          labeled: { label: { title: "Cargo" } },
        },
      ],
    ] as OrFormProps<MoralGuarantorFormValues>["inputs"],
    [],
  );

  const inputsRepresentative = useMemo(
    () => [
      // ── 3. Representante legal ────────────────────────────────────────────
      {
        type: "component",
        name: "banner-3",
        component: FormBanner,
        componentProps: { number: 3, title: "Representante legal" },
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
          name: "repEmail",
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
        {
          type: "text",
          name: "repPosition",
          variant: "bordered",
          input: { placeholder: "Cargo (opcional)" },
          labeled: { label: { title: "Cargo" } },
        },
      ],
    ] as OrFormProps<MoralGuarantorFormValues>["inputs"],
    [],
  );

  const inputsAddress = useMemo(
    () => [
      // ── 4. Domicilio fiscal ──────────────────────────────────────────────
      {
        type: "component",
        name: "banner-4",
        component: FormBanner,
        componentProps: { number: 4, title: "Domicilio fiscal" },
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
        guarantorFiscalAddress.zip,
      ],
      [
        guarantorFiscalAddress.state,
        guarantorFiscalAddress.municipality,
        guarantorFiscalAddress.colonia,
      ],
    ] as OrFormProps<MoralGuarantorFormValues>["inputs"],
    [],
  );

  const inputsGuaranteeProperty = useMemo(
    () => [
      // ── 5. Inmueble en garantía ──────────────────────────────────────────
      {
        type: "component",
        name: "banner-5",
        component: FormBanner,
        componentProps: { number: 5, title: "Inmueble en garantía" },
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
        guaranteePropertyAddress.zip,
      ],
      [
        guaranteePropertyAddress.state,
        guaranteePropertyAddress.municipality,
        guaranteePropertyAddress.colonia,
      ],
    ] as OrFormProps<MoralGuarantorFormValues>["inputs"],
    [],
  );

  const inputsReference = useMemo(
    () => [
      // ── 6. Referencia comercial (opcional) ───────────────────────────────
      {
        type: "component",
        name: "banner-6",
        component: FormBanner,
        componentProps: {
          number: 6,
          title: "Referencia comercial (opcional)",
        },
      },
      [
        {
          type: "text",
          name: "refLegalName",
          variant: "bordered",
          input: { placeholder: "Razón social de la empresa" },
          labeled: { label: { title: "Empresa" } },
        },
        {
          type: "text",
          name: "refName",
          variant: "bordered",
          input: { placeholder: "Nombre del contacto" },
          labeled: { label: { title: "Contacto" } },
        },
      ],
      [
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
        {
          type: "text",
          name: "refTimeOfRelation",
          variant: "bordered",
          input: { placeholder: "Ej: 3 años" },
          labeled: { label: { title: "Tiempo de relación" } },
        },
        {
          type: "text",
          name: "refRelationshipToApplicant",
          variant: "bordered",
          input: { placeholder: "Relación comercial" },
          labeled: { label: { title: "Relación" } },
        },
      ],
    ] as OrFormProps<MoralGuarantorFormValues>["inputs"],
    [],
  );

  const onSubmit = async (values: MoralGuarantorFormValues) => {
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
    // La referencia comercial es opcional: solo se envía si hay algún dato.
    const hasReference =
      values.refLegalName ||
      values.refName ||
      values.refPhone ||
      values.refTimeOfRelation ||
      values.refRelationshipToApplicant;
    try {
      await addPublicMoralGuarantor({
        variables: {
          workspaceId,
          data: {
            // El backend deriva el contexto real del workspaceId; el garante
            // público no tiene una transacción asociada todavía.
            transactionId: "public-form",
            basicData: {
              commercialName: values.commercialName,
              legalName: values.legalName,
              rfc: values.rfc,
              giro: values.giro,
              constitutionDate: toDateString(values.constitutionDate),
            },
            primaryContact: {
              name: values.contactName,
              surename: values.contactSurename,
              email: values.contactEmail,
              phone: values.contactPhone,
              position: values.contactPosition,
            },
            address: {
              street: values.fiscalAddress.street,
              number: values.fiscalAddress.exteriorNumber,
              interior: values.fiscalAddress.interiorNumber ?? "",
              neighbor: values.fiscalAddress.neighborhood,
              zip: values.fiscalAddress.zipCode,
              city: values.fiscalAddress.municipality,
              territorialDivision: values.fiscalAddress.municipality,
              state: values.fiscalAddress.state,
              country: "Mexico",
            },
            representatives: [
              {
                name: values.repName,
                surename: values.repSurename,
                rfc: values.repRfc,
                email: values.repEmail,
                phone: values.repPhone,
                position: values.repPosition,
              },
            ],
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
                    name: values.refName,
                    legalName: values.refLegalName,
                    phone: values.refPhone,
                    timeOfRelation: values.refTimeOfRelation,
                    relationshipToApplicant: values.refRelationshipToApplicant,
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
                Formulario del fiador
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
              <OrForm form={form} inputs={inputsContact} />
              <OrForm form={form} inputs={inputsRepresentative} />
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
