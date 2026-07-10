import { useParams } from "@remix-run/react";
import { ApolloProvider } from "@apollo/client/react";
import { useState, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Card, CardBody } from "@heroui/card";
import { addToast } from "@heroui/toast";
import { Checkbox } from "@heroui/checkbox";
import { OrForm } from "~/lib/atomic/organisms";
import { AtButton, AtIcon, AtLoader, AtTypographic } from "~/lib/atomic/atoms";
import { usePublicApolloClient } from "~/hooks";
import { BankNameField, FormBanner, NationalityCombo } from "~/components";
import { createPostalCodeFields } from "~/utils/forms/addressFields";
import { moneyRules } from "~/utils/validation";
import {
  MaintenanceFeeIncludedType,
  PropertyUseType,
} from "~/api/transactions/types";
import { useMutation, useLazyQuery } from "@apollo/client/index";
import { CREATE_PUBLIC_FISIC_OWNER } from "~/api/owner/mutations";
import { VALIDATE_PUBLIC_FORM_TOKEN } from "~/api/owner/queries";
import type {
  CreatePublicFisicOwnerResponse,
  CreatePublicFisicOwnerVariables,
  ValidatePublicFormTokenData,
  ValidatePublicFormTokenVariables,
} from "~/api/owner/types";

// ─── Types ───────────────────────────────────────────────────────────────────

interface OwnerFormValues {
  // 1. Datos personales
  firstName: string;
  secondName?: string;
  lastName: string;
  secondLastName?: string;
  curp?: string;
  rfc?: string;
  localPhone?: string;
  phone: string;
  occupation: string;
  birthDate: any;
  email: string;
  nationality: string;
  // non-mexican
  nue?: string;
  residenceNumber?: string;
  // 2. Dirección personal
  personalAddress: {
    street: string;
    exteriorNumber: string;
    interiorNumber?: string;
    zipCode: string;
    squareMeters?: number;
    neighborhood: string;
    municipality: string;
    state: string;
  };
  // 3. Datos bancarios
  isCashPayment: boolean;
  bankHolder?: string;
  bankName?: string;
  accountNumber?: string;
  clabe?: string;
  // 4. Datos del inmueble a rentar
  propertyAddress: {
    street: string;
    exteriorNumber: string;
    interiorNumber?: string;
    zipCode: string;
    neighborhood: string;
    municipality: string;
    state: string;
  };
  squareMeters?: number;
  numResidents?: number;
  numBathrooms?: number;
  gasType?: string;
  independentServiceRoom?: boolean;
  useAddressAsLabel?: boolean;
  // 5. Comprobante de servicio
  serviceProof?: FileList;
  // 6. Datos del arrendamiento
  monthlyRent?: number;
  startDate?: any;
  durationInMonths?: number;
  securityDeposit: boolean;
  // 7. Uso del inmueble
  propertyUse?: PropertyUseType;
  specificUse?: string;
  // 8. Cláusulas personalizadas
  customClauses: {
    lateFees: boolean;
    monthlyPercentage?: string;
    parking: boolean;
    parkingSpaceNumber?: string;
    maintenanceFeeIncluded: MaintenanceFeeIncludedType;
    maintenanceAmount?: number;
    useOfCommonAreas: boolean;
    petsAllowed: boolean;
    attachInventory: boolean;
    otherSpecifications?: string;
  };
}

// Direcciones validadas por código postal (autocompletan estado, demarcación y
// colonia). Una por cada dirección del formulario.
const ownerPersonalAddress = createPostalCodeFields({
  groupKey: "publicOwnerPersonalAddress",
  zipFieldName: "personalAddress.zipCode",
  stateFieldName: "personalAddress.state",
  municipalityFieldName: "personalAddress.municipality",
  neighborFieldName: "personalAddress.neighborhood",
  required: true,
});
const ownerPropertyAddress = createPostalCodeFields({
  groupKey: "publicOwnerPropertyAddress",
  zipFieldName: "propertyAddress.zipCode",
  stateFieldName: "propertyAddress.state",
  municipalityFieldName: "propertyAddress.municipality",
  neighborFieldName: "propertyAddress.neighborhood",
  required: true,
});

function toDateString(d: any): string | undefined {
  if (!d) return undefined;
  if (typeof d === "string") return d;
  const month = String(d.month).padStart(2, "0");
  const day = String(d.day).padStart(2, "0");
  return `${month}/${day}/${d.year}`;
}

// ─── Main Form Content ────────────────────────────────────────────────────────

function OwnerFormContent({ idTransaction }: { idTransaction: string }) {
  const form = useForm<OwnerFormValues>({
    mode: "onChange",
    defaultValues: {
      isCashPayment: false,
      securityDeposit: false,
      independentServiceRoom: false,
      useAddressAsLabel: false,
      durationInMonths: 12,
      customClauses: {
        lateFees: true,
        parking: true,
        maintenanceFeeIncluded: MaintenanceFeeIncludedType.NOT_INCLUDED,
        useOfCommonAreas: true,
        petsAllowed: true,
        attachInventory: true,
      },
    },
  });

  const [createPublicFisicOwner, { loading }] = useMutation<
    CreatePublicFisicOwnerResponse,
    CreatePublicFisicOwnerVariables
  >(CREATE_PUBLIC_FISIC_OWNER);

  const [validatePublicFormToken] = useLazyQuery<
    ValidatePublicFormTokenData,
    ValidatePublicFormTokenVariables
  >(VALIDATE_PUBLIC_FORM_TOKEN);

  const [submitted, setSubmitted] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [selectedNationality, setSelectedNationality] = useState("");
  // Datos obtenidos al validar el token del link (idTransaction) contra
  // validatePublicFormToken: workspaceId (requerido por createPublicFisicOwner)
  // y clientId (para ligar al cliente existente). El email se pre-llena.
  const [workspaceId, setWorkspaceId] = useState<string | null>(null);
  const [clientId, setClientId] = useState<string | null>(null);
  const [validatingToken, setValidatingToken] = useState(true);
  const [tokenInvalid, setTokenInvalid] = useState(false);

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
        const tokenData = res.data?.validatePublicFormToken;
        // El servidor devuelve null + error (UNAUTHORIZED) si el token es
        // inválido o expiró.
        if (res.error || !tokenData?.workspaceId) {
          handleInvalid(res.error?.message);
          return;
        }
        setWorkspaceId(tokenData.workspaceId);
        setClientId(tokenData.clientId ?? null);
        if (tokenData.email) {
          form.setValue("email", tokenData.email, { shouldValidate: true });
        }
      })
      .catch((err) => {
        console.error("Error validando el token del formulario:", err);
        handleInvalid(err?.graphQLErrors?.[0]?.message);
      })
      .finally(() => setValidatingToken(false));
  }, [idTransaction]);

  const isNonMexican =
    Boolean(selectedNationality) &&
    selectedNationality.toLowerCase() !== "mexicana";

  const handleNationalityChange = (value: string) => {
    setSelectedNationality(value);
    form.setValue("nationality", value, {
      shouldValidate: true,
      shouldDirty: true,
      shouldTouch: true,
    });
  };

  const isCashPayment = form.watch("isCashPayment");
  const securityDeposit = form.watch("securityDeposit");
  const lateFees = form.watch("customClauses.lateFees");
  const parking = form.watch("customClauses.parking");
  const maintenanceFeeIncluded = form.watch(
    "customClauses.maintenanceFeeIncluded",
  );
  const useAddressAsLabel = form.watch("useAddressAsLabel");

  const inputs = useMemo(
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
          name: "firstName",
          variant: "bordered",
          input: { placeholder: "Primer nombre" },
          labeled: { label: { title: "Primer nombre" }, required: true },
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
          name: "secondName",
          variant: "bordered",
          input: { placeholder: "Segundo nombre (opcional)" },
          labeled: { label: { title: "Segundo nombre" } },
        },
      ],
      [
        {
          type: "text",
          name: "lastName",
          variant: "bordered",
          input: { placeholder: "Primer apellido" },
          labeled: { label: { title: "Primer apellido" }, required: true },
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
          name: "secondLastName",
          variant: "bordered",
          input: { placeholder: "Segundo apellido" },
          labeled: { label: { title: "Segundo apellido" } },
          rules: {
            pattern: {
              value: /^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ\s]*$/,
              message: "Solo letras",
            },
          },
        },
      ],
      [
        {
          type: "text",
          name: "curp",
          variant: "bordered",
          input: { placeholder: "CURP" },
          labeled: { label: { title: "CURP" }, required: true },
          rules: {
            required: "Campo requerido",
            pattern: {
              value: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/i,
              message: "CURP inválido",
            },
          },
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
      [
        {
          type: "text",
          name: "localPhone",
          variant: "bordered",
          input: { placeholder: "Teléfono local" },
          labeled: { label: { title: "Teléfono local" } },
          rules: {
            pattern: { value: /^\d{7,10}$/, message: "Teléfono inválido" },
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
          type: "select",
          name: "occupation",
          variant: "bordered",
          input: { placeholder: "Selecciona una opción" },
          labeled: { label: { title: "Ocupación" }, required: true },
          rules: { required: "Campo requerido" },
          options: [
            { value: "asalariado", label: "Asalariado" },
            {
              value: "actividad_empresarial",
              label: "Actividad empresarial",
            },
            { value: "honorarios", label: "Honorarios" },
            { value: "no_aplica", label: "No aplica" },
          ],
        },
        {
          type: "date",
          name: "birthDate",
          variant: "bordered",
          labeled: {
            label: { title: "Fecha de nacimiento" },
            required: true,
          },
          rules: { required: "Campo requerido" },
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
          type: "component",
          name: "nationality",
          component: NationalityCombo,
          componentProps: { onNationalityChange: handleNationalityChange },
          labeled: { label: { title: "Nacionalidad" }, required: true },
        },
      ],
      ...(isNonMexican
        ? [
            [
              {
                type: "text",
                name: "nue",
                variant: "bordered",
                input: { placeholder: "Número Único de Extranjero" },
                labeled: {
                  label: { title: "Número Único de Extranjero" },
                  required: true,
                },
                rules: { required: "Campo requerido" },
              },
              {
                type: "text",
                name: "residenceNumber",
                variant: "bordered",
                input: { placeholder: "Número de residencia" },
                labeled: {
                  label: { title: "Número de residencia" },
                  required: true,
                },
                rules: { required: "Campo requerido" },
              },
            ],
          ]
        : []),
    ],
    [isNonMexican, handleNationalityChange],
  );

  const inputsAddress = useMemo(
    () => [
      // ── 2. Dirección personal ────────────────────────────────────────────
      {
        type: "component",
        name: "banner-2",
        component: FormBanner,
        componentProps: { number: 2, title: "Dirección personal" },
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
        ownerPersonalAddress.zip,
        {
          type: "float",
          name: "personalAddress.squareMeters",
          variant: "bordered",
          input: { placeholder: "m²" },
          labeled: {
            label: { title: "Metros cuadrados" },
            description: { title: "m² (metros cuadrados)" },
          },
        },
      ],
      [
        ownerPersonalAddress.state,
        ownerPersonalAddress.municipality,
        ownerPersonalAddress.colonia,
      ],
    ],
    [],
  );

  const inputsBank = useMemo(
    () => [
      // ── 3. Datos bancarios ───────────────────────────────────────────────
      {
        type: "component",
        name: "banner-3",
        component: FormBanner,
        componentProps: {
          number: 3,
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
            {
              type: "label",
              name: "",
              info: {
                title: "Propietario",
                className: "text-sm font-semibold text-light-neutral2",
              },
            },
            [
              {
                type: "text",
                name: "bankHolder",
                variant: "bordered",
                input: { placeholder: "Titular de la cuenta" },
                labeled: {
                  label: { title: "Titular" },
                  required: true,
                },
                rules: { required: "Campo requerido" },
              },
              {
                type: "text",
                name: "clabe",
                variant: "bordered",
                input: { placeholder: "CLABE interbancaria (18 dígitos)" },
                labeled: {
                  label: { title: "Número de CLABE" },
                  required: true,
                },
                rules: {
                  required: "Campo requerido",
                  pattern: {
                    value: /^\d{18}$/,
                    message: "Debe tener 18 dígitos",
                  },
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
    ],
    [isCashPayment],
  );

  const inputsProperty = useMemo(
    () => [
      // ── 4. Datos del domicilio a rentar ──────────────────────────────────
      {
        type: "component",
        name: "banner-4",
        component: FormBanner,
        componentProps: {
          number: 4,
          title: "Datos del domicilio que será rentado",
        },
      },
      [
        {
          type: "text",
          name: "propertyAddress.street",
          variant: "bordered",
          input: { placeholder: "Calle" },
          labeled: { label: { title: "Calle" }, required: true },
          rules: { required: "Campo requerido" },
        },
        {
          type: "text",
          name: "propertyAddress.exteriorNumber",
          variant: "bordered",
          input: { placeholder: "Número exterior" },
          labeled: { label: { title: "Número exterior" }, required: true },
          rules: { required: "Campo requerido" },
        },
      ],
      [
        {
          type: "text",
          name: "propertyAddress.interiorNumber",
          variant: "bordered",
          input: { placeholder: "Número interior (opcional)" },
          labeled: { label: { title: "Número interior" } },
        },
        ownerPropertyAddress.zip,
      ],
      [
        ownerPropertyAddress.state,
        ownerPropertyAddress.municipality,
        ownerPropertyAddress.colonia,
      ],
      [
        {
          type: "float",
          name: "squareMeters",
          variant: "bordered",
          input: { placeholder: "m²" },
          labeled: {
            label: { title: "Superficie (m²)" },
            description: { title: "m² (metros cuadrados)" },
          },
        },
        {
          type: "number",
          name: "numResidents",
          variant: "bordered",
          input: { placeholder: "Número de habitantes" },
          labeled: { label: { title: "N° de habitantes" } },
        },
        {
          type: "number",
          name: "numBathrooms",
          variant: "bordered",
          input: { placeholder: "Número de baños" },
          labeled: { label: { title: "N° de baños" } },
        },
      ],
      [
        {
          type: "select",
          name: "gasType",
          variant: "bordered",
          input: { placeholder: "Tipo de gas" },
          labeled: { label: { title: "Tipo de gas" } },
          options: [
            { value: "natural", label: "Gas natural" },
            { value: "lp", label: "Gas LP" },
            { value: "ninguno", label: "Ninguno" },
          ],
        },
        {
          type: "radio",
          name: "independentServiceRoom",
          labeled: { label: { title: "Cuarto de servicio independiente" } },
          defaultValue: false,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
      ],
      {
        type: "radio",
        name: "useAddressAsLabel",
        labeled: {
          label: {
            title:
              "Utilizar la dirección del inmueble como nombre o etiqueta personalizada",
          },
        },
        defaultValue: false,
        options: [
          { value: true, label: "Sí" },
          { value: false, label: "No" },
        ],
      },
    ],
    [],
  );

  const inputsServiceProof = useMemo(
    () => [
      // ── 5. Comprobante de servicio ───────────────────────────────────────
      {
        type: "component",
        name: "banner-5",
        component: FormBanner,
        componentProps: {
          number: 5,
          title: "Comprobante de servicio (Luz, agua, tel, etc.)",
        },
      },
      {
        type: "file",
        name: "serviceProof",
        variant: "bordered",
        labeled: {
          label: { title: "Comprobante de servicio (Luz, agua, tel, etc.)" },
        },
      },
    ],
    [],
  );

  const inputsLease = useMemo(
    () => [
      // ── 6. Datos del arrendamiento ───────────────────────────────────────
      {
        type: "component",
        name: "banner-6",
        component: FormBanner,
        componentProps: { number: 6, title: "Datos del arrendamiento" },
      },
      [
        {
          type: "number",
          name: "monthlyRent",
          variant: "bordered",
          input: { placeholder: "Renta mensual" },
          labeled: { label: { title: "Renta mensual" }, required: true },
          rules: moneyRules(),
        },
        {
          type: "date",
          name: "startDate",
          variant: "bordered",
          labeled: { label: { title: "Fecha de inicio" } },
        },
        {
          type: "number",
          name: "durationInMonths",
          variant: "bordered",
          input: { placeholder: "Meses" },
          labeled: {
            label: { title: "Duración del arrendamiento" },
            description: { title: "Duración mínima permitida 12 meses" },
          },
          rules: {
            min: { value: 12, message: "Duración mínima permitida 12 meses" },
          },
        },
      ],
      {
        type: "radio",
        name: "securityDeposit",
        labeled: { label: { title: "Depósito en garantía" }, required: true },
        defaultValue: false,
        options: [
          { value: true, label: "Sí" },
          { value: false, label: "No" },
        ],
      },
    ],
    [],
  );

  const inputsPropertyUse = useMemo(
    () => [
      // ── 7. Uso del inmueble ──────────────────────────────────────────────
      {
        type: "component",
        name: "banner-7",
        component: FormBanner,
        componentProps: { number: 7, title: "Datos del arrendamiento" },
      },
      [
        {
          type: "select",
          name: "propertyUse",
          variant: "bordered",
          input: { placeholder: "Selecciona una opción" },
          labeled: { label: { title: "Destino o tipo de inmueble" } },
          options: [
            { value: PropertyUseType.HOUSE, label: "Casa habitacional" },
            { value: PropertyUseType.LOCAL, label: "Local comercial" },
            { value: PropertyUseType.GARAGE, label: "Bodega" },
            { value: PropertyUseType.OFFICE, label: "Oficina" },
            { value: PropertyUseType.LAND, label: "Terreno" },
            { value: PropertyUseType.OTHER, label: "Otro" },
          ],
        },
        {
          type: "text",
          name: "specificUse",
          variant: "bordered",
          input: { placeholder: "Uso exacto que se le dará" },
          labeled: { label: { title: "Uso exacto que se le dará" } },
        },
      ],
    ],
    [],
  );

  const inputsClauses = useMemo(
    () => [
      // ── 8. Cláusulas personalizadas ──────────────────────────────────────
      {
        type: "component",
        name: "banner-8",
        component: FormBanner,
        componentProps: {
          number: 8,
          title: "Datos para cláusulas personalizadas",
        },
      },
      [
        {
          type: "radio",
          name: "customClauses.lateFees",
          labeled: {
            label: { title: "Intereses moratorios" },
            required: true,
          },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
        {
          type: "radio",
          name: "customClauses.parking",
          labeled: { label: { title: "Estacionamiento" }, required: true },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
      ],
      [
        lateFees
          ? {
              type: "text",
              name: "customClauses.monthlyPercentage",
              variant: "bordered",
              labeled: {
                label: { title: "Porcentaje mensual" },
                required: true,
              },
              rules: {
                required: "Requerido cuando hay intereses moratorios",
                pattern: {
                  value: /^[0-9]+(\.[0-9]+)?$/,
                  message: "Porcentaje válido (ej: 2.5)",
                },
              },
            }
          : { type: "black", name: "black1" },
        parking
          ? {
              type: "text",
              name: "customClauses.parkingSpaceNumber",
              variant: "bordered",
              labeled: {
                label: { title: "Número, letra o identificación del cajón" },
                required: true,
              },
              rules: { required: "Requerido cuando hay estacionamiento" },
            }
          : { type: "black", name: "black2" },
      ],
      {
        type: "radio",
        name: "customClauses.maintenanceFeeIncluded",
        labeled: {
          label: { title: "Cuota de mantenimiento incluida en la renta" },
          required: true,
        },
        defaultValue: MaintenanceFeeIncludedType.NOT_INCLUDED,
        options: [
          { value: MaintenanceFeeIncludedType.INCLUDED, label: "Incluido" },
          {
            value: MaintenanceFeeIncludedType.NOT_INCLUDED,
            label: "No incluido",
          },
          {
            value: MaintenanceFeeIncludedType.NO_MAINTENANCE,
            label: "Sin mantenimiento",
          },
        ],
      },
      ...(maintenanceFeeIncluded === MaintenanceFeeIncludedType.INCLUDED
        ? [
            {
              type: "number",
              name: "customClauses.maintenanceAmount",
              variant: "bordered",
              labeled: {
                label: { title: "Monto del mantenimiento" },
                required: true,
              },
              rules: moneyRules({ min: 100 }),
            },
          ]
        : []),
      [
        {
          type: "radio",
          name: "customClauses.useOfCommonAreas",
          labeled: {
            label: { title: "Uso de áreas comunes" },
            required: true,
          },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
        {
          type: "radio",
          name: "customClauses.petsAllowed",
          labeled: { label: { title: "Acepta mascotas" }, required: true },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
        {
          type: "radio",
          name: "customClauses.attachInventory",
          labeled: { label: { title: "Anexa inventario" }, required: true },
          defaultValue: true,
          options: [
            { value: true, label: "Sí" },
            { value: false, label: "No" },
          ],
        },
      ],
      {
        type: "text",
        name: "customClauses.otherSpecifications",
        variant: "bordered",
        input: { placeholder: "Otras especificaciones del inmueble" },
        labeled: { label: { title: "Otras especificaciones" } },
      },
    ],
    [lateFees, parking, maintenanceFeeIncluded],
  );

  const onSubmit = async (values: OwnerFormValues) => {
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
      await createPublicFisicOwner({
        variables: {
          workspaceId,
          input: {
            owner: {
              clientId: clientId ?? undefined,
              isPublicForm: true,
              data: {
                name: values.firstName,
                secondName: values.secondName,
                lastName: values.lastName,
                secondLastName: values.secondLastName,
                curp: values.curp,
                rfc: values.rfc,
                email: values.email,
                phone: values.phone,
                occupation: values.occupation,
                nationality: values.nationality,
                birthDate: toDateString(values.birthDate),
                nue: values.nue,
                address: {
                  street: values.personalAddress.street,
                  exteriorNumber: values.personalAddress.exteriorNumber,
                  interiorNumber: values.personalAddress.interiorNumber,
                  zipCode: values.personalAddress.zipCode,
                  neighborhood: values.personalAddress.neighborhood,
                  municipality: values.personalAddress.municipality,
                  state: values.personalAddress.state,
                  currentSquareMeters: values.personalAddress.squareMeters
                    ? Number(values.personalAddress.squareMeters)
                    : 0,
                },
              },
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
        },
      });
      addToast({
        title: "Formulario enviado",
        description: "Tus datos han sido enviados correctamente.",
        color: "success",
        timeout: 4000,
      });
      setSubmitted(true);
    } catch (err: any) {
      addToast({
        title: "Error",
        description: "No se pudo enviar el formulario. Intenta nuevamente.",
        color: "danger",
        timeout: 4000,
      });
    }
  };

  // Mientras se valida el token del link no mostramos el formulario.
  if (validatingToken) {
    return (
      <div className="flex justify-center items-center bg-light-blue8 min-h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />
      </div>
    );
  }

  // Token inválido o expirado: no se permite llenar el formulario.
  if (tokenInvalid) {
    return (
      <div className="relative bg-light-blue8 px-4 py-12 min-h-screen">
        <div className="mx-auto max-w-[911px]">
          <div className="flex items-center gap-4 mb-10">
            <img src="/images/logo-rentiva.svg" alt="Logo" className="w-auto h-9" />
            <div>
              <AtTypographic level="h1" color="neutral2">
                Formulario del propietario
              </AtTypographic>
              <AtTypographic level="p" className="text-gray-500">
                Completa tus datos para continuar con la operación.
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
              <AtTypographic
                level="h2"
                color="neutral2"
                className="text-center"
              >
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
              <OrForm form={form} inputs={inputs} />
              <OrForm form={form} inputs={inputsAddress} />
              <OrForm form={form} inputs={inputsBank} />
              <OrForm form={form} inputs={inputsProperty} />
              <OrForm form={form} inputs={inputsServiceProof} />
              <OrForm form={form} inputs={inputsLease} />
              <OrForm form={form} inputs={inputsPropertyUse} />
              <OrForm form={form} inputs={inputsClauses} />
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

// ─── Route Export ─────────────────────────────────────────────────────────────

export default function PublicOwnerForm() {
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
      <OwnerFormContent idTransaction={idTransaction} />
    </ApolloProvider>
  );
}
