import { DividerProps } from "@heroui/divider";
import React from "react";
import {
  FieldValues,
  Path,
  RegisterOptions,
  UseFormReturn,
} from "react-hook-form";
import { ComboboxComponentProps } from "~/components/ComboInput";
import { EnumType } from "~/lib/@types";
import { AtInputProps, AtSelectProps } from "~/lib/atomic";
import { AtButtonProps, AtTypographicProps } from "../../atoms";
import { AtDatePickerProps } from "../../atoms/AtDatePicker";
import { AtNumberInputProps } from "../../atoms/AtNumberInput";
import { AtChipProps } from "../../atoms/AtChip";
import {
  MlImagePickerProps,
  MlLabeledProps,
  MlFilePickerProps,
  MlValidationInputProps,
} from "../../molecules";
import { MlCheckBoxGroupProps } from "../../molecules/MlCheckBoxGroup";
import { MlRadioGroupProps } from "../../molecules/MlRadioGroup";

// Props para componentes personalizados
export interface ComponentFieldProps<T extends FieldValues = FieldValues> {
  component: React.ComponentType<any>;
  componentProps?: Record<string, any>;
  form?: UseFormReturn<T>;
}

export enum InputType {
  TEXT = "text",
  PASSWORD = "password",
  EMAIL = "email",
  NUMBER = "number",
  SELECT = "select",
  CHECKBOX = "checkbox",
  RADIO = "radio",
  TEXTAREA = "textarea",
  SELECT_TEXT = "select-text",
  SELECT_MULTI = "select-multi",
  DATE = "date",
  TIME = "time",
  DATETIME = "datetime",
  FILE = "file",
  COLOR = "color",
  DIVIDER = "divider",
  COMBO = "combo",
  BLACK = "black",
  FLOAT = "float",
  CHIP = "chip",
  FIELD_ARRAY = "fieldArray",
  VALIDATION_INPUT = "validationInput",
  COMPONENT = "component",
}

export enum InfoType {
  LABEL = "label",
  TITLE = "title",
  SUBTITLE = "subtitle",
  INFO = "info",
  DIVIDER = "divider",
  TEXT_AREA = "textarea",
  BLANK = "blank",
}

// Tipo base que permite inputs basados en un tipo de campo y claves anidadas
type GenericInputType<
  TProps,
  TEnum extends EnumType<InputType | InfoType>,
  TContext extends FieldValues,
> = TProps & {
  key?: string;
  type: TEnum;
  name: Path<TContext>;
  input?: TProps;
  labeled?: Omit<MlLabeledProps, "errorLabel">;
  rules?: RegisterOptions<TContext, Path<TContext>>;
  /**
   * Oculta el campo de forma condicional. Puede ser un booleano o una función
   * que recibe los valores actuales del formulario y devuelve `true` para
   * ocultar. Los campos ocultos no se renderizan.
   */
  hidden?: boolean | ((values: TContext) => boolean);
};

type GenericInfoType<
  TProps,
  TEnum extends EnumType<InputType | InfoType>,
  TContext,
> = {
  key?: string;
  type: TEnum;
  name: Path<TContext>;
  info?: TProps;
  /**
   * Oculta el elemento de forma condicional. Puede ser un booleano o una
   * función que recibe los valores actuales del formulario y devuelve `true`
   * para ocultar.
   */
  hidden?: boolean | ((values: any) => boolean);
};

// Configuración de botones para field arrays
export interface FieldArrayButtonConfig extends Omit<AtButtonProps, "onClick"> {
  text?: string;
  position?: "top" | "bottom";
}

// Configuración de field array
export interface FieldArrayConfig<T extends FieldValues> {
  type: "fieldArray";
  name: Path<T>;
  key?: string;
  fieldTemplate: (OrFormInput<any> | OrFormInput<any>[])[];
  itemTitle?: string | ((item: any, index: number) => string);
  itemClassName?: string;
  className?: string;
  addButton?: FieldArrayButtonConfig;
  removeButton?: FieldArrayButtonConfig;
  minItems?: number;
  maxItems?: number;
  defaultValues?: any | (() => any);
}

// Tipo para field array input
export type FieldArrayInput<T extends FieldValues> = FieldArrayConfig<T>;

// Input para formularios, parametrizado por el contexto T
export type OrFormInput<T extends FieldValues> =
  /* INPUT TYPES */
  | GenericInputType<AtInputProps, "text", T>
  /* TextArea */
  | GenericInputType<AtInputProps, "textarea", T>
  | GenericInputType<AtSelectProps, "select", T>
  | GenericInputType<AtDatePickerProps, "date", T>
  | GenericInputType<MlCheckBoxGroupProps, "checkbox", T>
  | GenericInputType<MlRadioGroupProps, "radio", T>
  | GenericInputType<MlFilePickerProps, "file", T>
  | GenericInputType<AtNumberInputProps, "number", T>
  | GenericInputType<AtNumberInputProps, "float", T>
  | GenericInputType<AtChipProps, "chip", T>
  | GenericInputType<MlValidationInputProps, "validationInput", T>
  | GenericInputType<ComponentFieldProps<T>, "component", T>
  | FieldArrayInput<T>
  /* INPUT TYPES */
  /* INFO TYPES */
  | GenericInfoType<AtTypographicProps, "label", T>
  | GenericInfoType<DividerProps, "divider", T>
  | GenericInfoType<ComboboxComponentProps, "combo", T>
  /* INFO TYPES */
  | GenericInfoType<unknown, "blank", T>;

type Input<T extends FieldValues> = OrFormInput<T> | OrFormInput<T>[];

// Props del formulario principal
export interface OrFormProps<T extends FieldValues = FieldValues> {
  onSubmit?: (formData: T) => void;
  onCancel?: () => void;
  buttons?: AtButtonProps[];
  form: UseFormReturn<T, unknown, T>;
  title?: string;
  key?: string;
  inputs: Input<T>[];
  columns?: number;
  className?: string;
  onFileSelect?: (key: string, file: File) => void | Promise<string | void>;
}
