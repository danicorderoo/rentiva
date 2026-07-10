import { OrFormProps } from "~/lib/atomic/organisms";
import {
  isValidEmail,
  isValidPhoneMX,
  isValidRFC,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
} from "../validation";
import {
  CONJUGAL_RELATIONS,
  IDENTIFICATION_TYPES,
  NATIONALITIES,
  REFERENCE_RELATIONS,
} from "../constants/mexicoData";
import { MARITAL_STATUS } from "../const";
import { PropertyGuaranteeStatus } from "~/api/property/types";
import { createPostalCodeFields } from "./addressFields";
import { hideSpouseFields } from "./spouseVisibility";
import { OCCUPATION_OPTIONS, hideCompanyIfRetired } from "./occupationVisibility";

//Data Basic
const fisicGuarantorAddress = createPostalCodeFields({
  groupKey: "fisicGuarantor",
  zipFieldName: "address.zip",
  stateFieldName: "address.state",
  municipalityFieldName: "address.province",
  neighborFieldName: "address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateFisicGuarantor = [
  //personal
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del fiador",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos personales del fiador",
      color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
        },
        required: false,
      },
      rules: {
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "phone",
      variant: "bordered",
      placeholder: "Ingresa tu celular",
      labeled: {
        label: {
          title: "Celular",
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
    placeholder: "Selecciona tu estado civil",
    labeled: {
      label: {
        title: "Estado civil",
        color: "neutral1",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
    },
    options: MARITAL_STATUS,
  },
  //conyuge
  {
    type: "label",
    name: "",
    hidden: hideSpouseFields,
    info: {
      title: "Datos del cónyuge",
      color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
        color: "neutral1",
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
  //direccion
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del domicilio actual",
      color: "neutral1",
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
        label: { title: "Calle", color: "neutral1" },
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
        label: { title: "Número exterior", color: "neutral1" },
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
        label: { title: "Número interior", color: "neutral1" },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número interior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    fisicGuarantorAddress.zip,
  ],
  [
    fisicGuarantorAddress.state,
    fisicGuarantorAddress.municipality,
    fisicGuarantorAddress.colonia,
  ],
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Datos laborales",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "workData.companyName",
      variant: "bordered",
      placeholder: "Ingresa el nombre de la empresa",
      hidden: hideCompanyIfRetired,
      labeled: {
        label: {
          title: "Empresa donde trabaja",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "select",
      name: "workData.occupation",
      variant: "bordered",
      placeholder: "Selecciona la ocupación",
      options: OCCUPATION_OPTIONS,
      labeled: {
        label: {
          title: "Ocupación o profesión",
          color: "neutral1",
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
      name: "workData.department",
      variant: "bordered",
      placeholder: "Ingresa el departamento",
      labeled: {
        label: {
          title: "Departamento",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "text",
      name: "workData.position",
      variant: "bordered",
      placeholder: "Ingresa el cargo",
      labeled: {
        label: {
          title: "Puesto",
          color: "neutral1",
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
      name: "workData.companyPhone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      hidden: hideCompanyIfRetired,
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "neutral1",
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
      name: "workData.antiquity",
      variant: "bordered",
      placeholder: "Antigüedad en el trabajo",
      labeled: {
        label: {
          title: "Antigüedad",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
  {
    type: "text",
    name: "relationshipToApplicant",
    variant: "bordered",
    placeholder: "Ingresa la relación que tiene con el arrendatario",
    labeled: {
      label: {
        title: "Relación con el arrendatario",
        color: "neutral1",
      },
      required: true,
    },
    rules: {
      required: VALIDATION_MESSAGES.REQUIRED,
    },
  },
] as OrFormProps["inputs"];

const moralGuarantorAddress = createPostalCodeFields({
  groupKey: "moralGuarantor",
  zipFieldName: "address.zip",
  stateFieldName: "address.state",
  municipalityFieldName: "address.province",
  neighborFieldName: "address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateMoralGuarantor: OrFormProps["inputs"] = [
  //empresa
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del fiador",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos personales del fiador",
      color: "neutral1",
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
          color: "neutral1",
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
          value: REGEX_PATTERNS.COMMERCIAL_NAME,
          message:
            "El nombre comercial puede contener letras, números, espacios y signos comunes (& . , # -)",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
  {
    type: "label",
    name: "",
    info: {
      title: "Datos de la empresa",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "basicData.rfc",
      variant: "bordered",
      placeholder: "Ingresa el RFC de la empresa",
      labeled: {
        label: {
          title: "RFC de la empresa",
          color: "neutral1",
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
          color: "neutral1",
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
        color: "neutral1",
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
      color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
      color: "neutral1",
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
        label: { title: "Calle", color: "neutral1" },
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
        label: { title: "Número exterior", color: "neutral1" },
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
        label: { title: "Número interior", color: "neutral1" },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número interior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    moralGuarantorAddress.zip,
  ],
  [
    moralGuarantorAddress.state,
    moralGuarantorAddress.municipality,
    moralGuarantorAddress.colonia,
  ],
  //propiedad en garantia
  {
    type: "label",
    name: "",
    info: {
      title: "Domicilio que estará en garantía",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title:
        "Este domicilio debe coincidir con el que aparece en las escrituras presentadas.",
      color: "neutral1",
      className: "text-sm text-light-neutral2",
    },
  },
];

//Property create
const propertyGuarantorGuaranteeAddress = createPostalCodeFields({
  groupKey: "propertyGuarantorGuarantee",
  zipFieldName: "guaranteeProperty.address.zip",
  stateFieldName: "guaranteeProperty.address.state",
  municipalityFieldName: "guaranteeProperty.address.province",
  neighborFieldName: "guaranteeProperty.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreatePropertyGuarantor: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del fiador",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral2",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Domicilio que estará en garantía ",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title:
        "Este domicilio debe coincidir con el que aparece en las escrituras presentadas.",
      color: "neutral1",
      className: "text-sm font-regular text-light-neutral4",
    },
  },
  [
    {
      type: "text",
      name: "guaranteeProperty.address.street",
      variant: "bordered",
      placeholder: "Ingresa la calle del inmueble de la empresa",
      labeled: {
        label: { title: "Calle", color: "neutral1" },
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
      name: "guaranteeProperty.address.number",
      variant: "bordered",
      placeholder: "Ingresa el número exterior del inmueble",
      labeled: {
        label: { title: "Número exterior", color: "neutral1" },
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
      name: "guaranteeProperty.address.interior",
      variant: "bordered",
      placeholder: "Ingresa el número interior del inmueble",
      labeled: {
        label: { title: "Número interior", color: "neutral1" },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.INTERIOR_NUMBER,
          message: "Ingrese un número interior válido (ej: 123, 45A, 67-B)",
        },
      },
    },
    propertyGuarantorGuaranteeAddress.zip,
  ],
  [
    propertyGuarantorGuaranteeAddress.state,
    propertyGuarantorGuaranteeAddress.municipality,
    propertyGuarantorGuaranteeAddress.colonia,
  ],
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del inmueble en garantía",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "radio",
    name: "guaranteeProperty.propertyGuaranteeStatus",
    columns: 2,
    labeled: {
      label: { title: "Situación del inmueble en garantía", color: "neutral1" },
      required: true,
    },
    rules: { required: VALIDATION_MESSAGES.REQUIRED },
    options: [
      {
        value: PropertyGuaranteeStatus.FREE_OF_LIEN,
        label: "En libertad de Gravamen",
      },
      { value: PropertyGuaranteeStatus.MORTGAGED, label: "Con hipoteca" },
      {
        value: PropertyGuaranteeStatus.ACTIVE_BOND,
        label: "Con fianza vigente",
      },
      {
        value: PropertyGuaranteeStatus.INACTIVE_BOND,
        label: "Con fianza vencida sin cancelar",
      },
    ],
  },
];

//Documents
export const inputsCreateTitleDocumentsGuarantor: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del fiador",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
];
export const inputsCreateFisicDocumentsGuarantor = [
  //documentos

  {
    type: "file",
    name: "readerCredential",
    uploadKey: "readerCredential",
    labeled: {
      label: {
        title: "Identificación oficial",

        color: "neutral1",
      },
      subtitle: {
        title:
          "Credencial de elector, pasaporte o cédula no mayor a 5 años de expedición.",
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

        color: "neutral1",
      },
      subtitle: {
        title: "Menor a 3 meses de su expedición.",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "propertyDeedDocument",
    uploadKey: "propertyDeedDocument",
    labeled: {
      label: {
        title: "Escrituras completas del inmueble en garantía",

        color: "neutral1",
      },
      subtitle: {
        title: "Con folio visible del registro público de la propiedad.",
      },
      required: true,
    },
    rules: { required: VALIDATION_MESSAGES.REQUIRED },
  },
  {
    type: "file",
    name: "propertyTaxCertificate",
    uploadKey: "propertyTaxCertificate",
    labeled: {
      label: {
        title: "Copia del predial",

        color: "neutral1",
      },
      subtitle: {
        title: "Del inmueble en garantía.",
      },
      required: true,
    },
    rules: { required: VALIDATION_MESSAGES.REQUIRED },
  },
  {
    type: "file",
    name: "marriageCertificate",
    uploadKey: "marriageCertificate",
    labeled: {
      label: {
        title: "Acta de matrimonio",

        color: "neutral1",
      },
      subtitle: {
        title: `En caso de estar casado por sociedad conyugal, identificación del cónyuge.
                Si el matrimonio es por sociedad conyugal o se realizó en el extranjero, deberán firmar los 2 cónyuges`,
      },
      required: true,
    },
  },
  // El documento migratorio se muestra solo para extranjeros (filtrado en
  // StepBodyGuarantorDocuments según la nacionalidad guardada en el store).
  {
    type: "file",
    name: "immigrationDocument",
    uploadKey: "immigrationDocument",
    labeled: {
      label: {
        title: "Documento migratorio (solo extranjeros)",
        color: "neutral1",
      },
      subtitle: {
        title:
          "Pasaporte vigente / tarjeta de residente temporal / tarjeta de residente permanente.",
      },
      required: false,
    },
  },
] as OrFormProps["inputs"];
export const inputsCreateMoralRepresentativeGuarantor: OrFormProps["inputs"] = [
  //datos del representante
  {
    type: "label",
    name: "",
    info: {
      title: "Datos de la constitución de la empresa",
      color: "neutral1",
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
          color: "neutral1",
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
          color: "neutral1",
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
      name: "representatives.rfc",
      variant: "bordered",
      placeholder: "Ingresa el RFC del representante",
      labeled: {
        label: {
          title: "RFC",
          color: "neutral1",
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
      type: "number",
      name: "representatives.localPhone",
      variant: "bordered",
      placeholder: "Ingresa el teléfono del representante",
      labeled: {
        label: {
          title: "Teléfono local",
          color: "neutral1",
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
      name: "representatives.phone",
      variant: "bordered",
      placeholder: "Ingresa el celular del repesentante",
      labeled: {
        label: {
          title: "Celular",
          color: "neutral1",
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
export const inputsCreateMoralDocumentsGuarantor: OrFormProps["inputs"] = [
  //documentos
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del fiador",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "file",
    name: "articlesOfIncorporation",
    uploadKey: "articlesOfIncorporation",
    labeled: {
      label: {
        title: "Acta constitutiva",

        color: "neutral1",
      },
      subtitle: {
        title: "Con modificaciones y poderes de la empresa.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "representativeIdDocument",
    uploadKey: "representativeIdDocument",
    labeled: {
      label: {
        title: "Identificación oficial del representante legal",

        color: "neutral1",
      },
      subtitle: {
        title: "Deberá contar con poder para actos de administración.",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "rfcDocument",
    uploadKey: "rfcDocument",
    labeled: {
      label: {
        title: "R.F.C.",

        color: "neutral1",
      },
      subtitle: {
        title: "Con homoclave.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "powerOfAttorney",
    uploadKey: "powerOfAttorney",
    labeled: {
      label: {
        title: "Poder Notarial (si aplica)",

        color: "neutral1",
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
    name: "proofAddress",
    uploadKey: "proofAddress",
    labeled: {
      label: {
        title: "Comprobante de domicilio",

        color: "neutral1",
      },
      subtitle: {
        title: "Actual, de fecha menor a 3 meses.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "propertyDeedDocument",
    uploadKey: "propertyDeedDocument",
    labeled: {
      label: {
        title: "Escrituras completas del inmueble en garantía",

        color: "neutral1",
      },
      subtitle: {
        title: "Con folio visible del Registro Público de la propiedad.",
      },
      required: false,
    },
  },
  {
    type: "file",
    name: "propertyTaxCertificate",
    uploadKey: "propertyTaxCertificate",
    labeled: {
      label: {
        title: "Copia del predial",

        color: "neutral1",
      },
      subtitle: {
        title: "Del inmueble en garantía.",
      },
      required: false,
    },
  },
];

//Reference
export const inputsCreateFisicReferenceGuarantor: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias del fiador",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias personales (Deben ser localizables)",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 1",
      color: "neutral1",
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
        color: "neutral1",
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
      type: "number",
      name: "references.yearsKnown_1",
      variant: "bordered",
      placeholder: "Ingresa el número de años",
      labeled: {
        label: {
          title: "Tiempo de conocerlo (años)",
          color: "neutral1",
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
      name: "references.phone_1",
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "neutral1",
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
    {
      type: "select",
      name: "references.relation_1",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "neutral1",
        },
        required: true,
      },
      options: REFERENCE_RELATIONS,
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
    type: "label",
    name: "",
    info: {
      title: "Referencia 2",
      color: "neutral1",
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
        color: "neutral1",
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
      name: "references.yearsKnown_2",
      variant: "bordered",
      placeholder: "Ingresa el número de años",
      labeled: {
        label: {
          title: "Tiempo de conocerlo (años)",
          color: "neutral1",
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
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "neutral1",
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
          color: "neutral1",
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
      color: "neutral1",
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
        color: "neutral1",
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
      type: "number",
      name: "references.yearsKnown_3",
      variant: "bordered",
      placeholder: "Ingresa el número de años",
      labeled: {
        label: {
          title: "Tiempo de conocerlo (años)",
          color: "neutral1",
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
      placeholder: "Ingresa el teléfono de la empresa",
      labeled: {
        label: {
          title: "Teléfono de la empresa",
          color: "neutral1",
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
    {
      type: "select",
      name: "references.relation_3",
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "neutral1",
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
const moralReferenceGroup = (index: number): any[] => [
  {
    type: "label",
    name: "",
    info: {
      title: `Referencia ${index}`,
      color: "neutral1",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: `references.name_${index}`,
      variant: "bordered",
      placeholder: "Ingresa el nombre comercial de la referencia",
      labeled: {
        label: {
          title: "Nombre comercial",
          color: "neutral1",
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
      name: `references.legalName_${index}`,
      variant: "bordered",
      placeholder: "Ingresa la razón social de la referencia",
      labeled: {
        label: {
          title: "Razón social",
          color: "neutral1",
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
      name: `references.yearsKnown_${index}`,
      variant: "bordered",
      placeholder: "Ingresa los años de conocerlo",
      labeled: {
        label: {
          title: "Tiempo de relación comercial",
          color: "neutral1",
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
      name: `references.phone_${index}`,
      variant: "bordered",
      placeholder: "Ingresa el teléfono de la referencia",
      labeled: {
        label: {
          title: "Teléfono",
          color: "neutral1",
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
      type: "select",
      name: `references.relation_${index}`,
      variant: "bordered",
      placeholder: "Relación con la referencia",
      labeled: {
        label: {
          title: "Relación",
          color: "neutral1",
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

export const inputsCreateMoralReferenceGuarantor: OrFormProps["inputs"] = [
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias del fiador",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias comerciales de la empresa (Deben ser localizables)",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  ...moralReferenceGroup(1),
  ...moralReferenceGroup(2),
  ...moralReferenceGroup(3),
] as OrFormProps["inputs"];
