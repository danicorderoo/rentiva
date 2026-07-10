export type TypesStatus = "UNREAD" | "READ" | "ARCHIVED";

export type StatusProperty = "INVESTIGATION" | "PENDING_PAYMENT" | "COMPLETED";

export const statusConfig: Record<
  StatusProperty,
  { label: string; color: string; tailwindClass?: string }
> = {
  INVESTIGATION: {
    label: "Investigación",
    color: "blue1",
    tailwindClass: "bg-light-blue1",
  },
  PENDING_PAYMENT: {
    label: "Pendiente de pago",
    color: "orange1",
    tailwindClass: "bg-light-fbRed3",
  },
  COMPLETED: {
    label: "Completado",
    color: "green1",
    tailwindClass: "bg-light-green1",
  },
};

export type Status = "polizas" | "tramites" | "contratos" | "renovaciones";

export interface TabBase {
  key: string;
  title: string;
}

export interface TabsCustom extends TabBase {
  customProp?: string;
}

export interface TabsNumberCustom extends TabBase {
  number: number;
}

export type TabItem = TabsCustom | TabsNumberCustom;
