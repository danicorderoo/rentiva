import { OrFormProps } from "~/lib/atomic/organisms";
import {
  isValidEmail,
  isValidPhoneMX,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
  isValidRFC,
  moneyRules,
} from "../validation";
import { NATIONALITIES } from "../constants/mexicoData";
import { MARITAL_STATUS } from "../const";
import { createPostalCodeFields } from "./addressFields";
import BankNameField from "~/components/BankNameField";

// Oculta los datos bancarios cuando el pago será en efectivo (isCashPayment =
// true / "Sí"). Soporta el campo tanto en `isCashPayment` como en
// `data.isCashPayment` según el formulario.
const hideBankIfCash = (values: any) => {
  const cash = values?.isCashPayment ?? values?.data?.isCashPayment;
  return cash === true || cash === "true";
};

const clientsTransitionRequiredAddress = createPostalCodeFields({
  groupKey: "clientsTransitionRequired",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateClientsTransitionRequired = [
  //personal
  [
    {
      type: "text",
      name: "data.name",
      variant: "bordered",
      labeled: {
        label: {
          title: "Primer nombre",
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
      name: "data.secondName",
      variant: "bordered",
      labeled: {
        label: {
          title: "Segundo nombre",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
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
      name: "data.surename",
      variant: "bordered",
      labeled: {
        label: {
          title: "Primer apellido",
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
    {
      type: "text",
      name: "data.secondLastName",
      variant: "bordered",
      labeled: {
        label: {
          title: "Segundo apellido",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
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
      name: "data.curp",
      variant: "bordered",
      labeled: {
        label: {
          title: "CURP",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/,
          message: "Ingrese un CURP válido",
        },
      },
    },
    {
      type: "text",
      name: "data.rfc",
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
  ],
  [
    {
      type: "text",
      name: "data.localPhone",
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
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "data.phone",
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
  [
    {
      type: "text",
      name: "data.occupation",
      variant: "bordered",
      labeled: {
        label: {
          title: "Ocupación",
          color: "neutral1",
        },
        required: false,
      },
    },

    {
      type: "date",
      name: "data.birthDate",
      variant: "bordered",
      labeled: {
        label: {
          title: "Fecha de nacimiento",
          color: "neutral1",
        },
        required: false,
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.email",
      variant: "bordered",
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
      name: "data.nationality",
      variant: "bordered",
      labeled: {
        label: {
          title: "Nacionalidad",
          color: "neutral1",
        },
        required: false,
      },
      options: NATIONALITIES,
    },
  ],
  // Validación adicional para extranjeros: todo este bloque (incluidos el
  // divisor y la etiqueta) sólo se muestra cuando la nacionalidad es extranjera.
  {
    type: "divider",
    name: "",
    info: {
      className: "",
    },
    hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Validación adicional para extranjeros",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
    hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
  },
  [
    {
      type: "text",
      name: "data.nue",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número Único de Extranjero",
          color: "neutral1",
        },
        required: false,
      },
      // Sólo aplica a extranjeros: se oculta si la nacionalidad no es extranjera.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
    {
      type: "text",
      name: "data.cardExpirationDate",
      variant: "bordered",
      labeled: {
        label: {
          title: "Fecha de vencimiento de tarjeta",
          color: "neutral1",
        },
        required: false,
      },
      // Vencimiento de la tarjeta de residente: sólo aplica a extranjeros.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
  ],
  [
    {
      type: "select",
      name: "data.residenceType",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de residencia",
          color: "neutral1",
        },
        required: false,
      },
      options: [
        { value: "propia", label: "Propia" },
        { value: "rentada", label: "Rentada" },
        { value: "familiar", label: "Familiar" },
      ],
      // Tipo de residencia: sólo aplica a extranjeros.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
    {
      type: "text",
      name: "data.recidenceNumber",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de residencia",
          color: "neutral1",
        },
        required: false,
      },
      // Número de residencia: sólo aplica a extranjeros.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
  ],
  {
    type: "divider",
    name: "",
    info: {
      className: "",
    },
    hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
  },
  //direccion
  {
    type: "label",
    name: "",
    info: {
      title: "Dirección que habita",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
          color: "neutral1",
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
      name: "data.address.number",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
          color: "neutral1",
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
      name: "data.address.interior",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
          color: "neutral1",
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
    clientsTransitionRequiredAddress.zip,
    {
      type: "number",
      name: "data.address.currentSquareMeters",
      variant: "bordered",
      labeled: {
        label: {
          title: "Metros cuadrados actuales",
          color: "neutral1",
        },
        required: false,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
    },
  ],
  [
    clientsTransitionRequiredAddress.state,
    clientsTransitionRequiredAddress.municipality,
    clientsTransitionRequiredAddress.colonia,
  ],
  //banco
  {
    type: "label",
    name: "",
    hidden: hideBankIfCash,
    info: {
      title: "Datos bancarios del propietario para depósito de renta",
      color: "neutral1",
      className: "text-base font-semibold text-light-neutral1 mt-4",
    },
  },
  {
    type: "radio",
    name: "isCashPayment",
    labeled: {
      label: {
        title: "¿El pago será en efectivo?",
        color: "neutral1",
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
      type: "text",
      name: "data.bank.accountHolder",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Titular",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
          message: "Ingrese un titular valido",
        },
      },
    },
    {
      type: "text",
      name: "data.bank.CLABE",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de CLABE",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.CLABE,
          message: "El numero de CLABE debe tener 18 digitos",
        },
      },
    },
  ],
  [
    {
      type: "component",
      name: "data.bank.bankName",
      hidden: hideBankIfCash,
      component: BankNameField,
      componentProps: { clabeField: "data.bank.CLABE" },
      labeled: {
        label: {
          title: "Banco",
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
      name: "data.bank.accountNumber",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de cuenta",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.BANK_ACCOUNT,
          message: "Ingrese un numero de cuenta valido (entre 10 y 20 dígitos)",
        },
      },
    },
  ],
] as OrFormProps["inputs"];

const clientsTransitionNoRequiredAddress = createPostalCodeFields({
  groupKey: "clientsTransitionNoRequired",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateClientsTransitionNoRequired = [
  //personal
  [
    {
      type: "text",
      name: "data.name",
      variant: "bordered",
      labeled: {
        label: {
          title: "Primer nombre",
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
      name: "data.secondName",
      variant: "bordered",
      labeled: {
        label: {
          title: "Segundo nombre",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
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
      name: "data.surename",
      variant: "bordered",
      labeled: {
        label: {
          title: "Primer apellido",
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
    {
      type: "text",
      name: "data.secondLastName",
      variant: "bordered",
      labeled: {
        label: {
          title: "Segundo apellido",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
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
      name: "data.curp",
      variant: "bordered",
      labeled: {
        label: {
          title: "CURP",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z0-9]\d$/,
          message: "Ingrese un CURP válido",
        },
      },
    },
    {
      type: "text",
      name: "data.rfc",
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
  ],
  [
    {
      type: "text",
      name: "data.localPhone",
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
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "data.phone",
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
  [
    {
      type: "text",
      name: "data.occupation",
      variant: "bordered",
      labeled: {
        label: {
          title: "Ocupación",
          color: "neutral1",
        },
        required: false,
      },
    },

    {
      type: "date",
      name: "data.birthDate",
      variant: "bordered",
      labeled: {
        label: {
          title: "Fecha de nacimiento",
          color: "neutral1",
        },
        required: false,
      },
    },
  ],
  [
    {
      type: "text",
      name: "data.email",
      variant: "bordered",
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
      name: "data.nationality",
      variant: "bordered",
      labeled: {
        label: {
          title: "Nacionalidad",
          color: "neutral1",
        },
        required: false,
      },
      options: NATIONALITIES,
    },
  ],
  // Validación adicional para extranjeros: todo este bloque (incluidos el
  // divisor y la etiqueta) sólo se muestra cuando la nacionalidad es extranjera.
  {
    type: "divider",
    name: "",
    info: {
      className: "",
    },
    hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Validación adicional para extranjeros",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
    hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
  },
  [
    {
      type: "text",
      name: "data.nue",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número Único de Extranjero",
          color: "neutral1",
        },
        required: false,
      },
      // Sólo aplica a extranjeros: se oculta si la nacionalidad no es extranjera.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
    {
      type: "text",
      name: "data.cardExpirationDate",
      variant: "bordered",
      labeled: {
        label: {
          title: "Fecha de vencimiento de tarjeta",
          color: "neutral1",
        },
        required: false,
      },
      // Vencimiento de la tarjeta de residente: sólo aplica a extranjeros.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
  ],
  [
    {
      type: "select",
      name: "data.residenceType",
      variant: "bordered",
      labeled: {
        label: {
          title: "Tipo de residencia",
          color: "neutral1",
        },
        required: false,
      },
      options: [
        { value: "propia", label: "Propia" },
        { value: "rentada", label: "Rentada" },
        { value: "familiar", label: "Familiar" },
      ],
      // Tipo de residencia: sólo aplica a extranjeros.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
    {
      type: "text",
      name: "data.recidenceNumber",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de residencia",
          color: "neutral1",
        },
        required: false,
      },
      // Número de residencia: sólo aplica a extranjeros.
      hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
    },
  ],
  {
    type: "divider",
    name: "",
    info: {
      className: "",
    },
    hidden: (values: any) => values?.data?.nationality !== "FOREIGN",
  },
  //direccion
  {
    type: "label",
    name: "",
    info: {
      title: "Dirección que habita",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
          color: "neutral1",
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
      name: "data.address.number",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
          color: "neutral1",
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
      name: "data.address.interior",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
          color: "neutral1",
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
    clientsTransitionNoRequiredAddress.zip,
    {
      type: "number",
      name: "data.address.currentSquareMeters",
      variant: "bordered",
      labeled: {
        label: {
          title: "Metros cuadrados actuales",
          color: "neutral1",
        },
        required: true,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
    },
  ],
  [
    clientsTransitionNoRequiredAddress.state,
    clientsTransitionNoRequiredAddress.municipality,
    clientsTransitionNoRequiredAddress.colonia,
  ],
  //banco
  {
    type: "label",
    name: "",
    hidden: hideBankIfCash,
    info: {
      title: "Datos bancarios del propietario para depósito de renta",
      color: "neutral1",
      className: "text-base font-semibold text-light-neutral1 mt-4",
    },
  },
  {
    type: "radio",
    name: "isCashPayment",
    labeled: {
      label: {
        title: "¿El pago será en efectivo?",
        color: "neutral1",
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
      type: "text",
      name: "data.bank.accountHolder",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Titular",
          color: "neutral1",
        },
        required: false,
      },
    },
    {
      type: "text",
      name: "data.bank.CLABE",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de CLABE",
          color: "neutral1",
        },
        required: false,
      },
    },
  ],
  [
    {
      type: "component",
      name: "data.bank.bankName",
      hidden: hideBankIfCash,
      component: BankNameField,
      componentProps: { clabeField: "data.bank.CLABE" },
      labeled: {
        label: {
          title: "Banco",
          color: "neutral1",
        },
        required: false,
      },
    },
    {
      type: "text",
      name: "data.bank.accountNumber",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de cuenta",
          color: "neutral1",
        },
        required: false,
      },
    },
  ],
] as OrFormProps["inputs"];

//Tipo Legal
export const inputsCreateLegalTransitionBasic = [
  //moral
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del propietario",
      color: "neutral1",

      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "checkbox",
    name: "completedData",

    options: [
      {
        defaultSelected: true,
        value: "name",
        label: "Yo soy el propietario. Completar con mis datos.",
      },
    ],
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos personales del propietario",
      color: "neutral1",

      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  //informacion basica
  [
    {
      type: "text",
      name: "data.basicData.name",
      variant: "bordered",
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
      name: "data.basicData.legalName",
      variant: "bordered",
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
      name: "data.basicData.email",
      variant: "bordered",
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
      type: "text",
      name: "data.basicData.localPhone",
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
      name: "data.basicData.phone",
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
  //informacion de representante
  {
    type: "label",
    name: "",
    info: {
      title: "Representante legal con actos de dominio",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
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
      name: "data.representatives.phone",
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
] as OrFormProps["inputs"];

const legalTransitionRequiredAddress = createPostalCodeFields({
  groupKey: "legalTransitionRequired",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateLegalTransitionRequired = [
  //direccion
  {
    type: "label",
    name: "",
    info: {
      title: "Domicilio de la empresa",
      color: "neutral1",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
          color: "neutral1",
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
      name: "data.address.number",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
          color: "neutral1",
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
      name: "data.address.interior",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
          color: "neutral1",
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
    legalTransitionRequiredAddress.zip,
  ],
  [
    legalTransitionRequiredAddress.state,
    legalTransitionRequiredAddress.municipality,
    legalTransitionRequiredAddress.colonia,
  ],
  //banco
  {
    type: "label",
    name: "",
    hidden: hideBankIfCash,
    info: {
      title: "Datos bancarios del propietario para depósito de renta",
      color: "neutral1",
      className: "text-base font-semibold text-light-neutral1 mt-4",
    },
  },
  {
    type: "radio",
    name: "isCashPayment",
    labeled: {
      label: {
        title: "¿El pago será en efectivo?",
        color: "neutral1",
      },
      required: true,
    },

    defaultValue: false,
    options: [
      { value: true, label: "Sí" },
      { value: false, label: "No" },
    ],
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Propietario 1",
      color: "neutral1",

      className: "text-sm font-semibold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.bank.accountHolder",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Titular",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
          message: "Ingrese un titular valido",
        },
      },
    },
    {
      type: "text",
      name: "data.bank.CLABE",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de CLABE",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.CLABE,
          message: "El numero de CLABE debe tener 18 digitos",
        },
      },
    },
  ],
  [
    {
      type: "component",
      name: "data.bank.bankName",
      hidden: hideBankIfCash,
      component: BankNameField,
      componentProps: { clabeField: "data.bank.CLABE" },
      labeled: {
        label: {
          title: "Banco",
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
      name: "data.bank.accountNumber",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de cuenta",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.BANK_ACCOUNT,
          message: "Ingrese un numero de cuenta valido (entre 10 y 20 dígitos)",
        },
      },
    },
  ],
  //documentos de entidad legal
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del propietario",
      color: "neutral1",

      className: "text-base font-bold text-light-neutral2",
    },
  },
  {
    type: "file",
    name: "data.documents.representativeIdDocument",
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
    name: "data.documents.articlesOfIncorporation",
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
    name: "data.documents.powerOfAttorney",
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
    name: "data.documents.rfcDocument",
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
    name: "data.documents.Proof",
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
] as OrFormProps["inputs"];

const legalTransitionNoRequiredAddress = createPostalCodeFields({
  groupKey: "legalTransitionNoRequired",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.territorialUnit",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateLegalTransitionNoRequired = [
  //direccion
  {
    type: "label",
    name: "",
    info: {
      title: "Domicilio de la empresa",
      color: "neutral1",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle",
          color: "neutral1",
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
      name: "data.address.number",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número exterior",
          color: "neutral1",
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
      name: "data.address.interior",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
          color: "neutral1",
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
    legalTransitionNoRequiredAddress.zip,
  ],
  [
    legalTransitionNoRequiredAddress.state,
    legalTransitionNoRequiredAddress.municipality,
    legalTransitionNoRequiredAddress.colonia,
  ],
  //banco
  {
    type: "label",
    name: "",
    hidden: hideBankIfCash,
    info: {
      title: "Datos bancarios del propietario para depósito de renta",
      color: "neutral1",
      className: "text-base font-semibold text-light-neutral1 mt-4",
    },
  },
  {
    type: "radio",
    name: "isCashPayment",
    labeled: {
      label: {
        title: "¿El pago será en efectivo?",
        color: "neutral1",
      },
      required: true,
    },

    defaultValue: false,
    options: [
      { value: true, label: "Sí" },
      { value: false, label: "No" },
    ],
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Propietario 1",
      color: "neutral1",

      className: "text-sm font-semibold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.bank.holder",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Titular",
          color: "neutral1",
        },
        required: false,
      },
    },
    {
      type: "text",
      name: "data.bank.CLABE",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de CLABE",
          color: "neutral1",
        },
        required: false,
      },
    },
  ],
  [
    {
      type: "component",
      name: "data.bank.bankName",
      hidden: hideBankIfCash,
      component: BankNameField,
      componentProps: { clabeField: "data.bank.CLABE" },
      labeled: {
        label: {
          title: "Banco",
          color: "neutral1",
        },
        required: false,
      },
    },
    {
      type: "text",
      name: "data.bank.accountNumber",
      hidden: hideBankIfCash,
      variant: "bordered",
      labeled: {
        label: {
          title: "Número de cuenta",
          color: "neutral1",
        },
        required: false,
      },
    },
  ],
  //documentos
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del propietario",
      color: "neutral1",

      className: "text-base font-bold text-light-neutral2",
    },
  },
  {
    type: "file",
    name: "data.documents.representativeIdDocument",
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
    name: "data.documents.articlesOfIncorporation",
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
    name: "data.documents.powerOfAttorney",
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
    name: "data.documents.rfcDocument",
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
    name: "data.documents.Proof",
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
] as OrFormProps["inputs"];

const createClientsAddress = createPostalCodeFields({
  groupKey: "createClients",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.province",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación",
  required: false,
});

export const inputsCreateClients = [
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
  [
    {
      type: "text",
      name: "data.name",
      variant: "bordered",
      placeholder: "Nombre",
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
      name: "data.surename",
      variant: "bordered",
      placeholder: "Apellido",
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
      name: "data.email",
      variant: "bordered",
      placeholder: "Correo",
      labeled: {
        label: {
          title: "Correo",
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
      placeholder: "Celular",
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
      type: "date",
      name: "data.birthday",
      variant: "bordered",
      labeled: {
        label: {
          title: "Fecha de nacimiento",
          color: "neutral1",
        },
        required: false,
      },
    },
    {
      type: "number",
      name: "data.age",
      variant: "bordered",
      placeholder: "Edad",
      labeled: {
        label: {
          title: "Edad",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
        pattern: {
          value: REGEX_PATTERNS.NUMBERS_ONLY,
          message: VALIDATION_MESSAGES.INVALID_FORMAT,
        },
      },
    },
  ],
  {
    type: "select",
    name: "data.nacionality",
    variant: "bordered",
    placeholder: "Nacionalidad",
    labeled: {
      label: {
        title: "Nacionalidad",
        color: "neutral1",
      },
      required: false,
    },

    options: NATIONALITIES,
  },
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Identificación",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "data.readerCredential",
    uploadKey: "readerCredential",
    labeled: {
      label: {
        title: "Identificación personal",
        color: "neutral1",
      },
      required: false,
    },
    placeholder: "Selecciona tu identificación (INE, pasaporte, etc.)",
  },
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Domicilio actual",
      color: "neutral1",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  [
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      placeholder: "Calle",
      labeled: {
        label: {
          title: "Calle",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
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
      placeholder: "Número exterior",
      labeled: {
        label: {
          title: "Número exterior",
          color: "neutral1",
        },
        required: false,
      },
      rules: {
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
      placeholder: "Número interior",
      variant: "bordered",
      labeled: {
        label: {
          title: "Número interior",
          color: "neutral1",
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
    createClientsAddress.zip,
  ],
  [
    createClientsAddress.state,
    createClientsAddress.municipality,
    createClientsAddress.colonia,
  ],
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de domicilio",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "data.proofAddress",
    fileType: "both",
    uploadKey: "proofAddress",
    labeled: {
      label: {
        title: "Comprobante de domicilio",
        color: "neutral1",
      },
      required: false,
    },
    placeholder: "Selecciona tu comprobante de domicilio",
  },
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Estado civil",
      color: "neutral1",

      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "select",
    name: "data.maritalStatus",
    variant: "bordered",
    placeholder: "Estado civil",
    labeled: {
      label: {
        title: "Estado civil",
        color: "neutral1",
      },
      required: false,
    },
    options: MARITAL_STATUS,
  },
] as OrFormProps["inputs"];

const createLegalAddress = createPostalCodeFields({
  groupKey: "createLegal",
  zipFieldName: "data.address.zip",
  stateFieldName: "data.address.state",
  municipalityFieldName: "data.address.province",
  neighborFieldName: "data.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateLegal = [
  {
    type: "text",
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
    name: "",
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
      name: "data.businessActivity",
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
      name: "data.email",
      variant: "bordered",
      placeholder: "Correo del representante",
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
        validate: {
          validPhone: (value: any) =>
            isValidPhoneMX(value) || VALIDATION_MESSAGES.INVALID_PHONE,
        },
      },
    },
    {
      type: "text",
      name: "data.cellPhone",
      variant: "bordered",
      placeholder: "Celular del representante",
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
        required: true,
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
    type: "label",
    name: "",
    info: {
      title: "Representante legal",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Comprobante de domicilio",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "data.proofAddress",
    fileType: "both",
    uploadKey: "proofAddress",
    labeled: {
      label: {
        title: "Comprobante de domicilio",
        color: "neutral1",
      },
      required: false,
    },
    placeholder: "Selecciona tu comprobante de domicilio",
  },
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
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
        label: {
          title: "Calle",
          color: "neutral1",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "data.address.street",
      variant: "bordered",
      placeholder: "Número del inmueble",
      labeled: {
        label: {
          title: "Número exterior",
          color: "neutral1",
        },
        required: true,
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
        label: {
          title: "Número interior",
          color: "neutral1",
        },
        required: false,
      },
    },
    createLegalAddress.zip,
  ],
  [
    createLegalAddress.state,
    createLegalAddress.municipality,
    createLegalAddress.colonia,
  ],
  {
    type: "divider",
    name: "",
    info: {
      className: "my-4",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos de la empresa",
      color: "neutral1",
      className: "text-base font-bold text-light-neutral1",
    },
  },
  {
    type: "file",
    name: "data.articlesOfIncorporation",
    fileType: "document",
    uploadKey: "articlesOfIncorporation",
    labeled: {
      label: {
        title: "Documentos de la empresa",
        color: "neutral1",
      },
      required: false,
    },
    placeholder: "Selecciona los documentos de la empresa",
  },
  {
    type: "file",
    name: "data.powerOfAttorney",
    fileType: "document",
    uploadKey: "powerOfAttorney",
    labeled: {
      label: {
        title: "Poder notarial",
        color: "neutral1",
      },
      required: false,
    },
    placeholder: "Selecciona el poder notarial",
  },
  {
    type: "file",
    name: "data.taxStatusCertificate",
    fileType: "document",
    uploadKey: "taxStatusCertificate",
    labeled: {
      label: {
        title: "Constancia de situación fiscal",
        color: "neutral1",
      },
      required: false,
    },
    placeholder: "Selecciona la constancia de situación fiscal",
  },
] as OrFormProps["inputs"];

const PLAN_CHIP_CLASS: Record<string, string> = {
  R_BLACK: "bg-black rounded-lg font-semibold text-white",
  R_BLUE: "bg-light-blue4 rounded-lg font-semibold text-white",
  R_SILVER: "bg-light-neutral3 rounded-lg font-semibold text-white",
};

// Etiqueta amigable del plan para mostrar en el chip (los 3 casos).
const PLAN_LABELS: Record<string, string> = {
  R_BLACK: "R Black",
  R_BLUE: "R Blue",
  R_SILVER: "R Silver",
};

export const getPlanLabel = (planName?: string | null) =>
  (planName && PLAN_LABELS[planName]) || planName || "";

const operationsRentalPropertyAddress = createPostalCodeFields({
  groupKey: "operationsRentalProperty",
  zipFieldName: "data.rentalProperty.address.zip",
  stateFieldName: "data.rentalProperty.address.state",
  municipalityFieldName: "data.rentalProperty.address.district",
  neighborFieldName: "data.rentalProperty.address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const getInputsOperationsData = (
  planName?: string,
  isMoral?: boolean,
) => {
  const chipClass =
    (planName && PLAN_CHIP_CLASS[planName]) ||
    "bg-black rounded-lg font-semibold text-white";

  // Sección "Datos del propietario": para persona moral mostramos los datos de
  // la sociedad (incluida la razón social), para física los datos personales.
  const ownerSection = isMoral
    ? [
        {
          type: "label",
          name: "",
          info: {
            title: "Datos de la sociedad",
            color: "neutral1",
            className: "text-base font-semibold text-light-neutral1",
          },
        },
        [
          {
            type: "text",
            name: "data.owner.name",
            variant: "bordered",
            labeled: {
              label: {
                title: "Nombre comercial",
                color: "neutral1",
              },
              required: true,
            },
          },
          {
            type: "text",
            name: "data.owner.legalName",
            variant: "bordered",
            labeled: {
              label: {
                title: "Razón social",
                color: "neutral1",
              },
              required: true,
            },
          },
        ],
        [
          {
            type: "text",
            name: "data.owner.email",
            variant: "bordered",
            labeled: {
              label: {
                title: "Correo",
                color: "neutral1",
              },
              required: true,
            },
          },
          {
            type: "text",
            name: "data.owner.phone",
            variant: "bordered",
            labeled: {
              label: {
                title: "Celular",
                color: "neutral1",
              },
              required: true,
            },
          },
        ],
        [
          {
            type: "text",
            name: "data.owner.localPhone",
            variant: "bordered",
            labeled: {
              label: {
                title: "Teléfono",
                color: "neutral1",
              },
              required: true,
            },
            rules: {
              validate: {
                validPhone: (value: any) =>
                  !value ||
                  isValidPhoneMX(value) ||
                  VALIDATION_MESSAGES.INVALID_PHONE,
              },
            },
          },
        ],
      ]
    : [
        {
          type: "label",
          name: "",
          info: {
            title: "Datos personales del propietario",
            color: "neutral1",
            className: "text-base font-semibold text-light-neutral1",
          },
        },
        [
          {
            type: "text",
            name: "data.owner.name",
            variant: "bordered",
            labeled: {
              label: {
                title: "Propietario",
                color: "neutral1",
              },
              required: true,
            },
          },
          {
            type: "text",
            name: "data.owner.email",
            variant: "bordered",
            labeled: {
              label: {
                title: "Correo",
                color: "neutral1",
              },
              required: true,
            },
          },
        ],
        [
          {
            type: "text",
            name: "data.owner.localPhone",
            variant: "bordered",
            labeled: {
              label: {
                title: "Teléfono",
                color: "neutral1",
              },
              required: true,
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
            name: "data.owner.phone",
            variant: "bordered",
            labeled: {
              label: {
                title: "Celular",
                color: "neutral1",
              },
              required: true,
            },
          },
        ],
      ];

  return [
    ...ownerSection,
    {
      type: "divider",
      name: "",
      info: {
        className: "my-4",
      },
    },
    {
      type: "label",
      name: "",
      info: {
        title: "Información general del inmueble",
        color: "neutral1",
        className: "text-base font-semibold text-light-neutral1",
      },
    },
    {
      type: "text",
      name: "data.rentalProperty.address.street",
      variant: "bordered",
      labeled: {
        label: {
          title: "Calle y número exterior",
          color: "neutral1",
        },
        required: true,
      },
    },
    [
      {
        type: "text",
        name: "data.rentalProperty.address.interior",
        variant: "bordered",
        labeled: {
          label: {
            title: "Número interior",
            color: "neutral1",
          },
          required: false,
        },
      },
      operationsRentalPropertyAddress.zip,
    ],
    operationsRentalPropertyAddress.colonia,
    [
      operationsRentalPropertyAddress.municipality,
      operationsRentalPropertyAddress.state,
    ],
    {
      type: "text",
      name: "data.rentalProperty.area",
      variant: "bordered",
      labeled: {
        label: {
          title: "Superficie",
          color: "neutral1",
        },
        required: false,
        description: {
          title: "m² (metros cuadrados)",
        },
      },
    },
    [
      {
        type: "text",
        name: "data.rentalProperty.rooms",
        variant: "bordered",
        labeled: {
          label: {
            title: "Habitaciones",
            color: "neutral1",
          },
          required: false,
        },
      },
      {
        type: "text",
        name: "data.rentalProperty.bathrooms",
        variant: "bordered",
        labeled: {
          label: {
            title: "Baños",
            color: "neutral1",
          },
          required: false,
        },
      },
    ],
    [
      {
        type: "text",
        name: "data.rentalProperty.gasType",
        variant: "bordered",
        labeled: {
          label: {
            title: "Tipo de gas",
            color: "neutral1",
          },
          required: false,
        },
      },
      {
        type: "radio",
        name: "data.rentalProperty.independentServiceRoom",
        variant: "bordered",
        labeled: {
          label: {
            title: "Servicio independiente",
            color: "neutral1",
          },
          required: true,
        },
        options: [
          { label: true, value: "Si" },
          { label: false, value: "No" },
        ],
      },
    ],
    {
      type: "divider",
      name: "",
      info: {
        className: "my-4",
      },
    },
    {
      type: "label",
      name: "",
      info: {
        title: "Comprobante de servicio (Luz, agua, tel, etc)",
        color: "neutral1",

        className: "text-base font-bold text-light-neutral1",
      },
    },
    {
      type: "file",
      name: "data.rentalProperty.proofService",
    },
    {
      type: "divider",
      name: "",
      info: {
        className: "my-4",
      },
    },
    {
      type: "label",
      name: "",
      info: {
        title: "Condiciones del arrendamiento",
        color: "neutral1",
        className: "text-base font-bold text-light-neutral1",
      },
    },
    [
      {
        type: "text",
        name: "data.leaseDetails.amount",
        variant: "bordered",
        labeled: {
          label: {
            title: "Monto de la póliza",
            color: "neutral1",
          },
          required: true,
        },
        rules: moneyRules(),
      },
      {
        type: "chip",
        name: "data.leaseDetails.plan",
        variant: "bordered",
        className: chipClass,
        labeled: {
          label: {
            title: "Plan",
            color: "neutral1",
          },
          required: true,
        },
      },
    ],
    [
      {
        type: "text",
        name: "data.leaseDetails.startDate",
        variant: "bordered",
        labeled: {
          label: {
            title: "Fecha de inicio",
            color: "neutral1",
          },
          required: true,
        },
      },
      {
        type: "text",
        name: "data.leaseDetails.durationInMonths",
        variant: "bordered",
        labeled: {
          label: {
            title: "Duración del arrendamiento",
            color: "neutral1",
          },
          required: true,
        },
      },
    ],
    [
      {
        type: "radio",
        name: "data.leaseDetails.securityDeposit",
        variant: "bordered",
        labeled: {
          label: {
            title: "Deposito de garantía",
            color: "neutral1",
          },
          required: true,
        },
      },
      {
        type: "text",
        name: "data.leaseDetails.securityDepositAmount",
        variant: "bordered",
        labeled: {
          label: {
            title: "Monto del deposito",
            color: "neutral1",
          },
          required: true,
        },
        rules: moneyRules(),
      },
    ],
    {
      type: "text",
      name: "data.leaseDetails.securityDepositAdditional",
      variant: "bordered",
      labeled: {
        label: {
          title: "Deposito adicional",
          color: "neutral1",
        },
        required: true,
      },
      rules: moneyRules(),
    },

    {
      type: "divider",
      name: "",
      info: {
        className: "my-4",
      },
    },
    {
      type: "label",
      name: "",
      info: {
        title: "Uso del inmueble",
        color: "neutral1",
        className: "text-base font-bold text-light-neutral1",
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
            color: "neutral1",
          },
          required: true,
        },
        options: [
          { value: "GARAGE", label: "Bodega" },
          { value: "HOUSE", label: "Casa habitacional" },
          { value: "LOCAL", label: "Local comercial" },
          { value: "OFFICE", label: "Oficina" },
          { value: "COMMERCIAL", label: "Comercial" },
        ],
      },
      {
        type: "text",
        name: "data.leaseDetails.specificUse",
        variant: "bordered",
        labeled: {
          label: {
            title: "Uso exacto que se le dará",
            color: "neutral1",
          },
          required: true,
        },
      },
    ],
    {
      type: "divider",
      name: "",
      info: {
        className: "my-4",
      },
    },
    {
      type: "label",
      name: "",
      info: {
        title: "Datos para cláusulas personalizadas",
        color: "neutral1",
        className: "text-base font-bold text-light-neutral1",
        tooltip: {
          content: "",
          title:
            "Este correo será usado para invitar al colaborador y darle acceso a su cuenta",
          variant: "info",
        },
      },
    },
    [
      {
        type: "radio",
        name: "data.leaseDetails.customClauses.lateFees",
        variant: "bordered",
        labeled: {
          label: {
            title: "Intereses moratorios",
            color: "neutral1",
          },
          required: true,
        },
      },
      {
        type: "text",
        name: "data.leaseDetails.customClauses.monthlyPercentage",
        variant: "bordered",
        labeled: {
          label: {
            title: "Porcentaje mensual",
            color: "neutral1",
          },
          required: true,
        },
      },
    ],
    [
      {
        type: "radio",
        name: "data.leaseDetails.customClauses.parking",
        variant: "bordered",
        labeled: {
          label: {
            title: "Estacionamiento",
            color: "neutral1",
          },
          required: true,
        },
      },
      {
        type: "text",
        name: "data.leaseDetails.customClauses.parkingSpaceNumber",
        variant: "bordered",
        labeled: {
          label: {
            title: "Número, letra o identificación del cajón",
            color: "neutral1",
          },
          required: true,
        },
      },
    ],
    [
      {
        type: "text",
        name: "data.leaseDetails.customClauses.maintenanceFeeIncluded",
        variant: "bordered",
        labeled: {
          label: {
            title: "Cuota de mantenimiento",
            color: "neutral1",
          },
          required: true,
        },
      },
      {
        type: "text",
        name: "data.leaseDetails.customClauses.maintenanceAmount",
        variant: "bordered",
        labeled: {
          label: {
            title: "Monto del mantenimiento",
            color: "neutral1",
          },
          required: true,
        },
        rules: moneyRules({ min: 100 }),
      },
    ],
    {
      type: "radio",
      name: "data.leaseDetails.customClauses.useOfCommonAreas",
      variant: "bordered",
      labeled: {
        label: {
          title: "Uso de áreas comunes",
          color: "neutral1",
        },
        required: true,
      },
    },
    {
      type: "radio",
      name: "data.leaseDetails.customClauses.petsAllowed",
      variant: "bordered",
      labeled: {
        label: {
          title: "Acepta mascotas",
          color: "neutral1",
        },
        required: true,
      },
    },
    {
      type: "radio",
      name: "data.leaseDetails.customClauses.attachInventory",
      variant: "bordered",
      labeled: {
        label: {
          title: "Anexa inventario",
          color: "neutral1",
        },
        required: true,
      },
    },
    {
      type: "text",
      name: "data.leaseDetails.customClauses.otherSpecifications",
      variant: "bordered",
      labeled: {
        label: {
          title: "Otras especificaciones",
          color: "neutral1",
        },
        required: false,
      },
    },
    {
      type: "divider",
      name: "",
      info: {
        className: "my-4",
      },
    },
  ] as OrFormProps["inputs"];
};

// Backwards-compat alias (defaults to BLACK)
export const inputsOperationsData = getInputsOperationsData("R_BLACK");

export const inputsCreateColaborators = [
  [
    {
      type: "text",
      name: "name",
      placeholder: "Nombre del colaborador",
      variant: "bordered",
      labeled: {
        label: { title: "Nombre(s)" },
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
      placeholder: "Apellido del colaborador",
      variant: "bordered",
      labeled: {
        label: { title: "Apellido(s)" },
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
      placeholder: "Correo del colaborador",
      variant: "bordered",
      labeled: {
        label: { title: "Correo" },
        tooltip: {
          content: "",
          title: "Este correo será usado para invitar al colaborador",
          variant: "info",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
        pattern: {
          value: REGEX_PATTERNS.EMAIL,
          message: VALIDATION_MESSAGES.INVALID_EMAIL,
        },
      },
    },
    {
      type: "text",
      name: "password",
      placeholder: "Genera una contraseña",
      variant: "bordered",
      labeled: {
        label: { title: "Contraseña" },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,

        pattern: {
          value: REGEX_PATTERNS.STRONG_PASSWORD,
          message: VALIDATION_MESSAGES.PASSWORD_STRONG,
        },
      },
    },
  ],
] as OrFormProps["inputs"];
