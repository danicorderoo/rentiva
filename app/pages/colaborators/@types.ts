import { User } from "~/store/loginStore";

export type TypesStatus = "asesor" | "gerente";
export type ArchiveFilter = "comisiones";
export type StatusProperty = "conect" | "disconect";

export interface Colaborators {
  user: User;
  id: string;
  name: string;
  email: string;
  rol: TypesStatus;
  status: StatusProperty;
  edit: string;
  clients: number;
  asesores: number;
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
