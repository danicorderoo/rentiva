export type PersonFilter = "pendientes" | "completadas";
export type ArchiveFilter = "comisiones";

export type StatusProperty = "pendientes" | "completadas";

export interface OperationsProps {
  id: string;
  id_orden: string;
  name: string;
  inmueble: { title: string; direction: string };
  comition: string;
  date: string;
  status: StatusProperty;
}

export const statusConfig: Record<
  StatusProperty,
  { label: string; color: string; tailwindClass?: string }
> = {
  PENDING_COLLECTION: {
    label: "Pendientes",
    color: "orange",
    tailwindClass: "bg-light-fbRed3",
  },
  REJECTED: {
    label: "Rechazado",
    color: "green",
    tailwindClass: "bg-light-fbRed1",
  },
  PENDING_TRANSFER: {
    label: "En proceso",
    color: "green",
    tailwindClass: "bg-light-fbOrage1",
  },
  PAID: {
    label: "Pagado",
    color: "green",
    tailwindClass: "bg-light-green1",
  },
};

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  company: string;
}

export interface Clients {
  orden_id: string;
  colaborators: User[] | [];
  name: string;
  email: string;
  phone: string;
  status: StatusProperty;
  edit: string;
  archived?: boolean;
  typePerson: "fisica" | "moral";
}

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
