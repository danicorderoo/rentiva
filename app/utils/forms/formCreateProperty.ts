import { PropertyUseType } from "~/api/transactions/types";
import { OrFormProps } from "~/lib/atomic/organisms";
import {
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
  moneyRules,
} from "../validation";
import { PropertyGuaranteeStatus, PropertyType } from "~/api/property/types";
import { createPostalCodeFields } from "./addressFields";

const propertyRentAddress = createPostalCodeFields({
  groupKey: "propertyRent",
  zipFieldName: "postalCode",
  stateFieldName: "state",
  municipalityFieldName: "district",
  neighborFieldName: "neighborhood",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const propertyFormInputsRent: OrFormProps["inputs"] = [
  [
    {
      type: "text",
      name: "street",
      placeholder: "Calle",
      variant: "bordered",
      labeled: {
        label: { title: "Calle" },
        required: true,
      },
    },
    {
      type: "text",
      name: "interiorNumber",
      placeholder: "Número del inmueble",
      variant: "bordered",
      labeled: {
        label: { title: "Número exterior/interior" },
        required: true,
      },
    },
    propertyRentAddress.zip,
  ],

  [
    propertyRentAddress.colonia,
    propertyRentAddress.municipality,
    propertyRentAddress.state,
  ],

  [
    {
      type: "text",
      name: "area",
      placeholder: "Superficie en m²",
      variant: "bordered",
      labeled: {
        label: { title: "Superficie" },
        required: true,
        description: { title: "m² (metros cuadrados)" },
      },
    },
    {
      type: "text",
      name: "rooms",
      placeholder: "Número de habitaciones",
      variant: "bordered",
      labeled: {
        label: { title: "Habitaciones" },
        required: true,
      },
    },
    {
      type: "text",
      name: "bathrooms",
      placeholder: "Número de baños",
      variant: "bordered",
      labeled: {
        label: { title: "Baños" },
        required: true,
      },
    },
  ],

  {
    type: "text",
    name: "gasType",
    placeholder: "Tipo de gas",
    variant: "bordered",
    labeled: {
      label: { title: "Tipo de gas" },
      required: true,
    },
  },

  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de servicio (luz, agua, etc.)",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "serviceProofFile",
    labeled: {
      label: { title: "Comprobante de servicio" },
      required: true,
    },
  },

  {
    type: "label",
    name: "",
    info: {
      title: "Estado legal del inmueble",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "radio",
    name: "isFreeOfEncumbrance",
    columns: 2,
    options: [
      { value: "true", label: "En libertad de gravamen" },
      { value: "false", label: "Con gravamen" },
    ],
  },

  {
    type: "file",
    name: "propertyDeedFile",
    labeled: {
      label: { title: "Escritura del inmueble" },
      required: true,
    },
  },
  {
    type: "file",
    name: "propertyTaxFile",
    labeled: {
      label: { title: "Copia del predial" },
      required: true,
    },
  },
  {
    type: "file",
    name: "marriageCertificateFile",
    labeled: {
      label: { title: "Acta de matrimonio" },
      required: false,
    },
  },

  {
    type: "label",
    name: "",
    info: {
      title: "Folio real electrónico (RPP)",
      className: "text-base font-bold text-light-neutral1",
    },
  },

  {
    type: "radio",
    name: "hasRealFolio",
    options: [
      { value: "true", label: "Sí" },
      { value: "false", label: "No" },
    ],
  },

  {
    type: "text",
    name: "realFolioNumber",
    placeholder: "Número de folio real",
    variant: "bordered",
    labeled: {
      label: { title: "Número de folio real" },
      required: false,
    },
  },

  {
    type: "text",
    name: "comments",
    placeholder: "Comentarios adicionales",
    variant: "bordered",
    labeled: {
      label: { title: "Comentarios o aclaraciones" },
    },
  },
];

const propertyTransitionAddress = createPostalCodeFields({
  groupKey: "propertyTransition",
  zipFieldName: "data.address.postalCode",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreatePropertyTransition: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "label",
    info: {
      title: "Datos del domicilio que sera rentado",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      placeholder: "Calle",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 3,
          message: VALIDATION_MESSAGES.MIN_LENGTH(3),
        },
        pattern: {
          value: REGEX_PATTERNS.STREET,
          message:
            "La calle solo puede contener letras, numeros y caracteres comunes",
        },
      },
    },
    {
      type: "text",
      name: "data.address.externalNumber",
      placeholder: "Número del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EXTERIOR_NUMBER,
          message: "Ingrese un número exterior valido (ej: 123, 45A, 67-B)",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.address.interiorNumber",
      placeholder: "Número  interior del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número  interior",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número exterior valido (ej: 123, 45A, 67-B)",
        },
      },
    },
    propertyTransitionAddress.zip,
  ],
  [
    propertyTransitionAddress.state,
    propertyTransitionAddress.municipality,
    propertyTransitionAddress.colonia,
  ],
  [
    {
      type: "number",
      numberType: "int",
      name: "data.area",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Superficie",
        },
        required: false,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
    },
    {
      type: "number",
      numberType: "int",
      name: "data.rooms",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de habitaciones",
        },
        required: false,
      },
    },
    {
      type: "number",
      name: "data.bathrooms",
      numberType: "int",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de baños",
        },
        required: false,
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.gasType",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de gas",
        },
        required: false,
      },
    },
    {
      type: "radio",
      name: "data.independentServiceRoom",

      labeled: {
        label: {
          title: "Cuarto de servicio independiente",
        },
        required: true,
      },

      options: [
        { value: "true", label: "Si­" },
        { value: "false", label: "No" },
      ],
    },
  ],
  {
    type: "checkbox",
    name: "nameDirection",
    options: [
      {
        defaultSelected: true,
        value: "name",
        label:
          "Utilizar la dirección del inmueble como nombre o etiqueta personalizada",
      },
    ],
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de servicio (Luz, agua, tel, etc)",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "serviceProofFile",
  },
];

const propertyTransitionClientsAddress = createPostalCodeFields({
  groupKey: "propertyTransitionClients",
  zipFieldName: "data.address.postalCode",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreatePropertyTransitionClients: OrFormProps["inputs"] = [
  {
    type: "select",
    name: "data.type",
    placeholder: "Tipo de propiedad",
    variant: "bordered",
    options: [
      { value: PropertyUseType.HOUSE, label: "Casa" },
      { value: PropertyUseType.OFFICE, label: "Apartamento" },
      { value: PropertyUseType.LOCAL, label: "Comercial" },
      { value: PropertyUseType.OTHER, label: "Otro" },
    ],
    labeled: {
      label: {
        title: "Tipo de propiedad",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      placeholder: "Calle",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 3,
          message: VALIDATION_MESSAGES.MIN_LENGTH(3),
        },
        pattern: {
          value: REGEX_PATTERNS.STREET,
          message:
            "La calle solo puede contener letras, números y caracteres comunes",
        },
      },
    },
    {
      type: "text",
      name: "data.address.externalNumber",
      placeholder: "Número del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EXTERIOR_NUMBER,
          message: "Ingrese un número exterior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.address.interiorNumber",
      placeholder: "Número interior del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número exterior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    propertyTransitionClientsAddress.zip,
  ],
  [
    propertyTransitionClientsAddress.state,
    propertyTransitionClientsAddress.municipality,
    propertyTransitionClientsAddress.colonia,
  ],
  [
    {
      type: "number",
      numberType: "int",
      name: "data.area",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Superficie",
        },
        required: false,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
    },
    {
      type: "number",
      numberType: "int",
      name: "data.rooms",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de habitaciones",
        },
        required: false,
      },
    },
    {
      type: "number",
      name: "data.bathrooms",
      numberType: "int",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de baños",
        },
        required: false,
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.gasType",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de gas",
        },
        required: false,
      },
    },
    {
      type: "radio",
      name: "data.independentServiceRoom",

      labeled: {
        label: {
          title: "Cuarto de servicio independiente",
        },
        required: true,
      },

      options: [
        { value: "true", label: "Sí" },
        { value: "false", label: "No" },
      ],
    },
  ],
  {
    type: "checkbox",
    name: "nameDirection",
    options: [
      {
        defaultSelected: true,
        value: "name",
        label:
          "Utilizar la dirección del inmueble como nombre o etiqueta personalizada",
      },
    ],
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de servicio (Luz, agua, tel, etc)",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "serviceProofFile",
  },
];

export const inputsIsCreate: OrFormProps["inputs"] = [
  {
    type: "checkbox",
    name: "isCreate",
    options: [
      {
        defaultSelected: false,
        value: "true",
        label: "Este es un nuevo inmueble",
      },
    ],
  },
];

export const inputsCreateTransition: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del arrendamiento",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "number",
      name: "data.leaseDetails.monthlyRent",
      placeholder: "Renta mensual",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Renta mensual",
        },
        required: true,
      },
      rules: moneyRules(),
    },
    {
      type: "date",
      name: "data.leaseDetails.startDate",
      variant: "bordered",
      labeled: {
        label: {
          title: "Fecha de inicio",
        },
        required: false,
      },
    },
    {
      type: "number",
      name: "data.leaseDetails.durationInMonths",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      placeholder: "Número de meses del arrendamiento",
      labeled: {
        label: {
          title: "Duración del arrendamiento",
        },
        required: false,
      },
    },
  ],
  {
    type: "radio",
    name: "data.leaseDetails.securityDeposit.required",
    labeled: {
      label: {
        title: "Depósito en garantía",
      },
      required: true,
    },

    defaultValue: false,
    options: [
      { value: true, label: "Sí" },
      { value: false, label: "No" },
    ],
  },
  [
    {
      type: "number",
      name: "data.leaseDetails.securityDeposit.amount",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Monto del depósito",
        },
        required: true,
      },
      rules: moneyRules(),
    },
    {
      type: "number",
      name: "data.leaseDetails.securityDeposit.additional",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Depósito adicional",
        },
        required: true,
      },
      rules: moneyRules(),
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Uso del inmueble",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "select",
      name: "data.leaseDetails.propertyUse",
      variant: "bordered",
      labeled: {
        label: {
          title: "Destino o tipo de inmueble",
        },
        required: false,
      },
      options: [
        { value: "GARAGE", label: "Garaje" },
        { value: "HOUSE", label: "Casa" },
        { value: "LAND", label: "Tierras" },
        { value: "LOCAL", label: "Local comercial" },
        { value: "OFFICE", label: "Oficinas" },
        { value: "OTHER", label: "Otro" },
      ],
    },
    {
      type: "text",
      name: "data.leaseDetails.specificUse",
      variant: "bordered",
      labeled: {
        label: {
          title: "Uso exacto que se le dará",
        },
        required: false,
      },
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Datos para cláusulas personalizadas",
      className: "text-sm font-semibold text-light-neutral2",
    },
    tooltip: {
      title: "Este correo será usado para invitar al colaborador",
      variant: "info",
    },
  },
  [
    {
      type: "radio",
      name: "data.interesesMotatorios",
      labeled: {
        label: {
          title: "Intereses moratorios",
        },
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
      name: "data.hasParking",
      labeled: {
        label: {
          title: "Estacionamiento",
        },
        required: true,
      },

      defaultValue: true,
      options: [
        { value: true, label: "Sí" },
        { value: false, label: "No" },
      ],
    },
  ],
  [
    {
      type: "text",
      name: "data.maintenanceFee",
      variant: "bordered",
      labeled: {
        label: {
          title: "Porcentaje mensual",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "data.numberLetterOrBoxing",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número, letra o identificación del cajón",
        },
        required: true,
      },
    },
  ],
  {
    type: "radio",
    name: "data.maintenance",
    labeled: {
      label: {
        title: "Cuota de mantenimiento incluida dentro de la renta",
      },
      required: true,
    },

    defaultValue: "NoIncluido",
    options: [
      { value: "Incluido", label: "Incluido" },
      { value: "NoIncluido", label: "No incluido" },
      { value: "sinMantenimiento", label: "Sin mantenimiento" },
    ],
  },
  {
    type: "number",
    name: "data.amountMaintenance",
    radius: "md",
    variant: "bordered",
    labelPlacement: "outside",
    color: "neutral6",
    labeled: {
      label: {
        title: "Monto del mantenimiento",
      },
      required: false,
    },
    rules: moneyRules({ required: false, min: 100 }),
  },
  [
    {
      type: "radio",
      name: "dta.commonAreas",
      labeled: {
        label: {
          title: "Uso de áreas comunes",
        },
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
      name: "data.petsAllowed",
      labeled: {
        label: {
          title: "Acepta mascotas",
        },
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
      name: "data.includesInventory",
      labeled: {
        label: {
          title: "Anexa inventario",
        },
        required: true,
      },

      defaultValue: true,
      options: [
        { value: true, label: "Sí" },
        { value: false, label: "No" },
      ],
    },
  ],
  {
    type: "text",
    name: "data.comments",
    variant: "bordered",
    placeholder: "Indique cualquier otra especificación del inmueble",
    labeled: {
      label: {
        title: "Otras especificaciones",
      },
      required: true,
    },
  },
];

const propertyFormPart1Address = createPostalCodeFields({
  groupKey: "propertyFormPart1",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.district",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const propertyFormInputsPart1: OrFormProps["inputs"] = [
  [
    {
      type: "select",
      name: "propertyType",
      placeholder: "Elige el tipo de propiedad",
      variant: "bordered",
      options: [
        { value: "", label: "Elige el tipo de propiedad" },
        { value: "CASA", label: "Casa" },
        { value: "LOCAL", label: "Local" },
        { value: "BODEGA", label: "Bodega" },
        { value: "OFICINA", label: "Oficina" },
      ],
      labeled: {
        label: {
          title: "Tipo de inmueble",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "data.address.street",
      placeholder: "Calle",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "data.address.number",
      placeholder: "Número del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.address.interior",
      placeholder: "Número interior del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
        },
        required: false,
      },
      rules: {},
    },
    propertyFormPart1Address.zip,
  ],
  [
    propertyFormPart1Address.colonia,
    propertyFormPart1Address.municipality,
    propertyFormPart1Address.state,
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de servicio (Luz, agua, tel, etc)",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "",
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inmueble en garantía",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inmueble en garantía",

      className: "text-sm font-normal text-light-neutral4",
    },
  },
  {
    type: "radio",
    name: "",
    columns: 2,
    options: [
      {
        value: "1",
        label: "En libertad de Gravamen",
      },
      { value: "2", label: "Con hipoteca" },
      { value: "3", label: "Con fianza vigente" },
      { value: "4", label: "Con fianza vencida sin cancelar" },
    ],
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del fiador",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "propertyReferences",
    labeled: {
      label: {
        title: "Escrituras completas del inmueble en garantía",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "",
    labeled: {
      label: {
        title: "Copia del predial",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "",
    labeled: {
      label: {
        title: "Acta de matrimonio",
      },
      required: true,
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos inmueble RPP",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "radio",
    name: "folioReal",

    options: [
      { value: true, label: "Si" },
      { value: false, label: "No" },
    ],
  },
  [
    {
      type: "text",
      name: "",
      placeholder: "321123",
      variant: "bordered",
      labeled: {
        label: {
          title: "Libro",
        },
      },
    },
    {
      type: "text",
      name: "s",
      placeholder: "Sección",
      variant: "bordered",
      labeled: {
        label: {
          title: "Sección",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "",
      placeholder: "Tomo",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tomo",
        },
      },
    },
    {
      type: "text",
      name: "",
      placeholder: "Volumen",
      variant: "bordered",
      labeled: {
        label: {
          title: "Volumen",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "",
      placeholder: "Foja",
      variant: "bordered",
      labeled: {
        label: {
          title: "Foja",
        },
      },
    },
    {
      type: "text",
      name: "",
      placeholder: "Partida",
      variant: "bordered",
      labeled: {
        label: {
          title: "Partida",
        },
      },
    },
  ],
  {
    type: "text",
    name: "",
    placeholder: "Ingresa tus comentarios de ser necesarios",
    variant: "bordered",
    labeled: {
      label: {
        title: "Comentarios o aclaraciones",
      },
    },
  },
  {
    type: "file",
    name: "",
    labeled: {
      label: {
        title: "Copia de las escrituras",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "folioRealOSeccion",
    labeled: {
      label: {
        title: "Carta de finalización de folio electrónico",
      },
      required: true,
    },
  },
];

export const propertyFormInputsPart2: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "",
    info: {
      title: "¿El inmueble cuenta con lo siguiente?",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "checkbox",
    name: "selectCheckbox",
    columns: 3,
    options: [
      {
        value: "maintenanceIncluded",
        label: "Cuota de mantenimiento incluido dentro de la renta",
      },
      { value: "hasParking", label: "Estacionamiento" },
      { value: "commonAreas", label: "Áreas comunes" },
      { value: "petsAllowed", label: "Se permiten mascotas" },
      {
        value: "independentServiceRoom",
        label: "Cuarto de servicio independiente ",
      },
      {
        value: "includesInventory",
        label: "Anexa inventario",
      },
    ],
  },
  [
    {
      type: "text",
      name: "maintenanceFee",
      placeholder: "Ingresa el monto de la cuota de mantenimiento",
      variant: "bordered",
      labeled: {
        label: {
          title: "Cuota de mantenimiento ($)",
        },
        required: true,
      },
      rules: moneyRules({ min: 100 }),
    },
    {
      type: "text",
      name: "parkingSpaces",
      placeholder: "Ingresa número de estacionamientos",
      variant: "bordered",
      labeled: {
        label: {
          title: "N° de estacionamiento (s)",
        },
        required: true,
      },
    },
  ],
  [
    {
      type: "text",
      name: "parkingSpotId",
      placeholder: "Ingresa la identificación de cajón",
      variant: "bordered",
      labeled: {
        label: {
          title: "Identificación de cajón(es)",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "gasType",
      placeholder: "Tipo de gas que posee el inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de gas",
        },
        required: true,
      },
    },
  ],
  [
    {
      type: "text",
      name: "propertyArea",
      placeholder: "Ingresa la superficie en M2",
      variant: "bordered",
      labeled: {
        label: {
          title: "Superficie del inmueble",
        },
        required: true,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
    },
    {
      type: "text",
      name: "bedrooms",
      placeholder: "N° de habitaciones",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de habitaciones",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "bathrooms",
      placeholder: "N° de baños",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de baños",
        },
        required: true,
      },
    },
  ],
  {
    type: "text",
    name: "otherSpecifications",
    placeholder: "Indique cualquier otra especificación del inmueble",
    variant: "bordered",
    labeled: {
      label: {
        title: "Otras especificaciones",
      },
      required: true,
    },
  },
];
// Formulario mejorado para propiedades en renta con validaciones completas
const propertyRentWithValidationAddress = createPostalCodeFields({
  groupKey: "propertyRentWithValidation",
  zipFieldName: "data.address.postalCode",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreatePropertyRentWithValidation: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del domicilio que será rentado",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "select",
    name: "data.type",
    placeholder: "Tipo de propiedad",
    variant: "bordered",
    options: [
      { value: PropertyType.HOME, label: "Casa" },
      { value: PropertyType.COMMERCIAL, label: "Comercial" },
      { value: PropertyType.LOCAL, label: "Local" },
      { value: PropertyType.OFFICE, label: "Oficina" },
    ],
    labeled: {
      label: {
        title: "Tipo de propiedad",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      placeholder: "Calle",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 3,
          message: VALIDATION_MESSAGES.MIN_LENGTH(3),
        },
        pattern: {
          value: REGEX_PATTERNS.STREET,
          message:
            "La calle solo puede contener letras, números y caracteres comunes",
        },
      },
    },
    {
      type: "text",
      name: "data.address.externalNumber",
      placeholder: "Número del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EXTERIOR_NUMBER,
          message: "Ingrese un número exterior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.address.interiorNumber",
      placeholder: "Número interior del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número interior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    propertyRentWithValidationAddress.zip,
  ],
  [
    propertyRentWithValidationAddress.state,
    propertyRentWithValidationAddress.municipality,
    propertyRentWithValidationAddress.colonia,
  ],
  [
    {
      type: "number",
      numberType: "int",
      name: "data.area",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Superficie (m²)",
        },
        required: false,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
      rules: {
        min: {
          value: 1,
          message: "La superficie debe ser mayor a 0",
        },
      },
    },
    {
      type: "number",
      numberType: "int",
      name: "data.rooms",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de habitaciones",
        },
        required: false,
      },
      rules: {
        min: {
          value: 1,
          message: "Debe tener al menos 1 habitación",
        },
      },
    },
    {
      type: "number",
      name: "data.bathrooms",
      numberType: "int",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de baños",
        },
        required: false,
      },
      rules: {
        min: {
          value: 1,
          message: "Debe tener al menos 1 baño",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.gasType",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de gas",
        },
        required: false,
      },
    },
    {
      type: "radio",
      name: "data.independentServiceRoom",
      labeled: {
        label: {
          title: "Cuarto de servicio independiente",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
      defaultValue: false,
      options: [
        { value: "true", label: "Sí" },
        { value: "false", label: "No" },
      ],
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de servicio (Luz, agua, tel, etc)",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "serviceProofFile",
    labeled: {
      label: {
        title: "Comprobante de servicio",
      },
      required: false,
    },
  },
];

const propertyBaseFieldsAddress = createPostalCodeFields({
  groupKey: "propertyBaseFields",
  zipFieldName: "data.address.postalCode",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const baseFields: OrFormProps["inputs"] = [
  {
    type: "select",
    name: "data.type",
    placeholder: "Tipo de propiedad",
    variant: "bordered",
    options: [
      { value: PropertyUseType.HOUSE, label: "Casa" },
      { value: PropertyUseType.OFFICE, label: "Apartamento" },
      { value: PropertyUseType.LOCAL, label: "Comercial" },
      { value: PropertyUseType.OTHER, label: "Otro" },
    ],
    labeled: {
      label: {
        title: "Tipo de propiedad",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      placeholder: "Calle",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 3,
          message: VALIDATION_MESSAGES.MIN_LENGTH(3),
        },
        pattern: {
          value: REGEX_PATTERNS.STREET,
          message:
            "La calle solo puede contener letras, números y caracteres comunes",
        },
      },
    },
    {
      type: "text",
      name: "data.address.externalNumber",
      placeholder: "Número del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EXTERIOR_NUMBER,
          message: "Ingrese un número exterior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.address.interiorNumber",
      placeholder: "Número interior del inmueble",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número interior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    propertyBaseFieldsAddress.zip,
  ],
  [
    propertyBaseFieldsAddress.state,
    propertyBaseFieldsAddress.municipality,
    propertyBaseFieldsAddress.colonia,
  ],
];

export const commonFields: OrFormProps["inputs"] = [
  [
    {
      type: "number",
      numberType: "int",
      name: "data.area",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "Superficie",
        },
        required: false,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
      rules: {
        min: {
          value: 1,
          message: "La superficie debe ser mayor a 0",
        },
      },
    },
    {
      type: "number",
      numberType: "int",
      name: "data.rooms",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de habitaciones",
        },
        required: false,
      },
      rules: {
        min: {
          value: 1,
          message: "Debe tener al menos 1 habitaciones",
        },
      },
    },
    {
      type: "number",
      numberType: "int",
      name: "data.bathrooms",
      radius: "md",
      variant: "bordered",
      labelPlacement: "outside",
      color: "neutral6",
      labeled: {
        label: {
          title: "N° de baños",
        },
        required: false,
      },
      rules: {
        min: {
          value: 1,
          message: "Debe tener al menos 1 baño",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.gasType",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de gas",
        },
        required: false,
      },
    },
    {
      type: "radio",
      name: "data.independentServiceRoom",
      labeled: {
        label: {
          title: "Cuarto de servicio independiente",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
      options: [
        { value: "true", label: "Sí" },
        { value: "false", label: "No" },
      ],
    },
  ],
];
