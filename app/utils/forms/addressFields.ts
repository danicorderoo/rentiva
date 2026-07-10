/**
 * Campos de dirección inteligentes para formularios
 * Incluye lógica condicional para demarcación territorial
 */

import { OrFormProps } from "~/lib/atomic/organisms";
import {
  REGEX_PATTERNS,
  createSelectValidation,
  VALIDATION_MESSAGES,
} from "../validation";
import {
  MEXICO_STATES,
  CDMX_ALCALDIAS,
  VALID_STATES,
  VALID_CDMX_ALCALDIAS,
} from "../constants/mexicoData";
import PostalCodeField from "~/components/PostalCodeField";
import AddressReadonlyField from "~/components/AddressReadonlyField";
import AddressColoniaField from "~/components/AddressColoniaField";
import { usePostalCodeStore } from "~/store/postalCodeStore";

interface AddressFieldsOptions {
  baseName?: string;
  stateFieldName?: string; // nombre del campo de estado para lógica condicional
  required?: {
    street?: boolean;
    number?: boolean;
    interior?: boolean;
    zip?: boolean;
    neighbor?: boolean;
    territorialUnit?: boolean;
    state?: boolean;
  };
}

export const createAddressFields = (
  options: AddressFieldsOptions = {},
): OrFormProps["inputs"] => {
  const {
    baseName = "data.address",
    stateFieldName = `${baseName}.state`,
    required = {
      street: true,
      number: true,
      interior: false,
      zip: true,
      neighbor: true,
      territorialUnit: true,
      state: true,
    },
  } = options;

  return [
    // Calle y Número exterior
    [
      {
        type: "text",
        name: `${baseName}.street`,
        variant: "bordered",
        labeled: {
          label: { title: "Calle", color: "neutral1" },
          required: required.street,
        },
        ...(required.street && {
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
        }),
      },
      {
        type: "text",
        name: `${baseName}.number`,
        variant: "bordered",
        labeled: {
          label: { title: "Número exterior", color: "neutral1" },
          required: required.number,
        },
        ...(required.number && {
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
            pattern: {
              value: REGEX_PATTERNS.EXTERIOR_NUMBER,
              message: "Ingrese un número exterior válido (ej: 123, 45A, 67-B)",
            },
          },
        }),
      },
    ],

    // Número interior y Código postal
    [
      {
        type: "text",
        name: `${baseName}.interior`,
        variant: "bordered",
        labeled: {
          label: { title: "Número interior", color: "neutral1" },
          required: required.interior,
        },
        rules: {
          ...(required.interior && { required: VALIDATION_MESSAGES.REQUIRED }),
          pattern: {
            value: REGEX_PATTERNS.INTERIOR_NUMBER,
            message:
              "Ingrese un número interior válido (ej: 1, A, 2B, Depto 3)",
          },
        },
      },
      {
        type: "text",
        name: `${baseName}.zip`,
        variant: "bordered",
        labeled: {
          label: { title: "Código postal", color: "neutral1" },
          required: required.zip,
        },
        ...(required.zip && {
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
            pattern: {
              value: REGEX_PATTERNS.POSTAL_CODE_MX,
              message: VALIDATION_MESSAGES.INVALID_POSTAL_CODE,
            },
          },
        }),
      },
    ],

    // Colonia y Estado
    [
      {
        type: "text",
        name: `${baseName}.neighbor`,
        variant: "bordered",
        labeled: {
          label: { title: "Colonia", color: "neutral1" },
          required: required.neighbor,
        },
        ...(required.neighbor && {
          rules: {
            required: VALIDATION_MESSAGES.REQUIRED,
            minLength: {
              value: 2,
              message: VALIDATION_MESSAGES.MIN_LENGTH(2),
            },
            pattern: {
              value: REGEX_PATTERNS.ALPHANUMERIC_SPACES,
              message:
                "La colonia solo puede contener letras, números y espacios",
            },
          },
        }),
      },
      {
        type: "select",
        name: `${baseName}.state`,
        variant: "bordered",
        labeled: {
          label: { title: "Estado", color: "neutral1" },
          required: required.state,
        },
        ...(required.state && {
          rules: createSelectValidation("un estado", VALID_STATES),
        }),
        options: MEXICO_STATES,
      },
    ],
  ];
};

// Campo de demarcación territorial condicional
export const createTerritorialField = (options: AddressFieldsOptions = {}) => {
  const { baseName = "data.address", required = { territorialUnit: true } } =
    options;

  return {
    type: "conditionalField", // Tipo especial que necesitaremos manejar
    name: `${baseName}.territorialUnit`,
    variant: "bordered",
    labeled: {
      label: { title: "Demarcación territorial", color: "neutral1" },
      required: required.territorialUnit,
    },
    // Configuración condicional
    conditional: {
      dependsOn: `${baseName}.state`,
      conditions: {
        // Si es CDMX, mostrar SELECT
        cdmx: {
          type: "select",
          rules: createSelectValidation("una alcaldía", VALID_CDMX_ALCALDIAS),
          options: CDMX_ALCALDIAS,
        },
        // Para otros estados, mostrar campo de texto
        default: {
          type: "text",
          rules: {
            ...(required.territorialUnit && {
              required: VALIDATION_MESSAGES.REQUIRED,
            }),
            minLength: {
              value: 2,
              message: VALIDATION_MESSAGES.MIN_LENGTH(2),
            },
            pattern: {
              value: REGEX_PATTERNS.NAME,
              message:
                "La demarcación territorial solo puede contener letras, espacios y acentos",
            },
          },
        },
      },
    },
  };
};

// Función simplificada para casos comunes
export const getStateField = (baseName: string = "data.address") => ({
  type: "select",
  name: `${baseName}.state`,
  variant: "bordered",
  labeled: {
    label: { title: "Estado", color: "neutral1" },
    required: true,
  },
  rules: createSelectValidation("un estado", VALID_STATES),
  options: MEXICO_STATES,
});

export const getTerritorialFieldForCDMX = (
  baseName: string = "data.address",
) => ({
  type: "select",
  name: `${baseName}.territorialUnit`,
  variant: "bordered",
  labeled: {
    label: { title: "Alcaldía", color: "neutral1" },
    required: true,
  },
  rules: createSelectValidation("una alcaldía", VALID_CDMX_ALCALDIAS),
  options: CDMX_ALCALDIAS,
});

export const getTerritorialFieldForOtherStates = (
  baseName: string = "data.address",
) => ({
  type: "text",
  name: `${baseName}.territorialUnit`,
  variant: "bordered",
  labeled: {
    label: { title: "Demarcación territorial", color: "neutral1" },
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
        "La demarcación territorial solo puede contener letras, espacios y acentos",
    },
  },
});

/* -------------------------------------------------------------------------- */
/* Campos de dirección validados por código postal (API de CPs de México)     */
/* -------------------------------------------------------------------------- */

interface PostalCodeFieldsOptions {
  /**
   * Clave única del grupo de dirección. Debe ser distinta por cada grupo de
   * dirección de la app para que no colisionen en el store de CPs.
   */
  groupKey: string;
  /** Campo del código postal. */
  zipFieldName: string;
  /** Campo de estado (autocompletado, solo lectura). */
  stateFieldName: string;
  /** Campo de municipio / demarcación territorial (autocompletado). */
  municipalityFieldName: string;
  /** Campo de colonia (select alimentado por la API). */
  neighborFieldName: string;
  /** Etiqueta del campo de municipio. */
  municipalityLabel?: string;
  /** Si la dirección es obligatoria (por defecto `true`). */
  required?: boolean;
}

/**
 * Regla de validación del código postal: exige que la API lo haya validado
 * (status "success"). Si `required` es `false`, un CP vacío es válido.
 */
export const postalCodeRules = (groupKey: string, required = true) => ({
  ...(required && { required: VALIDATION_MESSAGES.REQUIRED }),
  validate: {
    validPostalCode: (value: unknown) => {
      const cp = String(value ?? "");
      if (!cp) return required ? VALIDATION_MESSAGES.REQUIRED : true;
      if (!REGEX_PATTERNS.POSTAL_CODE_MX.test(cp)) {
        return VALIDATION_MESSAGES.INVALID_POSTAL_CODE;
      }
      const entry = usePostalCodeStore.getState().entries[groupKey];
      if (entry?.status === "loading") {
        return "Espere la validación del código postal";
      }
      if (entry?.status === "error") {
        return "No se pudo validar el código postal, intente nuevamente";
      }
      return (
        entry?.status === "success" ||
        "Ingrese un código postal válido de México"
      );
    },
  },
});

/**
 * Genera los 4 campos de dirección validados por código postal para usar como
 * inputs de tipo `component` en OrForm:
 *  - `zip`          => PostalCodeField (consulta la API)
 *  - `state`        => AddressReadonlyField (estado, autocompletado)
 *  - `municipality` => AddressReadonlyField (demarcación/municipio)
 *  - `colonia`      => AddressColoniaField (select de colonias)
 *
 * Cada campo se coloca en el formulario donde corresponda según su layout.
 */
export const createPostalCodeFields = ({
  groupKey,
  zipFieldName,
  stateFieldName,
  municipalityFieldName,
  neighborFieldName,
  municipalityLabel = "Demarcación territorial",
  required = true,
}: PostalCodeFieldsOptions) => ({
  zip: {
    type: "component" as const,
    name: zipFieldName,
    variant: "bordered",
    labeled: {
      label: { title: "Código postal", color: "neutral1" as const },
      required,
    },
    rules: postalCodeRules(groupKey, required),
    component: PostalCodeField,
    componentProps: {
      groupKey,
      stateFieldName,
      municipalityFieldName,
      neighborFieldName,
      variant: "bordered",
    },
  },
  state: {
    type: "component" as const,
    name: stateFieldName,
    variant: "bordered",
    labeled: {
      label: { title: "Estado", color: "neutral1" as const },
      required,
    },
    ...(required && { rules: { required: VALIDATION_MESSAGES.REQUIRED } }),
    component: AddressReadonlyField,
    componentProps: { variant: "bordered" },
  },
  municipality: {
    type: "component" as const,
    name: municipalityFieldName,
    variant: "bordered",
    labeled: {
      label: { title: municipalityLabel, color: "neutral1" as const },
      required,
    },
    ...(required && { rules: { required: VALIDATION_MESSAGES.REQUIRED } }),
    component: AddressReadonlyField,
    componentProps: { variant: "bordered" },
  },
  colonia: {
    type: "component" as const,
    name: neighborFieldName,
    variant: "bordered",
    labeled: {
      label: { title: "Colonia", color: "neutral1" as const },
      required,
    },
    ...(required && { rules: { required: "Debe seleccionar una colonia" } }),
    component: AddressColoniaField,
    componentProps: { groupKey, variant: "bordered" },
  },
});
