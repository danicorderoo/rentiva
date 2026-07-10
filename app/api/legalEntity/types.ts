// types.ts

export type status = "ACTIVE" | "DELETED" | "ARCHIVED";
export type typeRole = "OWNER" | "TENANT" | "LANDLORD";
export enum ClientStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  BLOCKED = "BLOCKED",
  ARCHIVED = "ARCHIVED",
}

export enum ClientRole {
  OWNER = "OWNER",
  TENANT = "TENANT",
  LANDLORD = "LANDLORD",
}

export interface GetLegalEntitiesInput {
  page: number;
  limit: number;
  query?: string;
  status?: ClientStatus;
}

interface ContactInput {
  name: String;
  phone: String;
  email: String;
}

export interface RepresentativeInput {
  name: String;
  surename: String;
  nationality?: String;
  rfc?: String;
  localPhone?: String;
  phone: String;
}

export interface CreateLegalEntityInput {
  name: string;
  email: string;
  phone: string;
  localPhone: string;
  address?: AddressInput;
  representatives?: [RepresentativeInput];
  primaryContact?: ContactInput;
  legalName?: string;
  note?: string;
  rfc: string;
  businessActivity: string;
  webPage: string;
  powerOfAttorney: string;
  articlesOfIncorporation: string;
  taxStatusCertificate: string;
  role?: ClientRole[];
}

export interface AddressInput {
  street?: string;
  number?: string;
  interior?: string;
  neighbor?: string;
  zip?: string;
  province?: string;
  city?: string;
  state?: string;
  country?: string;
}

export interface Property {
  _id: string;
  // Add property fields as needed
}

export interface UpdateLegalEntityInput {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  localPhone?: string;
  representative?: string;
  primaryContact?: string;
  address?: AddressInput;
  note?: string;
  legalName?: string;
  rfc?: string;
  businessActivity?: string;
  webPage?: string;
  powerOfAttorney?: string;
  articlesOfIncorporation?: string;
  taxStatusCertificate?: string;
  role?: ClientRole[];
}

interface LegalEntityAddressInput {
  street?: string | null;
  number?: string | null;
  interior?: string | null;
  neighbor?: string | null;
  zip?: string | null;
  province?: string | null;
  city?: string | null;
  state?: string | null;
  country?: string | null;
}

export interface SearchLegalEntityResponse {
  searchLegalEntity: {
    message?: string;
    id?: string;
    legalEntity?: LegalEntity;
  };
}
export interface SearchLegalEntityVariables {
  query: string;
  resManyLegalEntities: boolean;
}

export interface LegalEntityResponse {
  legalEntities?: LegalEntity[];
  numberOfLegalEntities?: number;
  numberOfPages?: number;
}

export interface AddressInput {
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
}

export interface Address extends AddressInput {}

export interface User {
  _id: string;
  name?: string;
  email?: string;
}

export interface Representative {
  name?: string;
  surename?: string;
  nationality?: string;
  rfc?: string;
  localPhone?: string;
  phone?: string;
}

export interface CollaboratorDataTable {
  _id: string;
  name?: string;
  email?: string;
}

export interface LegalEntity {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  localPhone?: string;
  representatives?: Representative[];
  contact?: Contact;
  status?: ClientStatus;
  address?: Address;
  note?: string;
  rfc?: string;
  businessActivity?: string;
  webPage?: string;
  powerOfAttorney?: string;
  articlesOfIncorporation?: string;
  taxStatusCertificate?: string;
  role?: ClientRole[];
  // collaborators?: CollaboratorDataTable[];
  clientStatus?: ClientStatus;
}

export interface Contact {
  _id: string;
  email?: string;
  name?: string;
  phone?: string;
  surename?: string;
}

export interface CreateLegalEntityResponse {
  createLegalEntity: string;
}

export interface CreateLegalEntityVariables {
  data: CreateLegalEntityInput;
}

export interface UpdateLegalEntityResponse {
  updateLegalEntity: string;
}

export interface UpdateLegalEntityVariables {
  data: UpdateLegalEntityInput;
}

export interface DeleteLegalEntityResponse {
  deleteLegalEntity: string;
}

export interface DeleteLegalEntityVariables {
  id: string;
}

export interface AddCollaboratorToLegalEntityResponse {
  addCollaboratorToLegalEntity: string;
}

export interface AddCollaboratorToLegalEntityVariables {
  id: string;
  collaboratorId: string;
}

export interface RemoveCollaboratorFromLegalEntityResponse {
  removeCollaboratorFromLegalEntity: string;
}

export interface RemoveCollaboratorFromLegalEntityVariables {
  clientId: string;
  collaboratorId: string;
}

export interface GetLegalEntitiesResponse {
  getLegalEntities: {
    legalEntities: LegalEntity[];
    numberOfLegalEntities: number;
    numberOfPages: number;
  };
}
export interface GetLegalEntityVariables {
  getLegalEntityId: string;
}

export interface GetLegalEntitiesVariables {
  input: GetLegalEntitiesInput;
}

export interface GetLegalEntityResponse {
  getLegalEntity: LegalEntity;
}

export interface GetLegalEntityVariables {
  id: string;
}

export interface ChangeStatusLegalEntityResponse {
  changeStatusClient: string;
}

export interface ChangeStatusLegalEntityVariables {
  idClient: string;
  status: status;
}

export interface ChangeCollaboratorsLegalEntityResponse {
  ChangeStatusLegalEntity: string;
}

export interface ChangeCollaboratorsLegalEntityVariables {
  idClient: string;
  collaboratorId: string;
  newCollaboratorId: string;
}
