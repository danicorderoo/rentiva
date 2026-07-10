import { StatusEnum, TabsCustom } from "./@types";

export const steps = [
  { key: "step_1", label: "Nuevo cliente", stepIndex: 0 },
  { key: "step_2", label: "Datos", stepIndex: 1 },
];

export const simpleTabs2: TabsCustom[] = [
  { key: StatusEnum.ACTIVE, title: "Activas" },
  { key: StatusEnum.ARCHIVED, title: "Archivadas" },
];
