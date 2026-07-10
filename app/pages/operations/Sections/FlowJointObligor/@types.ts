import { OwnerEntityEnum } from "~/api/property/types";

export const stepsControlValues = [
  { id: 1, label: "Datos básicos" },
  { id: 2, label: "Documentos" },
  { id: 3, label: "Referencias" },
];

export const breadcrumbItemsJointObligor = [
  { key: "step_1", label: "Inquilino", stepIndex: 1 },
  { key: "step_2", label: "Fiador", stepIndex: 2 },
  { key: "step_3", label: "Obligado solidario", stepIndex: 3 },
];

export type Step = {
  id: string;
  header: React.ReactNode;
  body: React.ReactNode;
  footer: React.ReactNode;
};

export type SelectableIconCardData = {
  id: string;
  title: string;
  description: string;
  icon: string;
};

export const cardsDataJointObligor: SelectableIconCardData[] = [
  {
    id: OwnerEntityEnum.CLIENT,
    title: "Persona física",
    description:
      "El propietario firma como particular utilizando su identificación oficial (INE/Pasaporte).",
    icon: "material-symbols:face",
  },
  {
    id: OwnerEntityEnum.COMPANY,
    title: "Persona moral",
    description:
      "La firma la realiza un representante legal con poder notarial y acta constitutiva.",
    icon: "material-symbols:account-balance-outline",
  },
];
