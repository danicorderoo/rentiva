import { PropertyType } from "../property/types";

// Enums
export enum TypeUser {
  USER = "CLIENT",
  COMPANY = "COMPANY",
}

export enum Status {
  ACTIVE = "ACTIVE",
  IN_TRANSACTION = "IN_TRANSACTION",
  ARCHIVED = "ARCHIVED",
}
export enum ReasonEnumLabel {
  CONVERTIDA = "Convertida",
  VENCIDA = "Vencida",
  RECHAZADA = "Rechazada",
  DUPLICADA = "Duplicada",
  OTRO = "Otro",
}

export enum ResponsibleAccountFilter {
  REALSTATE = "REALSTATE",
  INDEPENDENT_ADVISER = "INDEPENDENT_ADVISER",
  SUPER_ADMIN = "SUPER_ADMIN",
  INDEPENDENT_OWNER = "INDEPENDENT_OWNER",
}

export enum PropertyTypeFilter {
  HOUSE = "HOUSE",
  APARTMENT = "APARTMENT",
  COMMERCIAL = "COMMERCIAL",
  OFFICE = "OFFICE",
}

export enum ArchiveReasonFilter {
  CONVERTED = "CONVERTIDA",
  EXPIRED = "VENCIDA",
  REJECTED = "RECHAZADA",
  DUPLICATED = "DUPLICADA",
  OTHER = "OTRO",
}

export interface NumberRangeInput {
  min?: number | null;
  max?: number | null;
}

export interface DateRangeInput {
  from?: string | null; // ISO string
  to?: string | null; // ISO string
}

export interface CotizacionFiltersInput {
  /** Filtros de cuenta responsable */
  responsibleAccounts?: ResponsibleAccountFilter[] | null;

  /** Cobertura (IDs de productos) */
  coverageIds?: string[] | null;

  /** Tipo de inmueble */
  propertyTypes?: PropertyTypeFilter[] | null;

  /** Rango de renta mensual */
  rentRange?: NumberRangeInput | null;

  /** Solo renovaciones o nuevas */
  isRenewal?: boolean | null;

  /** Fecha de creación */
  createdAtRange?: DateRangeInput | null;

  /** Motivos de archivo */
  archiveReasons?: ArchiveReasonFilter[] | null;

  /** Fecha en la que fue archivada */
  archivedAtRange?: DateRangeInput | null;
}

// Base Types
export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
}

export interface GetProductsQuery {
  data: {
    getProducts: Product[];
  };
}

export interface GetProductsResponse {
  getProducts: {
    id: string;
    name: string;
    cotizador: "alpha" | "alphaPlus" | "lite";
  }[];
}
export interface GetRgpProductsResponse {
  getRgpProducts: {
    id: string;
    name: string;
    cotizador: "R_BLACK" | "R_BLUE" | "R_SILVER";
  }[];
}

export interface Product {
  id: string;
  name: string;
  cotizador: "alpha" | "alphaPlus" | "lite";
}

export interface Cotizacion {
  _id: string;
  user: User;
  name: string;
  ownerEmail: string;
  rentalAmount: number;
  amount: number;
  coverage: Product;
  status: Status;
  typeUser: TypeUser;
}

export enum CotizacionSort {
  RECENT = "RECENT",
  OLD = "OLD",
  AZ = "AZ",
  ZA = "ZA",
}

// Tipo para la variable de entrada `$data`
export interface GetCotizacionesInput {
  data: {
    page?: number;
    limit?: number;
    status?: Status;
    filters?: CotizacionFiltersInput | null;
    sort?: CotizacionSort;
    query?: string;
  };
}

// Tipo para el objeto user dentro de la cotización
export interface User {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  surename?: string;
}

// Tipo para coverage dentro de la cotización
export interface Coverage {
  name: string;
  cotizador: string;
}

// Tipo para un ítem de cotización en el arreglo
export interface CotizacionItem {
  _id: string;
  user: User;
  rentalAmount: number;
  amount: number;
  coverage: Coverage;
  status: string;
  typeUser: string;
  reason: {
    archivedAt: string;
    note: string;
    reason: ArchiveReasonFilter;
  };
  isRenewal: boolean;
  propertyType: PropertyType;
}

export interface CreateCotizacionInput {
  data: {
    propietario: string;
    name: string;
    ownerEmail: string;
    rentalAmount: number;
    amount: number;
    coverage: string | null;
    status: Status;
    typeUser: TypeUser;
    propertyType?: PropertyType;
    isRenewal?: boolean;
  };
}

export interface UpdateCotizacionInput {
  cotizacionId: string;
  user: string;
  name: string;
  rentalAmount: number;
  amount: number;
  coverage: string;
  status: Status;
  typeUser: TypeUser;
}

export interface UpdateCotizacionInput {
  cotizacionId: string;
  user: string;
  name: string;
  rentalAmount: number;
  amount: number;
  coverage: string;
  status: Status;
  typeUser: TypeUser;
}

export interface ArchiveCotizacionInput {
  input: { reason: ArchiveReasonFilter; id: string; note: string };
}
export interface ChangeStatusCotizacionInput {
  changeStatusCotizacionId: string;
  status: Status;
}

export interface DeleteCotizacionInput {
  deleteCotizacionId: string;
}

export interface SendReminderInput {
  email: string;
}

export interface SendCotizacionInput {
  input: {
    email: string;
    cotizacionId: string;
  };
}

// Tipo para la respuesta del query completo
export interface GetCotizacionByIdResponse {
  getCotizacionById: Cotizacion;
}

export interface CreateCotizacionResponse {
  createCotizacion: string;
}

export interface UpdateCotizacionResponse {
  updateCotizacion: string;
}

export interface ArchiveCotizacionResponse {
  archiveCotizacion: string;
}

export interface DeleteCotizacionResponse {
  deleteCotizacion: string;
}

export interface SendReminderResponse {
  sendReminder: string;
}

export interface GetCotizacionesResponse {
  getCotizacionesByWorkspaceId: {
    cotizaciones: CotizacionItem[];
    total: number;
  };
}
