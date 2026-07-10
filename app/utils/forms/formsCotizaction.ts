import { MEXICO_STATES, VALID_STATES } from "../constants/mexicoData";
import {
  createSelectValidation,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
  moneyRules,
} from "../validation";

export const inputDataIsRenewal = [
  {
    type: "text",
    name: "quoteName",
    variant: "bordered",
    placeholder: "Nombre de la cotización",
    labeled: {
      label: {
        title: "Nombre de la cotización",
        color: "neutral1",
      },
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
    name: "ownerEmail",
    variant: "bordered",
    placeholder: "Correo del propietario",
    labeled: {
      label: {
        title: "Correo del propietario",
        color: "neutral1",
      },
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
    type: "radio",
    name: "isRenewal",
    orientation: "horizontal",
    labeled: {
      label: {
        title: "¿Es renovación?",
        color: "neutral1",
      },
    },
    options: [
      { value: true, label: "Si" },
      { value: false, label: "No" },
    ],
  },

  {
    type: "float",
    name: "rentAmount",
    variant: "bordered",
    placeholder: "Monto de la renta actual",
    labeled: {
      label: {
        title: "Monto de la renta actual",
        color: "neutral1",
      },
    },
    rules: moneyRules(),
  },
  {
    type: "divider",
    name: "divider",
  },
  [
    {
      type: "radio",
      name: "hasGuarantor",
      labeled: {
        label: {
          title: "¿Tiene fiador?",
          color: "neutral1",
        },
      },
      options: [
        { value: true, label: "Si" },
        { value: false, label: "No" },
      ],
    },
    {
      type: "select",
      name: "data.address.state",
      variant: "bordered",
      labeled: {
        label: {
          title: "Estado",
          color: "neutral1",
        },
        required: true,
      },
      rules: createSelectValidation("un estado", VALID_STATES),
      options: MEXICO_STATES,
    },
  ],
  {
    type: "radio",
    name: "hasCoSigner",
    labeled: {
      label: {
        title: "¿Tiene obligado solidario?",
        color: "neutral1",
      },
    },
    options: [
      { value: true, label: "Si" },
      { value: false, label: "No" },
    ],
  },
];

export const inputsDataNoRenewal = [
  {
    type: "text",
    name: "quoteName",
    variant: "bordered",
    placeholder: "Nombre de la cotización",
    labeled: {
      label: {
        title: "Nombre de la cotización",
        color: "neutral1",
      },
    },
  },
  {
    type: "text",
    name: "ownerEmail",
    variant: "bordered",
    placeholder: "Correo del propietario",
    labeled: {
      label: {
        title: "Correo del propietario",
        color: "neutral1",
      },
    },
  },
  [
    {
      type: "radio",
      name: "isRenewal",
      orientation: "horizontal",
      labeled: {
        label: {
          title: "¿Es renovación?",
          color: "neutral1",
        },
      },
      options: [
        { value: true, label: "Si" },
        { value: false, label: "No" },
      ],
    },
    {
      type: "text",
      isDisabled: true,
      name: "INCP",
      variant: "bordered",
      placeholder: "INPC del mes",

      labeled: {
        tooltip: {
          title: "Índice Nacional de Precios al Consumidor del mes actual.",
          variant: "info",
        },
        label: {
          title: "INPC",
          color: "neutral1",
        },
      },
    },
  ],
  [
    {
      type: "number",
      name: "rentAmount",
      variant: "bordered",
      placeholder: "Monto de la renta actual",
      labeled: {
        label: {
          title: "Monto de la renta actual",
          color: "neutral1",
        },
      },
      rules: moneyRules({ required: false }),
    },
    {
      type: "text",
      isDisabled: true,
      name: "NewRentAmount",
      variant: "bordered",
      placeholder: "Nueva renta",
      labeled: {
        tooltip: {
          title:
            "Calculado automáticamente con base en el INPC del mes. Puedes ajustarlo si el acuerdo fue distinto.",
          variant: "info",
        },
        label: {
          title: "Nueva renta",
          color: "neutral1",
        },
      },
    },
  ],
  {
    type: "divider",
    name: "divider",
  },
  [
    {
      type: "radio",
      name: "hasGuarantor",
      labeled: {
        label: {
          title: "¿Tiene fiador?",
          color: "neutral1",
        },
      },
      options: [
        { value: true, label: "Si" },
        { value: false, label: "No" },
      ],
    },
    {
      type: "select",
      name: "state",
      labeled: {
        label: {
          title: "Seleccione un estado",
          color: "neutral1",
        },
      },
      input: {
        options: [{ label: "Ciudad de México", value: "01000" }],
        color: "sova",
        variant: "bordered",
      },
    },
  ],
  {
    type: "radio",
    name: "hasCoSigner",
    labeled: {
      label: {
        title: "¿Tiene obligado solidario?",
        color: "neutral1",
      },
    },
    options: [
      { value: true, label: "Si" },
      { value: false, label: "No" },
    ],
  },
];
