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
  CONJUGAL_RELATIONS,
  IDENTIFICATION_TYPES,
  NATIONALITIES,
  REFERENCE_RELATIONS,
} from "../constants/mexicoData";
import { createPostalCodeFields } from "./addressFields";
import { hideSpouseFields } from "./spouseVisibility";
import { OCCUPATION_OPTIONS, hideCompanyIfRetired } from "./occupationVisibility";

//Data Basic - Obligado Solidario Físico
export const inputsCreateFisicJointObligor = [
  //personal
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del obligado solidario",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
  {
    type: "label",
    name: "",
    info: {
      title: "Datos personales del obligado solidario",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
  [
    {
      type: "text",
      name: "basicData.name",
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
      name: "basicData.surename",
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
      name: "basicData.email",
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
      name: "basicData.nationality",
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
      name: "basicData.localPhone",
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
      name: "basicData.phone",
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
      name: "basicData.rfc",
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
      name: "basicData.typeOfId",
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
  [
    {
      type: "select",
      name: "maritalStatus",
      variant: "bordered",
      placeholder: "Elige tu estado civil",
      labeled: {
        label: {
          title: "Estado civil",
          color: "neutral1",
        },
        required: true,
      },
      options: [
        { label: "Soltero(a)", value: "SINGLE" },
        { label: "Casado(a)", value: "MARRIED" },
        { label: "Divorciado(a)", value: "DIVORCED" },
        { label: "Separado(a)", value: "SEPARATED" },
        { label: "Viudo(a)", value: "WIDOWED" },
        { label: "Unión libre", value: "DOMESTIC_PARTNERSHIP" },
      ],
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "number",
      name: "numberOfOccupants",
      variant: "bordered",
      placeholder: "Ingresa el número de ocupantes",
      labeled: {
        label: {
          title: "Número de ocupantes",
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
  ],
  [
    {
      type: "number",
      name: "numberOfAdults",
      variant: "bordered",
      placeholder: "Ingresa el número de adultos",
      labeled: {
        label: {
          title: "Número de adultos",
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
  ],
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
      name: "spouse.cellPhone",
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
  ],
  [
    {
      type: "text",
      name: "workData.jobSeniority",
      variant: "bordered",
      placeholder: "Antigüedad en el trabajo",
      labeled: {
        label: {
          title: "Antigüedad laboral",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
    {
      type: "number",
      name: "workData.monthlyIncome",
      variant: "bordered",
      placeholder: "Ingresa el monto de tus ingresos mensuales",
      labeled: {
        label: {
          title: "Ingresos mensuales",
          color: "neutral1",
        },
        required: true,
      },
      rules: moneyRules(),
    },
  ],
  {
    type: "text",
    name: "workData.antiquity",
    variant: "bordered",
    placeholder: "Antigüedad en años",
    labeled: {
      label: {
        title: "Antigüedad (años)",
        color: "neutral1",
      },
      required: false,
    },
  },
] as OrFormProps["inputs"];

const moralJointObligorAddress = createPostalCodeFields({
  groupKey: "moralJointObligor",
  zipFieldName: "address.zip",
  stateFieldName: "address.state",
  municipalityFieldName: "address.province",
  neighborFieldName: "address.neighbor",
  municipalityLabel: "Demarcación territorial",
  required: true,
});

export const inputsCreateMoralJointObligor: OrFormProps["inputs"] = [
  //empresa
  {
    type: "label",
    name: "",
    info: {
      title: "Datos del obligado solidario",
      color: "neutral1",
      className: "text-lg font-semibold text-light-neutral1",
    },
  },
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
      name: "basicData.commercialName",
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
      name: "basicData.giro",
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
    moralJointObligorAddress.zip,
  ],
  [
    moralJointObligorAddress.state,
    moralJointObligorAddress.municipality,
    moralJointObligorAddress.colonia,
  ],
];

//Documents
export const inputsCreateFisicDocumentsJointObligor = [
  //documentos
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del obligado solidario",
      color: "neutral1",
      className: "text-sm font-semibold text-light-neutral2",
    },
  },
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
    name: "workData.incomeStatements.0",
    uploadKey: "incomeStatements_0",
    labeled: {
      label: {
        title: "Comprobante 1",
        color: "neutral1",
      },
      subtitle: {
        title: "Primer recibo de nómina o estado de cuenta.",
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
        color: "neutral1",
      },
      subtitle: {
        title: "Segundo recibo de nómina o estado de cuenta.",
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
        color: "neutral1",
      },
      subtitle: {
        title: "Tercer recibo de nómina o estado de cuenta.",
      },
      required: true,
    },
  },
  // El documento migratorio se muestra solo para extranjeros (filtrado en
  // StepBodyDocuments según la nacionalidad guardada en el store).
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

export const inputsCreateMoralDocumentsJointObligor: OrFormProps["inputs"] = [
  //documentos
  {
    type: "label",
    name: "",
    info: {
      title: "Documentos del obligado solidario",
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
];

//Reference
export const inputsCreateFisicReferenceJointObligor: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias del obligado solidario",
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
      type: "text",
      name: "references.phone_1",
      variant: "bordered",
      placeholder: "Ingresa el teléfono",
      labeled: {
        label: {
          title: "Teléfono",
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
        required: VALIDATION_MESSAGES.REQUIRED,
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
      placeholder: "Ingresa el teléfono",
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
      type: "text",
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
      placeholder: "Ingresa el teléfono",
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
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia del propietario anterior",
      color: "neutral1",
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
      name: "lastOwner.phone",
      variant: "bordered",
      placeholder: "Ingresa el celular del arrendador",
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
    {
      type: "text",
      name: "lastOwner.timeOfRentInActualProperty",
      variant: "bordered",
      placeholder: "Ingrese los años y meses en el domicilio actual",
      labeled: {
        label: {
          title: "Tiempo de renta en domicilio actual",
          color: "neutral1",
        },
        required: true,
      },
      rules: {
        required: VALIDATION_MESSAGES.REQUIRED,
      },
    },
  ],
];

export const inputsCreateMoralReferenceJointObligor: OrFormProps["inputs"] = [
  //datos de trabajo
  {
    type: "label",
    name: "",
    info: {
      title: "Referencias del obligado solidario",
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
  {
    type: "label",
    name: "",
    info: {
      title: "Referencia 1",
      color: "neutral1",
      className: "text-sx font-semibold text-light-neutral2",
    },
  },
  [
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
    {
      type: "text",
      name: "references.companyName_1",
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
      type: "text",
      name: "references.email_1",
      variant: "bordered",
      placeholder: "Ingresa el correo de la referencia",
      labeled: {
        label: {
          title: "Correo electrónico",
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
  [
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
    {
      type: "text",
      name: "references.companyName_2",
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
      name: "references.email_2",
      variant: "bordered",
      placeholder: "Ingresa el correo de la referencia",
      labeled: {
        label: {
          title: "Correo electrónico",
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
  ],
];
