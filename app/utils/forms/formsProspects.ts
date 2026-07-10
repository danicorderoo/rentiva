import { OrFormProps } from "~/lib/atomic/organisms";
import {
  isValidEmail,
  isValidPhoneMX,
  isValidRFC,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
  moneyRules,
} from "../validation";
import {
  OCCUPATION_OPTIONS,
  hideCompanyIfRetired,
} from "./occupationVisibility";
import { createPostalCodeFields } from "./addressFields";
import { hideSpouseFields, hideMarriageCertificate } from "./spouseVisibility";
import { hideImmigrationDocument } from "./nationalityVisibility";
import {
  IDENTIFICATION_TYPES,
  NATIONALITIES,
  REFERENCE_RELATIONS,
} from "../constants/mexicoData";

export const inputsCreateFisicProspects = [
  //personal
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos personales del inquilino",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "name",
      variant: "bordered",
      placeholder: "Ingresa tu nombre",
      labeled: {
        label: {
          title: "Nombre(s)",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message: "El nombre solo puede contener letras, espacios y acentos",
        },
      },
    },
    {
      type: "text",
      name: "surename",
      variant: "bordered",
      placeholder: "Ingresa tus apellidos",
      labeled: {
        label: {
          title: "Apellidos",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message:
            "Los apellidos solo pueden contener letras, espacios y acentos",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "email",
      variant: "bordered",
      placeholder: "Ingresa tu correo electrónico",
      labeled: {
        label: {
          title: "Correo electrónico",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: "El campo es requerido",
        pattern: {
          value: REGEX_PATTERNS.EMAIL,
          message: "Ingrese un correo válido",
        },
        validate: {
          validEmail: (value: any) => isValidEmail(value) || "Correo inválido",
        },
      },
    },
    {
      type: "select",
      name: "nationality",
      variant: "bordered",
      placeholder: "Elige tu país de origen",
      labeled: {
        label: {
          title: "Nacionalidad",
          color: "wings",
        },
        required: true,
      },
      options: NATIONALITIES,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  [
    {
      type: "text",
      name: "localPhone",
      variant: "bordered",
      placeholder: "Ingresa tu teléfono local",
      labeled: {
        label: {
          title: "Teléfono local",
          color: "wings",
        },
        required: false,
      },
      rules: {
        validate: {
          validPhone: (value: any) =>
            !value ||
            value.trim() === "" ||
            isValidPhoneMX(value) ||
            VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "cellPhone",
      variant: "bordered",
      placeholder: "Ingresa tu celular",
      labeled: {
        label: {
          title: "Celular",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "rfc",
      variant: "bordered",
      placeholder: "Ingresa tu RFC",
      labeled: {
        label: {
          title: "RFC",
          color: "wings",
        },
        required: false,
      },
      rules: {
        validate: {
          validRFC: (value: any) =>
            !value ||
            value.trim() === "" ||
            isValidRFC(value) ||
            VALIDATION_MESSAGES.INVALID_RFC,
        },
      },
    },
    {
      type: "select",
      name: "typeOfId",
      variant: "bordered",
      placeholder: "Elige tu tipo de identificación",
      labeled: {
        label: {
          title: "Tipo de identificación",
          color: "wings",
        },
        required: true,
      },
      options: IDENTIFICATION_TYPES,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "select",
    name: "maritalStatus",
    variant: "bordered",
    placeholder: "Elige tu estado civil",
    labeled: {
      label: {
        title: "Estado civil",
        color: "wings",
      },
      required: false,
    },
    options: [
      { label: "Soltero(a)", value: "SINGLE" },
      { label: "Casado(a)", value: "MARRIED" },
      { label: "Divorciado(a)", value: "DIVORCED" },
      { label: "Separado(a)", value: "SEPARATED" },
      { label: "Viudo(a)", value: "WIDOWED" },
      { label: "Unión libre", value: "DOMESTIC_PARTNERSHIP" },
    ],
  },
  {
    type: "file",
    name: "immigrationDocument",
    uploadKey: "immigrationDocument",
    // Solo aplica a extranjeros: se oculta si la nacionalidad no es extranjera.
    hidden: hideImmigrationDocument,
    labeled: {
      label: {
        title: "Documento migratorio (solo extranjeros)",
        color: "wings",
      },
      subtitle: {
        title:
          "Pasaporte vigente / tarjeta de residente temporal / tarjeta de residente permanente.",
      },
      required: false,
    },
  },
  [
    {
      type: "number",
      name: "occupants",
      variant: "bordered",
      placeholder: "Ingresa el n° de personas a habitar",
      labeled: {
        label: {
          title: "Cantidad de ocupantes del inmueble",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "number",
      name: "adults",
      variant: "bordered",
      placeholder: "Ingresa el n° de adultos",
      labeled: {
        label: {
          title: "Número de adultos",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "text",
      name: "kinship",
      variant: "bordered",
      placeholder: "Ingresa el parentesco",
      labeled: {
        label: {
          title: "Parentesco",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  //conyuge
  {
    type: "label",
    name: "",
    hidden: hideSpouseFields,
    info: {
      title: "Datos del cónyuge",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "spouse.name",
      hidden: hideSpouseFields,
      variant: "bordered",
      placeholder: "Ingresa el nombre del cónyuge",
      labeled: {
        label: {
          title: "Nombre(s)",
          color: "wings",
        },
        required: false,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message: "El nombre solo puede contener letras, espacios y acentos",
        },
      },
    },
    {
      type: "text",
      name: "spouse.surename",
      hidden: hideSpouseFields,
      variant: "bordered",
      placeholder: "Ingresa el apellidos del cónyuge",
      labeled: {
        label: {
          title: "Apellidos",
          color: "wings",
        },
        required: false,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message:
            "Los apellidos solo pueden contener letras, espacios y acentos",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "spouse.workData.occupancy",
      hidden: hideSpouseFields,
      variant: "bordered",
      placeholder: "Ingresa la ocupación del cónyuge",
      labeled: {
        label: {
          title: "Ocupación",
          color: "wings",
        },
        required: false,
      },
    },
    {
      type: "text",
      name: "spouse.rfc",
      hidden: hideSpouseFields,
      variant: "bordered",
      placeholder: "Ingresa el RFC del cónyuge",
      labeled: {
        label: {
          title: "RFC",
          color: "wings",
        },
        required: false,
      },
      rules: {
        validate: {
          validRFC: (value: any) =>
            !value ||
            value.trim() === "" ||
            isValidRFC(value) ||
            VALIDATION_MESSAGES.INVALID_RFC,
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "spouse.workData.companyPhone",
      hidden: hideSpouseFields,
      variant: "bordered",
      placeholder: "Ingresa el teléfono de trabajo del cónyuge",
      labeled: {
        label: {
          title: "Teléfono de trabajo",
          color: "wings",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "cellPhone",
      hidden: hideSpouseFields,
      variant: "bordered",
      placeholder: "Ingresa el celular del cónyuge",
      labeled: {
        label: {
          title: "Celular",
          color: "wings",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  {
    type: "text",
    name: "spouse.email",
    hidden: hideSpouseFields,
    variant: "bordered",
    placeholder: "Ingresa el correo electrónico del cónyuge",
    labeled: {
      label: {
        title: "Correo",
        color: "wings",
      },
      required: false,
    },
    rules: {
      pattern: {
        value: REGEX_PATTERNS.EMAIL,
        message: "Ingrese un correo válido",
      },
      validate: {
        validEmail: (value: any) => isValidEmail(value) || "Correo inválido",
      },
    },
  },
  {
    type: "file",
    name: "spouse.marriageCertificate",
    hidden: hideMarriageCertificate,
    uploadKey: "marriageCertificate",
    labeled: {
      label: {
        title: "Acta de matrimonio",
        color: "wings",
      },
      required: false,
    },
  },
] as OrFormProps["inputs"];
// Domicilio de la empresa validado por código postal: al escribir el CP se
// consulta la API y se autocompletan estado, demarcación territorial y colonia.
const moralProspectsAddress = createPostalCodeFields({
  groupKey: "moralProspects",
  zipFieldName: "address.zip",
  stateFieldName: "address.state",
  municipalityFieldName: "address.province",
  neighborFieldName: "address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateMoralProspects: OrFormProps["inputs"] = [
  //empresa
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos personales del inquilino",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "basicData.name",
      variant: "bordered",
      placeholder: "Ingresa el nombre comercial",
      labeled: {
        label: {
          title: "Nombre comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message: "El nombre solo puede contener letras, espacios y acentos",
        },
      },
    },
    {
      type: "text",
      name: "basicData.legalName",
      variant: "bordered",
      placeholder: "Ingresa la razón social",
      labeled: {
        label: {
          title: "Razón social",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.email",
      variant: "bordered",
      placeholder: "Ingresa el correo electrónico de la empresa",
      labeled: {
        label: {
          title: "Correo del representante",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EMAIL,
          message: "Ingrese un correo válido",
        },
        validate: {
          validEmail: (value: any) => isValidEmail(value) || "Correo inválido",
        },
      },
    },
    {
      type: "text",
      name: "basicData.phone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "basicData.rfc",
      variant: "bordered",
      placeholder: "Ingresa el RFC de la empresa",
      labeled: {
        label: {
          title: "RFC de la empresa",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        validate: {
          validRFC: (value: any) =>
            !value ||
            value.trim() === "" ||
            isValidRFC(value) ||
            VALIDATION_MESSAGES.INVALID_RFC,
        },
      },
    },
    {
      type: "text",
      name: "basicData.businessActivity",
      variant: "bordered",
      placeholder: "Ingresa la actividad o giro de la empresa",
      labeled: {
        label: {
          title: "Actividad o giro",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
  ],
  {
    type: "text",
    name: "basicData.webPage",
    variant: "bordered",
    placeholder: "Ingresa el sitio web de la empresa",
    labeled: {
      label: {
        title: "Página web",
        color: "wings",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
      pattern: {
        value: REGEX_PATTERNS.URL,
        message: "La dirección web debe ser valida",
      },
    },
  },
  //datos de contacto
  {
    type: "label",
    name: "",
    info: {
      title: "Datos de la persona de contacto",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "primaryContact.name",
      variant: "bordered",
      placeholder: "Ingresa el nombre de la persona de contacto",
      labeled: {
        label: {
          title: "Nombre de persona de contacto",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message: "El nombre solo puede contener letras, espacios y acentos",
        },
      },
    },
    {
      type: "text",
      name: "primaryContact.surename",
      variant: "bordered",
      placeholder: "Ingresa el apellido de la persona de contacto",
      labeled: {
        label: {
          title: "Apellido de persona de contacto",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
        pattern: {
          value: REGEX_PATTERNS.NAME,
          message:
            "Los apellidos solo pueden contener letras, espacios y acentos",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "primaryContact.email",
      variant: "bordered",
      placeholder: "Ingresa el correo de la persona de contacto",
      labeled: {
        label: {
          title: "Correo electrónico de persona de contacto",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EMAIL,
          message: "Ingrese un correo válido",
        },
        validate: {
          validEmail: (value: any) => isValidEmail(value) || "Correo inválido",
        },
      },
    },
    {
      type: "text",
      name: "primaryContact.phone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la persona de contacto",
      labeled: {
        label: {
          title: "Teléfono",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  //direccion de empresa
  {
    type: "label",
    name: "",
    info: {
      title: "Domicilio de la empresa",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "address.street",
      variant: "bordered",
      placeholder: "Ingresa la calle del inmueble de la empresa",
      labeled: {
        label: { title: "Calle", color: "wings" },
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
      name: "address.number",
      variant: "bordered",
      placeholder: "Ingresa el número exterior del inmueble",
      labeled: {
        label: { title: "Número exterior", color: "wings" },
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
      name: "address.interior",
      variant: "bordered",
      placeholder: "Ingresa el número interior del inmueble",
      labeled: {
        label: { title: "Número interior", color: "wings" },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número interior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    moralProspectsAddress.zip,
  ],
  [
    moralProspectsAddress.state,
    moralProspectsAddress.municipality,
    moralProspectsAddress.colonia,
  ],
];
export const inputsCreateFisicProspectsWorkData: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Información Laborales",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "select",
      name: "workData.occupation",
      variant: "bordered",
      placeholder: "Selecciona tu ocupación",
      options: OCCUPATION_OPTIONS,
      labeled: {
        label: { title: "Ocupación", color: "wings" },
        required: true,
      },
      rules: { required: VALIDATION_MESSAGES.REQUIRED },
    },
    {
      type: "text",
      name: "workData.antiquity",
      variant: "bordered",
      placeholder: "Antigüedad en el trabajo",
      labeled: {
        label: { title: "Antigüedad", color: "wings" },
        required: true,
      },
      rules: { required: VALIDATION_MESSAGES.REQUIRED },
    },
    {
      type: "text",
      name: "workData.jobSeniority",
      variant: "bordered",
      placeholder: "Puesto de trabajo",
      labeled: {
        label: { title: "Puesto", color: "wings" },
        required: true,
      },
      rules: { required: VALIDATION_MESSAGES.REQUIRED },
    },
  ],
  [
    {
      type: "text",
      name: "workData.companyName",
      variant: "bordered",
      placeholder: "Ingresa el nombre de la empresa",
      hidden: hideCompanyIfRetired,
      labeled: {
        label: { title: "Empresa", color: "wings" },
        required: true,
      },
      rules: { required: VALIDATION_MESSAGES.REQUIRED },
    },
    {
      type: "text",
      name: "workData.companyPhone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      hidden: hideCompanyIfRetired,
      labeled: {
        label: { title: "Teléfono", color: "wings" },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  [
    {
      type: "number",
      name: "workData.monthlyIncome",
      variant: "bordered",
      placeholder: "Ingresa el monto de tus ingresos mensuales",
      labeled: {
        label: { title: "Ingresos mensuales", color: "wings" },
        required: true,
      },
      rules: moneyRules(),
    },
    {
      type: "text",
      name: "workData.occupation",
      variant: "bordered",
      placeholder: "Ingresa el modo de crédito si aplica",
      labeled: {
        label: { title: "Se acredita con", color: "wings" },
        required: false,
      },
    },
  ],
];

export const inputsCreateFisicProspectsDocuments: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Información Laborales",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "select",
      name: "workData.occupation",
      variant: "bordered",
      placeholder: "Selecciona tu ocupación",
      options: OCCUPATION_OPTIONS,
      labeled: {
        label: {
          title: "Ocupación",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "workData.antiquity",
      variant: "bordered",
      placeholder: "Antigüedad en el trabajo",
      labeled: {
        label: {
          title: "Antigüedad",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "workData.jobSeniority",
      variant: "bordered",
      placeholder: "Puesto de trabajo",
      labeled: {
        label: {
          title: "Puesto",
          color: "wings",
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
      name: "workData.companyName",
      variant: "bordered",
      placeholder: "Ingresa el nombre de la empresa",
      hidden: hideCompanyIfRetired,
      labeled: {
        label: {
          title: "Empresa",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "workData.companyPhone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      hidden: hideCompanyIfRetired,
      labeled: {
        label: {
          title: "Teléfono",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  [
    {
      type: "number",
      name: "workData.monthlyIncome",
      variant: "bordered",
      placeholder: "Ingresa el monto de tus ingresos mensuales",
      labeled: {
        label: {
          title: "Ingresos mensuales",
          color: "wings",
        },
        required: true,
      },
      rules: moneyRules(),
    },
    {
      type: "text",
      name: "workData.occupation",
      variant: "bordered",
      placeholder: "Ingresa el modo de crédito si aplica",
      labeled: {
        label: {
          title: "Se acredita con",
          color: "wings",
        },
        required: false,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
  //documentos
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del inquilino",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "file",
    name: "readerCredential",
    uploadKey: "readerCredential",
    labeled: {
      label: {
        title: "Identificación",
        color: "wings",
      },
      subtitle: {
        title:
          "INE / IFE / pasaporte vigente / cédula profesional / cartilla del servicio militar nacional no mayor a 5 años de expedición.",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "proofAddress",
    uploadKey: "proofAddress",
    labeled: {
      label: {
        title: "Comprobante de domicilio actual",
        color: "wings",
      },
      subtitle: {
        title: "Menor a 3 meses de su expedición.",
      },
      required: true,
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobantes de ingresos",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2 mt-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title:
        "Sube 3 comprobantes: recibos de nómina o estados de cuenta bancarios de los últimos 3 meses (3 a 1 sobre la renta).",
      color: "neutral3",
      className: "text-xs text-light-neutral3 mb-2",
    },
  },
  {
    type: "file",
    name: "workData.incomeStatements.0",
    uploadKey: "incomeStatements_0",
    labeled: {
      label: {
        title: "Comprobante 1",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "workData.incomeStatements.1",
    uploadKey: "incomeStatements_1",
    labeled: {
      label: {
        title: "Comprobante 2",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "workData.incomeStatements.2",
    uploadKey: "incomeStatements_2",
    labeled: {
      label: {
        title: "Comprobante 3",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "immigrationDocument",
    uploadKey: "immigrationDocument",
    labeled: {
      label: {
        title: "Documento migratorio (solo extranjeros)",
        color: "wings",
      },
      subtitle: {
        title:
          "Pasaporte vigente / tarjeta de residente temporal / tarjeta de residente permanente.",
      },
      required: false,
    },
  },
];

export const inputsCreateMoralProspectsRepresentative: OrFormProps["inputs"] = [
  //datos del representante
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Representante legal con actos de administración",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "representatives.name",
      variant: "bordered",
      placeholder: "Ingresa el nombre del representante",
      labeled: {
        label: {
          title: "Nombre del representante",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "representatives.surename",
      variant: "bordered",
      placeholder: "Ingresa el apellido del representante",
      labeled: {
        label: {
          title: "Apellido del representante",
          color: "wings",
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
      type: "select",
      name: "representatives.nationality",
      variant: "bordered",
      placeholder: "Elige tu país de origen",
      labeled: {
        label: {
          title: "Nacionalidad",
          color: "wings",
        },
        required: true,
      },
      options: NATIONALITIES,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "representatives.rfc",
      variant: "bordered",
      placeholder: "Ingresa el RFC del representante",
      labeled: {
        label: {
          title: "RFC",
          color: "wings",
        },
        required: false,
      },
      rules: {
        validate: {
          validRFC: (value: any) =>
            !value ||
            value.trim() === "" ||
            isValidRFC(value) ||
            VALIDATION_MESSAGES.INVALID_RFC,
        },
      },
    },
  ],
  [
    {
      type: "number",
      name: "representatives.localPhone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono del representante",
      labeled: {
        label: {
          title: "Teléfono local",
          color: "wings",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "representatives.cellPhone",
      variant: "bordered",
      placeholder: "Ingresa el celular del repesentante",
      labeled: {
        label: {
          title: "Celular",
          color: "wings",
        },
        required: true,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
  ],
];

export const inputsCreateMoralProspectsDocuments: OrFormProps["inputs"] = [
  //documentos
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del inquilino",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Identificación oficial del representante legal",

        color: "wings",
      },
      subtitle: {
        title: "Deberá contar con poder para actos de administración.",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Acta constitutiva",

        color: "wings",
      },
      subtitle: {
        title: "Con modificaciones y poderes de la empresa.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Poder Notarial (si aplica)",

        color: "wings",
      },
      subtitle: {
        title:
          "Solo necesario si el contrato será firmado por alguien que no aparece como representante legal en el acta constitutiva.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "R.F.C.",

        color: "wings",
      },
      subtitle: {
        title: "Con homoclave.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Comprobante de domicilio",

        color: "wings",
      },
      subtitle: {
        title: "Actual, de fecha menor a 3 meses.",
      },
      required: true,
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobantes de solvencia económica",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2 mt-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title:
        "Sube 3 comprobantes: estados de cuenta bancarios completos de los últimos 3 meses (no de crédito).",
      color: "neutral3",
      className: "text-xs text-light-neutral3 mb-2",
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Comprobante 1",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Comprobante 2",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "documents",
    labeled: {
      label: {
        title: "Comprobante 3",
        color: "wings",
      },
      required: true,
    },
  },
];

export const inputsCreateFisicProspectsReference: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias personales (Deben ser localizables)",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 1",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  {
    type: "text",
    name: "references.name_1",
    variant: "bordered",
    placeholder: "Ingresa el nombre completo de la referencia",
    labeled: {
      label: {
        title: "Nombre completo",
        color: "wings",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
      minLength: {
        value: 2,
        message: VALIDATION_MESSAGES.MIN_LENGTH(2),
      },
      pattern: {
        value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
        message: "El nombre solo puede contener letras, espacios y acentos",
      },
    },
  },
  [
    {
      type: "text",
      name: "references.phone_1",
      variant: "bordered",
      placeholder: "Ingresa el número de años",
      labeled: {
        label: {
          title: "Tiempo de conocerlo (años)",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "references.yearsKnown_1",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "select",
      name: "references.relation_1",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "wings",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 2",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  {
    type: "text",
    name: "references.name_2",
    variant: "bordered",
    placeholder: "Ingresa el nombre completo de la referencia",
    labeled: {
      label: {
        title: "Nombre completo",
        color: "wings",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
      minLength: {
        value: 2,
        message: VALIDATION_MESSAGES.MIN_LENGTH(2),
      },
      pattern: {
        value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
        message: "El nombre solo puede contener letras, espacios y acentos",
      },
    },
  },
  [
    {
      type: "text",
      name: "references.phone_2",
      variant: "bordered",
      placeholder: "Ingresa el número de años",
      labeled: {
        label: {
          title: "Tiempo de conocerlo (años)",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "references.yearsKnown_2",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "select",
      name: "references.relation_2",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "wings",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 3",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  {
    type: "text",
    name: "references.name_3",
    variant: "bordered",
    placeholder: "Ingresa el nombre completo de la referencia",
    labeled: {
      label: {
        title: "Nombre completo",
        color: "wings",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
      minLength: {
        value: 2,
        message: VALIDATION_MESSAGES.MIN_LENGTH(2),
      },
      pattern: {
        value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
        message: "El nombre solo puede contener letras, espacios y acentos",
      },
    },
  },
  [
    {
      type: "text",
      name: "references.phone_3",
      variant: "bordered",
      placeholder: "Ingresa el número de años",
      labeled: {
        label: {
          title: "Tiempo de conocerlo (años)",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "references.yearsKnown_3",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "select",
      name: "references.relation_3",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "wings",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia del propietario anterior",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  {
    type: "text",
    name: "lastOwner.name",
    variant: "bordered",
    placeholder: "Ingresa el nombre completo del arrendador actual",
    labeled: {
      label: {
        title: "Nombre completo",
        color: "wings",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
      minLength: {
        value: 2,
        message: VALIDATION_MESSAGES.MIN_LENGTH(2),
      },
      pattern: {
        value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
        message: "El nombre solo puede contener letras, espacios y acentos",
      },
    },
  },
  [
    {
      type: "text",
      name: "lastOwner.phone",
      variant: "bordered",
      placeholder: "Ingresa el celular del arrendador",
      labeled: {
        label: {
          title: "Celular",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.PHONE_MX,
          message: VALIDATION_MESSAGES.INVALID_PHONE,
        },
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "lastOwner.yearsKnown_3",
      variant: "bordered",
      placeholder: "Ingrese los años y meses en el domicilio actual",
      labeled: {
        label: {
          title: "Tiempo de renta en domicilio actual",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
  ],
];
export const inputsCreateMoralProspectsReference: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias del inquilino",
      color: "wings",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias comerciales de la empresa (Deben ser localizables)",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 1",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "references.name_1",
      variant: "bordered",
      placeholder: "Ingresa el nombre comercial de la referencia",
      labeled: {
        label: {
          title: "Nombre comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
    {
      type: "text",
      name: "references.legalName_1",
      variant: "bordered",
      placeholder: "Ingresa la razón social de la referencia",
      labeled: {
        label: {
          title: "Razón social",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "references.timeOfRelation_1",
      variant: "bordered",
      placeholder: "Ingresa los años de conocerlo",
      labeled: {
        label: {
          title: "Tiempo de relación comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "references.phone_1",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la referencia",
      labeled: {
        label: {
          title: "Teléfono",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "select",
      name: "references.relation_1",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "wings",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 2",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "references.name_2",
      variant: "bordered",
      placeholder: "Ingresa el nombre comercial de la referencia",
      labeled: {
        label: {
          title: "Nombre comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
    {
      type: "text",
      name: "references.legalName_2",
      variant: "bordered",
      placeholder: "Ingresa la razón social de la referencia",
      labeled: {
        label: {
          title: "Razón social",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "references.timeOfRelation_2",
      variant: "bordered",
      placeholder: "Ingresa los años de conocerlo",
      labeled: {
        label: {
          title: "Tiempo de relación comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "references.phone_2",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la referencia",
      labeled: {
        label: {
          title: "Teléfono",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "select",
      name: "references.relation_2",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "wings",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 3",
      color: "wings",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "references.name_3",
      variant: "bordered",
      placeholder: "Ingresa el nombre comercial de la referencia",
      labeled: {
        label: {
          title: "Nombre comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
    {
      type: "text",
      name: "references.legalName_3",
      variant: "bordered",
      placeholder: "Ingresa la razón social de la referencia",
      labeled: {
        label: {
          title: "Razón social",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        minLength: {
          value: 2,
          message: VALIDATION_MESSAGES.MIN_LENGTH(2),
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "references.timeOfRelation_3",
      variant: "bordered",
      placeholder: "Ingresa los años de conocerlo",
      labeled: {
        label: {
          title: "Tiempo de relación comercial",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "references.phone_3",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la referencia",
      labeled: {
        label: {
          title: "Teléfono",
          color: "wings",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
    {
      type: "select",
      name: "references.relation_3",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "wings",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
];

export const inputsCreateFisicProspectsOnlyDocuments: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del inquilino",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "file",
    name: "readerCredential",
    uploadKey: "readerCredential",
    labeled: {
      label: { title: "Identificación", color: "wings" },
      subtitle: {
        title:
          "INE / IFE / pasaporte vigente / cédula profesional / cartilla del servicio militar nacional no mayor a 5 años de expedición.",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "proofAddress",
    uploadKey: "proofAddress",
    labeled: {
      label: { title: "Comprobante de domicilio actual", color: "wings" },
      subtitle: { title: "Menor a 3 meses de su expedición." },
      required: true,
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobantes de ingresos",
      color: "wings",
      className: "text-sm font-semibold text-light-neutral2 mt-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title:
        "Sube 3 comprobantes: recibos de nómina o estados de cuenta bancarios de los últimos 3 meses (3 a 1 sobre la renta).",
      color: "neutral3",
      className: "text-xs text-light-neutral3 mb-2",
    },
  },
  {
    type: "file",
    name: "workData.incomeStatements.0",
    uploadKey: "incomeStatements_0",
    labeled: {
      label: {
        title: "Comprobante 1",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "workData.incomeStatements.1",
    uploadKey: "incomeStatements_1",
    labeled: {
      label: {
        title: "Comprobante 2",
        color: "wings",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "workData.incomeStatements.2",
    uploadKey: "incomeStatements_2",
    labeled: {
      label: {
        title: "Comprobante 3",
        color: "wings",
      },
      required: true,
    },
  },
];
