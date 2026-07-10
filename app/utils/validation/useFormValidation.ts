import { useEffect, useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { useToast } from "~/hooks";
import { EMAIL_REGEX, PHONE_MX_REGEX, REGEX_PATTERNS } from "./regexs";
import {
  isValidEmail,
  isValidPhoneMX,
  isValidRFC,
  isValidCLABE,
  isSelectEmpty,
  isValidSelectOption,
} from "./validation-helpers";

interface ValidationRule {
  field: string;
  required?: boolean;
  type?:
    | "email"
    | "phone"
    | "text"
    | "number"
    | "rfc"
    | "clabe"
    | "postalCode"
    | "name"
    | "select";
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  customMessage?: string;
  validOptions?: string[]; // Para validar opciones de select
}

interface ValidationConfig {
  rules: ValidationRule[];
  messages?: {
    title?: string;
    description?: string;
  };
  toastType?: "warning" | "danger" | "primary";
}

interface UseFormValidationOptions {
  form: UseFormReturn<any>;
  config: ValidationConfig;
  onValidationTrigger?: string;
}

export const useFormValidation = ({
  form,
  config,
  onValidationTrigger,
}: UseFormValidationOptions) => {
  const [hasInteracted, setHasInteracted] = useState(false);
  const { showToast } = useToast();

  // Función para validar un campo específico usando las regex centralizadas
  const validateField = (rule: ValidationRule, value: any): string | null => {
    const {
      field,
      required,
      type,
      minLength,
      maxLength,
      pattern,
      customMessage,
    } = rule;

    // Validación de campo requerido
    if (
      required &&
      (!value || (typeof value === "string" && value.trim().length === 0))
    ) {
      return customMessage || `El campo ${field} es requerido`;
    }

    // Si el campo está vacío y no es requerido, no validar más
    if (!value || (typeof value === "string" && value.trim().length === 0)) {
      return null;
    }

    // Validaciones usando las regex centralizadas
    switch (type) {
      case "email":
        if (!isValidEmail(value)) {
          return customMessage || "Ingrese un correo electrónico válido";
        }
        break;

      case "phone":
        if (!isValidPhoneMX(value)) {
          return customMessage || "Ingrese un teléfono válido de 10 dígitos";
        }
        break;

      case "rfc":
        if (!isValidRFC(value)) {
          return customMessage || "Ingrese un RFC válido";
        }
        break;

      case "clabe":
        if (!isValidCLABE(value)) {
          return customMessage || "Ingrese una CLABE válida de 18 dígitos";
        }
        break;

      case "postalCode":
        if (!REGEX_PATTERNS.POSTAL_CODE_MX.test(value)) {
          return (
            customMessage || "Ingrese un código postal válido de 5 dígitos"
          );
        }
        break;

      case "name":
        if (!REGEX_PATTERNS.NAME.test(value)) {
          return (
            customMessage ||
            "El nombre solo puede contener letras, espacios y acentos"
          );
        }
        break;

      case "number":
        if (!REGEX_PATTERNS.NUMBERS_ONLY.test(value)) {
          return customMessage || "Este campo solo acepta números";
        }
        break;

      case "text":
        if (!REGEX_PATTERNS.ALPHANUMERIC_SPACES.test(value)) {
          return customMessage || "Este campo contiene caracteres no válidos";
        }
        break;

      case "select":
        if (isSelectEmpty(value)) {
          return customMessage || "Debe seleccionar una opción";
        }
        if (
          rule.validOptions &&
          !isValidSelectOption(value, rule.validOptions)
        ) {
          return customMessage || "Seleccione una opción válida";
        }
        break;
    }

    // Validación de longitud mínima
    if (minLength && value.length < minLength) {
      return (
        customMessage || `El campo debe tener al menos ${minLength} caracteres`
      );
    }

    // Validación de longitud máxima
    if (maxLength && value.length > maxLength) {
      return (
        customMessage ||
        `El campo no puede tener más de ${maxLength} caracteres`
      );
    }

    // Validación de patrón personalizado
    if (pattern && !pattern.test(value)) {
      return customMessage || "El formato del campo no es válido";
    }

    return null;
  };

  // Función para validar todos los campos
  const validateForm = (): string[] => {
    const errors: string[] = [];
    const formValues = form.getValues();

    config.rules.forEach((rule) => {
      const fieldValue = getNestedValue(formValues, rule.field);
      const error = validateField(rule, fieldValue);
      if (error) {
        errors.push(error);
      }
    });

    return errors;
  };

  // Función auxiliar para obtener valores anidados (ej: "data.name")
  const getNestedValue = (obj: any, path: string): any => {
    return path.split(".").reduce((current, key) => current?.[key], obj);
  };

  // Función para activar validación desde afuera
  const triggerValidation = () => {
    setHasInteracted(true);

    const errors = validateForm();

    if (errors.length > 0) {
      showToast({
        type: config.toastType || "warning",
        title: config.messages?.title || "Datos incompletos",
        description: config.messages?.description || errors[0], // Mostrar el primer error
      });
      return false; // Validación falló
    }

    return true; // Validación exitosa
  };

  // Exponer la función de validación globalmente
  useEffect(() => {
    if (onValidationTrigger && typeof onValidationTrigger === "string") {
      (window as any)[onValidationTrigger] = triggerValidation;
    }
  }, [config, hasInteracted]);

  // Validación en tiempo real (opcional)
  const validateRealTime = () => {
    if (hasInteracted) {
      return validateForm().length === 0;
    }
    return true;
  };

  return {
    triggerValidation,
    validateForm,
    validateRealTime,
    hasInteracted,
    setHasInteracted,
  };
};

// Función helper para crear configuraciones comunes
export const createValidationConfig = {
  // Configuración para cliente físico
  physicalClient: (customMessages?: {
    title?: string;
    description?: string;
  }): ValidationConfig => ({
    rules: [
      { field: "data.name", required: true, type: "name", minLength: 2 },
      { field: "data.surename", required: true, type: "name", minLength: 2 },
      { field: "data.email", required: true, type: "email" },
      { field: "data.phone", required: true, type: "phone" },
      { field: "data.localPhone", required: true, type: "phone" },
      {
        field: "data.nationality",
        required: true,
        type: "select",
        validOptions: ["mexicano", "otro"],
      },
      { field: "data.address.zip", required: false, type: "postalCode" },
    ],
    messages: customMessages,
    toastType: "warning",
  }),

  // Configuración para cliente moral/legal
  legalClient: (customMessages?: {
    title?: string;
    description?: string;
  }): ValidationConfig => ({
    rules: [
      {
        field: "data.basicData.name",
        required: true,
        type: "text",
        minLength: 2,
      },
      {
        field: "data.basicData.legalName",
        required: true,
        type: "text",
        minLength: 2,
      },
      { field: "data.basicData.email", required: true, type: "email" },
      { field: "data.basicData.phone", required: true, type: "phone" },
      {
        field: "data.representatives.name",
        required: true,
        type: "name",
        minLength: 2,
      },
      {
        field: "data.representatives.surename",
        required: true,
        type: "name",
        minLength: 2,
      },
      { field: "data.representatives.rfc", required: true, type: "rfc" },
      { field: "data.representatives.phone", required: true, type: "phone" },
      {
        field: "data.representatives.localPhone",
        required: true,
        type: "phone",
      },
    ],
    messages: customMessages,
    toastType: "warning",
  }),

  // Configuración para datos bancarios
  bankDetails: (customMessages?: {
    title?: string;
    description?: string;
  }): ValidationConfig => ({
    rules: [
      {
        field: "data.bank.accountHolder",
        required: true,
        type: "name",
        minLength: 2,
      },
      { field: "data.bank.bankName", required: true },
      {
        field: "data.bank.accountNumber",
        required: true,
        type: "number",
        minLength: 10,
        maxLength: 20,
      },
      { field: "data.bank.CLABE", required: true, type: "clabe" },
    ],
    messages: customMessages,
    toastType: "warning",
  }),

  // Configuración para propiedades
  property: (customMessages?: {
    title?: string;
    description?: string;
  }): ValidationConfig => ({
    rules: [
      {
        field: "data.address.street",
        required: true,
        type: "text",
        minLength: 5,
      },
      { field: "data.address.externalNumber", required: true, type: "text" },
      { field: "data.address.postalCode", required: true, type: "postalCode" },
      {
        field: "data.address.neighborhood",
        required: true,
        type: "text",
        minLength: 2,
      },
      {
        field: "data.address.state",
        required: true,
        type: "text",
        minLength: 2,
      },
      { field: "data.area", required: true, type: "number", minLength: 1 },
      { field: "data.rooms", required: true, type: "number" },
      { field: "data.bathrooms", required: true, type: "number" },
    ],
    messages: customMessages,
    toastType: "warning",
  }),

  // Configuración personalizada
  custom: (
    rules: ValidationRule[],
    options?: {
      messages?: { title?: string; description?: string };
      toastType?: "warning" | "danger" | "primary";
    }
  ): ValidationConfig => ({
    rules,
    messages: options?.messages,
    toastType: options?.toastType || "warning",
  }),
};
