// types.ts
export enum CollaboratorRol {
  ADVISER = "ADVISER",
  OWNER = "OWNER",
  MANAGER = "MANAGER",
}

export enum CollaboratorRolAdmin {
  ADMIN = "ADMIN",
  EXECUTIVE = "EXECUTIVE",
}

export type CollaboratorRolType = "ADVISER" | "OWNER" | "MANAGER";
export type ColaboratorStatusType = "ACTIVE" | "INACTIVE";

export enum CollaboratorStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export enum WorkspaceRol {
  REALSTATE = "REALSTATE",
  ADVISER = "ADVISER",
  OWNER = "OWNER",
  MANAGER = "MANAGER",
}

export interface Collaborator {
  _id: string;
  name: string;
  surename: string;
  email: string;
  phone: string;
  adviser: Adviser[];
  photo: string;
  status: "ACTIVE" | "INACTIVE";
  rol: "ADVISER" | "MANAGER";
  clients: Client[];
}

export interface Adviser {
  _id: string;
  name: string;
  surename: string | null;
  email: string;
  phone: string;
  photo: string;
  status: "ACTIVE" | "INACTIVE";
  rol: "ADVISER" | "MANAGER";
}

export interface Client {
  _id: string;
  name: string;
  surename: string | null;
  email: string;
  properties: Property[];
  numberOfProperties: number;
}

export interface Property {
  id: string;
  name: string;
  propertyReferences: string;
  address: Address;
  propertyPurpose: string; // Ej: "ARRENDADO"
  propertyType: string; // Ej: "BODEGA"
  ownerDeed: string | null;
  proofProperty: string | null;
  propertyDeed: string | null;
  marriageCertificate: string | null;
  proofAddress: string | null;
  direccionEscritura: string | null;
  propertyTaxReceipt: string | null;
  cancelacionHipoteca: string | null;
  area: number | null;
  operation: string | null;
  numDeed: string | null;
  seller: string | null;
  price: number | null;
  folioReal: boolean;
  folioRealOSeccion: string | null;
  owner: string;
  ownerType: "USER" | "COMPANY";
  createdAt: string | null;
  updatedAt: string | null;
  comments: string | null;
  electronicRecordClosureLetter: string | null;
}

export interface Address {
  street: string;
  number: string;
  interior: string | null;
  neighbor: string | null;
  zip: string;
  province: string;
  city: string;
  state: string;
  country: string;
}

export interface CollaboratorInput {
  name: string;
  surename: string;
  email: string;
  phone?: string;
  password: string;
  collaboratorRol: CollaboratorRolType;
}

export interface UpdateCollaboratorInput {
  name: string;
  surename: string;
  phone?: string;
  id?: string;
  _id?: string;
  collaboratorRol: CollaboratorRolType;
  collaboratorStatus: ColaboratorStatusType;
  photo: string;
}

export interface AddCollaboratorResponse {
  addCollaboratorToClient: string;
}

export interface AddCollaboratorVariables {
  addCollaboratorToClientId: string;
  collaboratorId: string;
}

export interface AddAdviserToCollaboratorInput {
  data: {
    collaboratorId: string;
    adviserId: string;
  };
}

export interface AddAdviserToCollaboratorResponse {
  addAdviserToCollaborator: string;
}

export interface AddCollaboratorToLegalEntityResponse {
  addCollaboratorToClient: string;
}

export interface AddCollaboratorToLegalEntityVariables {
  addCollaboratorToLegalEntityId: string;
  collaboratorId: string;
}

export interface CreateCollaboratorResponse {
  createCollaboratorByAdmin: string;
}

export interface CreateCollaboratorVariables {
  data: CollaboratorInput;
}

export interface AddCollaboratorToClientInput {
  data: CollaboratorInput;
}

export interface UpdateCollaboratorResponse {
  updateCollaborator: string;
}

export interface UpdateLogInCollaboratorInput {
  name?: string;
  surename?: string;
  email?: string;
  phone?: string;
  photo?: string;
  collaboratorRol?: CollaboratorRolType;
  collaboratorStatus?: ColaboratorStatusType;
  address?: Address;
}

export interface UpdateCollaboratorVariables {
  data: UpdateLogInCollaboratorInput;
}

export interface UpdateLogInCollaboratorResponse {
  updateLogInCollaborator: string;
}

export interface UpdateLogInCollaboratorVariables {
  data: UpdateLogInCollaboratorInput;
}

export interface GetCollaboratorsResponse {
  getCollaborators: {
    collaborators: Collaborator[];
    totalPages: number;
    gerentesCount: number;
    asesoresCount: number;
  };
}

export enum StatusEnum {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export enum PersonFilterEnum {
  FISIC = "personaFisica",
  LEGAL = "personaMoral",
}

export enum RolEnum {
  ADVISER = "ADVISER",
  MANAGER = "MANAGER",
  OTHER_ROLE = "OTHER_ROLE",
}

// User details
export interface User {
  _id: string;
  name: string;
  surename: string;
  email: string;
  phone: string | null; // Phone can be a string or null based on your example
}

// Workspace details for a collaborator
export interface Workspace {
  rol: "ADVISER" | "MANAGER" | "OTHER_ROLE"; // Add other possible roles if applicable
  status: "ACTIVE" | "INACTIVE" | "PENDING"; // Add other possible statuses if applicable
}

// Represents a single collaborator entry
export interface CollaboratorUser {
  user: User;
  workspace: Workspace;
}

// The full data structure returned by the getCollaborators query
export interface GetCollaboratorsResponse {
  data: {
    getCollaborators: CollaboratorUser[];
  };
}

/* ================================
   QUERY VARIABLES
================================ */

export interface GetCollaboratorsVariables {
  input: CollaboratorPageInput;
}

export interface CollaboratorPageInput {
  page: number;
  limit: number;
  query?: string;
  rol?: RolEnum;
  collaboratorStatus?: CollaboratorStatus;
  filters?: CollaboratorFiltersInput;
  sortByAdvisers?: SortByAdvisers;
}

export type SortByAdvisers = "HIGHEST_NUMBER" | "LOWEST_NUMBER";

export type AccountStatusFilter =
  | "CONNECTED"
  | "DISCONNECTED"
  | "PENDING_INVITATION"
  | "DEACTIVATED";

export type RegistrationDateFilter =
  | "TODAY"
  | "LAST_7_DAYS"
  | "LAST_30_DAYS"
  | "LAST_90_DAYS"
  | "CURRENT_MONTH";

export type LastActivityFilter =
  | "CONNECTED"
  | "DISCONNECTED"
  | "NO_ACTIVITY_30_DAYS"
  | "PENDING_INVITATION";

/* ================================
   FILTER INPUTS
================================ */

export interface CollaboratorFiltersInput {
  accountStatus?: AccountStatusFilter[];
  registrationDate?: RegistrationDateFilter[];
  lastActivity?: LastActivityFilter[];
  managers?: string[];
  clientsCountRange?: NumberRangeInput;
  advisersCountRange?: NumberRangeInput;
}

export interface NumberRangeInput {
  min?: number;
  max?: number;
}

export interface CollaboratorsWithPagination {
  collaborators: CollaboratorDataTable[];
  totalPages: number;
  gerentesCount: number;
  asesoresCount: number;
}

/* ================================
   MAIN ENTITIES
================================ */

export interface CollaboratorDataTable {
  _id: string;
  name: string;
  surename: string;
  email: string;
  phone?: string | null;
  photo?: string | null;
  status: CollaboratorStatus;
  rol: CollaboratorRol;
  adviser: Adviser[];
  clients?: ClientsByCollaborator[];
}

/* ================================
   CLIENT UNION
================================ */

export type ClientsByCollaborator =
  | ClientByCollaborator
  | LegalEntityByCollaborator;

export interface ClientByCollaborator {
  __typename: "ClientByCollaborator";
  _id: string;
  name: string;
  surename?: string | null;
  email: string;
  numberOfProperties?: number;
}

export interface LegalEntityByCollaborator {
  __typename: "LegalEntityByCollaborator";
  _id: string;
  name: string;
  email: string;
  phone?: string | null;
  numberOfProperties?: number;
}

// Optional: Type for the variables passed to the query
export interface GetCollaboratorsQueryVariables {
  input: CollaboratorPageInput;
}

export type GetCollaboratorByIdResponse = {
  getCollaboratorById: Collaborator;
};

export type GetCollaboratorByIdVariables = {
  getCollaboratorByIdId: string;
};
