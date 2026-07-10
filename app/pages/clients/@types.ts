import { Client, ClientRoleType } from "~/api/client/types";
import { LegalEntity } from "~/api/legalEntity/types";
import { StatusProperty } from "../dashboard/utils";
import { Color } from "~/lib/@types";

export interface Property {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
}

export enum PropertyTypeEnum {
  RENT = "rent",
  GUARANTEE = "guarantee",
}

export type Status = "ACTIVE" | "DELETED" | "ARCHIVED";

export enum StatusEnum {
  ACTIVE = "ACTIVE",
  DELETED = "DELETED",
  ARCHIVED = "ARCHIVED",
}

export enum PersonFilterEnum {
  FISIC = "FISIC",
  LEGAL = "LEGAL",
}

export type PersonFilter = "LEGAL" | "FISIC";
export type ArchiveFilter = "activas" | "archivadas";

export interface OptionsCombo {
  id: string;
  name: string;
  email?: string;
}

export const statusConfig: Record<
  ClientRoleType,
  { label: string; color: Color; tailwindClass?: string }
> = {
  TENANT: {
    label: "Inquilino",
    color: Color.Blue3,
    tailwindClass: "bg-light-blue3",
  },
  OWNER: {
    label: "Propietario",
    color: Color.Purple2,
    tailwindClass: "bg-light-purple2",
  },
  LANDLORD: {
    label: "Fiador",
    color: Color.Aqua1,
    tailwindClass: "bg-light-aqua1",
  },
  JOINT_OBLIGOR: {
    label: "Obligado solidario",
    color: Color.Blue2,
    tailwindClass: "bg-light-blue2",
  },
  GUARANTOR: {
    label: "Garante",
    color: Color.Aqua1,
    tailwindClass: "bg-light-aqua1",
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
  id: string;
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
  /**
   * @deprecated use label instead
   */
  title?: string;
  label?: string;
}

export interface TabsCustom extends TabBase {
  customProp?: string;
}

export interface TabsNumberCustom extends TabBase {
  number: number;
}

export type TabItem = TabsCustom | TabsNumberCustom;

export interface ClientsProps {
  tabs: TabsNumberCustom[] | TabsCustom[];
}
