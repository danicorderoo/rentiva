import { OrFormProps } from "~/lib/atomic/organisms";
import {
  isValidEmail,
  isValidPhoneMX,
  isValidRFC,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
} from "../validation";
import { createPostalCodeFields } from "./addressFields";

export const inputsCreateLegal1: OrFormProps["inputs"] = [
  {
    type: "textarea",
    name: "data.note",
    variant: "bordered",
    placeholder: "Escriba cualquier comentario sobre este usuario",
    labeled: {
      label: {
        title: "Notas sobre el usuario",
        color: "neutral1",
      },
      required: false,
    },
    rules: {
      maxLength: {
        value: 50,
        message: VALIDATION_MESSAGES.MAX_LENGTH(50),
      },
    },
  },
  {
    type: "label",
    name: "company_data_label",
    info: {
      title: "Datos de la sociedad",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.name",
      variant: "bordered",
      placeholder: "Nombre comercial",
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
      name: "data.legalName",
      variant: "bordered",
      placeholder: "Razón social",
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
      name: "data.localPhone",
      variant: "bordered",
      placeholder: "Teléfono de la empresa",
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
      type: "text",
      name: "data.rfc",
      variant: "bordered",
      placeholder: "RFC de la empresa",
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
  ],
  [
    {
      type: "text",
      name: "data.email",
      variant: "bordered",
      placeholder: "Correo del representante",
      labeled: {
        label: {
          title: "Correo del representante",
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
      type: "text",
      name: "data.phone",
      variant: "bordered",
      placeholder: "Celular del representante",
      labeled: {
        label: {
          title: "Celular del representante",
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
      name: "data.businessActivity",
      variant: "bordered",
      placeholder: "Actividad o giro de la empresa",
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
    {
      type: "text",
      name: "data.webPage",
      variant: "bordered",
      placeholder: "Página web de la empresa",
      labeled: {
        label: {
          title: "Página web",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.URL,
          message: "La dirección web debe ser valida",
        },
      },
    },
  ],
  {
    type: "divider",
    name: "divider_1",
    info: { className: "my-4 text-light-blue7" },
  },
  {
    type: "label",
    name: "legal_representative_label",
    info: {
      title: "Representante legal y contacto",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1 ",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Representante 1",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.representatives.name",
      variant: "bordered",
      placeholder: "Nombre del representante legal",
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
      name: "data.representatives.surename",
      variant: "bordered",
      placeholder: "Apellidos del representante legal",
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
      name: "data.representatives.rfc",
      placeholder: "Ingresa el RFC del representante",
      variant: "bordered",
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
      type: "text",
      name: "data.representatives.localPhone",
      placeholder: "Ingresa el teléfono local",
      variant: "bordered",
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
            !value ||
            value.trim() === "" ||
            isValidPhoneMX(value) ||
            VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "data.representatives.cellPhone",
      placeholder: "Ingresa el celular",
      variant: "bordered",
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
];

const createLegal2Address = createPostalCodeFields({
  groupKey: "createLegal2",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.province",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación",
  required: true,
});

export const inputsCreateLegal2 = [
  {
    type: "label",
    name: "",
    info: {
      title: "Contacto",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.contact.name",
      variant: "bordered",
      placeholder: "Nombre completo del contacto",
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
          value: REGEX_PATTERNS.NAME,
          message: "El nombre solo puede contener letras, espacios y acentos",
        },
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.contact.email",
      variant: "bordered",
      placeholder: "Correo del contacto",
      labeled: {
        label: {
          title: "Correo del contacto",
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
      type: "text",
      name: "data.contact.phone",
      variant: "bordered",
      placeholder: "Celular del contacto",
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
  {
    type: "divider",
    name: "divider_2",
    info: { className: "my-4" },
  },
  {
    type: "label",
    name: "company_documents_label",
    info: {
      title: "Identificación personal del representante legal",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "data.articlesOfIncorporation",
    labeled: {
      label: {
        title: "Identificación personal",
        color: "neutral1",
      },
      required: true,
    },
  },
  {
    type: "divider",
    name: "divider_1",
    info: { className: "my-4" },
  },
  {
    type: "label",
    name: "fiscal_address_label",
    info: {
      title: "Domicilio fiscal",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      placeholder: "Calle del inmueble",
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
      name: "data.address.number",
      variant: "bordered",
      placeholder: "Número exterior del inmueble",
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
      name: "data.address.interior",
      variant: "bordered",
      placeholder: "Número interior del inmueble",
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
    createLegal2Address.zip,
  ],
  [
    createLegal2Address.state,
    createLegal2Address.municipality,
    createLegal2Address.colonia,
  ],
  {
    type: "divider",
    name: "divider_2",
    info: { className: "my-4" },
  },
  {
    type: "label",
    name: "company_documents_label",
    info: {
      title: "Documentos de la empresa",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "articlesOfIncorporation",
    label: "Documentos de la empresa",
    labeled: {
      label: {
        title: "Acta constitutiva",
        color: "neutral1",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "powerOfAttorney",
    label: "Poder notarial",
    labeled: {
      label: {
        title: "Poder notarial",
        color: "neutral1",
      },
      required: true,
    },
  },
  {
    type: "file",
    name: "taxStatusCertificate",
    label: "Constancia de situación fiscal",
    labeled: {
      label: {
        title: "Constancia de situación fiscal",
        color: "neutral1",
      },
      required: true,
    },
  },
] as OrFormProps["inputs"];

export const inputsCreateLegal3: OrFormProps["inputs"] = [
  {
    type: "text",
    name: "email",
    variant: "bordered",
    placeholder: "Ingrese el correo electrónico",
    labeled: {
      label: {
        title: "Correo electrónico",
        color: "neutral1",
      },
      required: true,
    },
  },
];
