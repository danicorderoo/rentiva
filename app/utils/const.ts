import { Color } from "~/lib/@types";

export const monthLabels = [
  "",
  "Ene",
  "Feb",
  "Mar",
  "Abr",
  "May",
  "Jun",
  "Jul",
  "Ago",
  "Sep",
  "Oct",
  "Nov",
  "Dic",
];

export const months = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];

export const MARITAL_STATUS = [
  { label: "Soltero", value: "SINGLE" },
  { label: "Casado", value: "MARRIED" },
  { label: "Divorciado", value: "DIVORCED" },
  { label: "Viudo", value: "WIDOWED" },
  { label: "Union libre", value: "DOMESTIC_PARTNERSHIP" },
];

export const VALID_MARITAL_STATUS = MARITAL_STATUS.map(
  (maritalStatus) => maritalStatus.value,
);

export const tagConfigMap = {
  OWNER: {
    label: "Propietario",
    color: Color.Purple2,
    tailwindClass: "bg-light-purple2",
  },
  TENANT: {
    label: "Inquilino",
    color: Color.Blue3,
    tailwindClass: "bg-light-blue3",
  },
  LANDLORD: {
    label: "Fiador",
    color: Color.Aqua1,
    tailwindClass: "bg-light-aqua1",
  },
  GUARANTOR: {
    label: "Garante",
    color: Color.Green3,
    tailwindClass: "bg-light-green3",
  },
  JOINT_OBLIGOR: {
    label: "Obligado solidario",
    color: Color.Purple2,
    tailwindClass: "bg-light-purple2",
  },
  LEGAL: {
    label: "Persona moral",
    color: Color.FBRed3,
    tailwindClass: "bg-light-fbRed3",
  },
  FISIC: {
    label: "Persona física",
    color: Color.Green3,
    tailwindClass: "bg-light-green3",
  },
  "persona-fisica": {
    label: "Persona física",
    color: Color.Green3,
    tailwindClass: "bg-light-green3",
  },
  "persona-moral": {
    label: "Persona moral",
    color: Color.FBRed3,
    tailwindClass: "bg-light-fbRed3",
  },
};
