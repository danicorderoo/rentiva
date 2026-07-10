import { Cotizador } from "@rgasesores/cotizador";

export type TypesStatus = "enviadas" | "guardadas" | "archivadas";
export type ArchiveFilter = "comisiones";

export type StatusProperty = "alpha" | "alphaPlus" | "lite";
export type Plans = "R_BLUE" | "R_SILVER" | "R_BLACK";

export enum PlansEnum {
  BLUE = "R_BLUE",
  SILVER = "R_SILVER",
  BLACK = "R_BLACK",
}

export interface OperationsProps {
  id: string;
  id_orden: string;
  name: string;
  inmueble: { title: string; direction: string };
  comition: string;
  date: string;
  status: StatusProperty;
}

export interface Cotizaciones {
  id: string;
  name: string;
  amount: string;
  renta: string;
  detaild: string;
  edit: string;
  typePlan: StatusProperty;
  type: TypesStatus;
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

export interface PlansData {
  lite: Cotizador;
  alpha: Cotizador;
  alphaPlus: Cotizador;
}

export interface FormState {
  rentAmount: string | number;
  state: string;
  hasGuarantor: string;
  hasCoSigner: string;
  isRenewal: string;
  quoteName: string;
  imc?: string | number;
  NewRentAmount?: string | number;
}
