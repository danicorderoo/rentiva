import { OrFormProps } from "~/lib/atomic/organisms";
import {
  isValidEmail,
  isValidPhoneMX,
  REGEX_PATTERNS,
  VALIDATION_MESSAGES,
} from "../validation";

export const inputsLogin: OrFormProps["inputs"] = [
  {
    type: "text",
    name: "email",
    variant: "bordered",
    placeholder: "Ingresa tu correo",
    color: "neutral6",
    labeled: {
      label: {
        title: "Usuario",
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
    type: "password",
    name: "password",
    variant: "bordered",
    color: "neutral6",
    placeholder: "Ingresa tu contraseña",
    labeled: {
      label: {
        title: "Contraseña",
        color: "neutral1",
      },
      required: true,
    },
    rules: {
      required: "El campo es requerido",
    },
  },
];
export const inputsPassword: OrFormProps["inputs"] = [
  {
    type: "validationInput",
    name: "new-password",
    variant: "bordered",
    color: "neutral6",
    placeholder: "Ingresa tu contraseña",
    labeled: {
      label: {
        title: "Contraseña",
        color: "neutral1",
      },
      required: true,
    },
    rules: {
      required: "El campo es requerido",
      validate: {
        minLength: (value: string) =>
          (value || "").length >= 8 || "Debe contener al menos 8 caracteres",
        hasUpperCase: (value: string) =>
          /[A-Z]/.test(value || "") || "Debe contener al menos una mayúscula",
        hasNumber: (value: string) =>
          /\d/.test(value || "") ||
          "Debe contener al menos 1 caracter numérico",
        hasSpecialChar: (value: string) =>
          /[!@#$%^&*]/.test(value || "") ||
          "Debe contener al menos 1 caracter especial",
      },
    },
    input: {
      rules: [
        {
          label: "Debe contener al menos 8 caracteres",
          validator: (value: string) => (value || "").length >= 8,
        },
        {
          label: "Almenos una mayuscula",
          validator: (value: string) => /[A-Z]/.test(value || ""),
        },
        {
          label: "Debe contener al menos 1 caracter numérico",
          validator: (value: string) => /\d/.test(value || ""),
        },
        {
          label: "Debe contener al menos 1 caracter especial",
          validator: (value: string) => /[!@#$%^&*]/.test(value || ""),
        },
      ],
    },
  },
  {
    type: "password",
    name: "password",
    variant: "bordered",
    color: "neutral6",
    placeholder: "Confirma tu contraseña",
    labeled: {
      label: {
        title: "Confirma la contraseña",
        color: "neutral1",
      },
      required: true,
    },
    rules: {
      required: "El campo es requerido",
      validate: {
        matchPassword: (value: any, formValues: any) =>
          value === formValues["new-password"] ||
          "Las contraseñas no coinciden",
      },
    },
  },
];

export const inputsForgotEmail: OrFormProps["inputs"] = [
  {
    type: "text",
    name: "email",
    variant: "bordered",
    placeholder: "Ingresa tu correo",
    color: "neutral6",
    labeled: {
      label: {
        title: "Usuario",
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
];
export const inputsForgotPhone: OrFormProps["inputs"] = [
  {
    type: "text",
    name: "data.phone",
    variant: "bordered",
    placeholder: "Ingresa tu celular",
    color: "neutral6",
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
];
