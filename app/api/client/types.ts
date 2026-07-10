import { BankData } from "../owner/types";

export enum ClientRole {
  OWNER = "OWNER",
  TENANT = "TENANT",
  LANDLORD = "LANDLORD",
  JOINT_OBLIGOR = "JOINT_OBLIGOR",
  GUARANTOR = "GUARANTOR",
}

export type ClientRoleType =
  | "OWNER"
  | "TENANT"
  | "LANDLORD"
  | "JOINT_OBLIGOR"
  | "GUARANTOR";

export interface Address {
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

export type status = "ACTIVE" | "DELETED" | "ARCHIVED";
export type clientRole = "OWNER" | "TENANT" | "LANDLORD";

export interface Collaborator {
  _id: string;
  name: string;
  surename: string;
  email: string;
  phone: string;
  adviser: Adviser;
  photo: string;
  status: status;
  rol: clientRole;
}

export type ClientStatus = "ACTIVE" | "ARCHIVED";

export type ClientMaritalStatus =
  | "SINGLE"
  | "MARRIED"
  | "DIVORCED"
  | "WIDOWED"
  | "DOMESTIC_PARTNERSHIP";

export interface Client {
  id: string;
  name: string;
  surename: string;
  email: string;
  phone?: string | null;
  localPhone?: string | null;
  birthday?: string | null;
  nationality?: string | null;
  age?: number | null;
  readerCredential?: string | null;
  proofAddress?: string | null;
  maritalStatus?: ClientMaritalStatus | null;
  rfc?: string | null;
  note?: string | null;
  role?: ClientRole[];
  clientStatus?: ClientStatus;
  numberOfProperties?: number;
  collaborators?: Collaborator[];
  address?: Address | null;
}

export interface AddressInput {
  street?: string;
  number?: string;
  city?: string;
  province?: string;
  country?: string;
  zip?: string;
  neighbor?: string;
  interior?: string;
  state?: string;
  territorialUnit?: string;
  district?: string;
}

export interface BankInput {
  accountHolder?: string;
  CLABE?: string;
  accountNumber?: string;
  bankName?: string;
  isCashPayment?: boolean;
}

export enum MaritalStatus {
  SINGLE = "SINGLE",
  MARRIED = "MARRIED",
  DIVORCED = "DIVORCED",
  WIDOWED = "WIDOWED",
  DOMESTIC_PARTNERSHIP = "DOMESTIC_PARTNERSHIP",
  SEPARATED = "SEPARATED",
}

export interface CreateClientInput {
  id?: string;
  name?: string;
  surename?: string;
  email?: string;
  phone?: string;
  address?: AddressInput;
  note?: string;
  birthday?: string;
  readerCredential?: string;
  proofAddress?: string;
  role?: ClientRoleType[];
  nationality?: string;
  localPhone?: string;
  bank?: BankInput;
  incorporationDeed?: string;
  notarizedPowerOfAttorney?: string;
  taxStatusCertificate?: string;
  maritalStatus?: MaritalStatus;
}

export interface UpdateClientInput {
  id: string;
  name?: string | null;
  surename?: string | null;
  email?: string | null;
  phone?: string | null;
  localPhone?: string | null;
  address?: AddressInput | null;
  note?: string | null;
  birthday?: string | null;
  readerCredential?: string | null;
  proofAddress?: string | null;
  role?: ClientRole[] | null;
  incorporationDeed?: string | null;
  notarizedPowerOfAttorney?: string | null;
  taxStatusCertificate?: string | null;
  maritalStatus?: string | null;
  nationality?: string | null;
  age?: number | null;
  bank: BankData;
}

export interface GetFisicClientsByWorkspaceIdVariables {
  page: number;
  limit: number;
  query?: string;
  status?: "ACTIVE" | "ARCHIVED";
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  filters?: {
    roles?: ("OWNER" | "TENANT" | "GUARANTOR" | "JOINT_OBLIGOR" | "NO_ROLE")[];
    nationality?: "MEXICAN" | "FOREIGN";
    verification?: {
      emailVerified?: boolean;
      phoneVerified?: boolean;
    };
    responsibleAccount?: (
      | "REAL_ESTATE_AGENCY"
      | "INDEPENDENT_ADVISER"
      | "OWNER"
    )[];
    collaborators?: string[];
    formStatus?: ("NOT_SENT" | "SENT" | "COMPLETED" | "EXPIRED")[];
    completionPercentage?: (
      | "RANGE_0_25"
      | "RANGE_26_50"
      | "RANGE_51_75"
      | "RANGE_76_100"
    )[];
    operationStatus?: ("CURRENT" | "INVESTIGATION" | "TO_RENEW")[];
    location?: {
      state?: string;
      district?: string;
      neighborhood?: string;
      postalCode?: string;
    };
    creationDateRange?: {
      start?: string; // DateTime
      end?: string; // DateTime
    };
  };
}

export interface GetFisicClientsResponse {
  getFisicClientsByWorkspaceId: {
    clients: Client[];
    numberOfClients: number;
    numberOfPages: number;
  };
}

export interface GetFisicClientsVariables {
  input: GetFisicClientsByWorkspaceIdVariables;
}

export interface SearchClient {
  id: string;
  name: string | null;
  surename: string | null;
  email: string | null;
  phone: string | null;
  localPhone: string | null;
  birthday: string | null;

  readerCredential: string | null;

  address: {
    street: string | null;
    number: string | null;
    interior: string | null;
    neighbor: string | null;
    zip: string | null;
    province: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
  } | null;

  proofAddress: string | null;
  maritalStatus: string | null;
  rfc: string | null;
  note: string | null;
  role: string | null;
  clientStatus: string | null;
  numberOfProperties: number | null;
}

export interface SearchClientResponse {
  searchClient: {
    message: string | null;
    id: string;
    client: SearchClient;
  };
}

export interface SearchClientVariables {
  query: string;
  resManyClients: boolean;
}

export interface GetClientByIdResponse {
  getClientById: Client;
}

export interface GetClientByIdVariables {
  getClientByIdId: string;
}

export interface CreateClientVariables {
  data: CreateClientInput;
}

export interface CreateClientResponse {
  createClient: string;
}

export interface UpdateClientResponse {
  updateClient: string;
}

export interface UpdateClientVariables {
  data: UpdateClientInput;
}

export interface DeleteClientResponse {
  deleteClientById: string;
}

export interface DeleteClientVariables {
  id: string;
}

export interface AddCollaboratorResponse {
  addCollaboratorToClient: string;
}

export interface AddCollaboratorVariables {
  id: string;
  collaboratorId: string;
}

export interface RemoveCollaboratorResponse {
  removeCollaboratorFromClient: string;
}

export interface RemoveCollaboratorVariables {
  clientId: string;
  collaboratorId: string;
}
export interface ChangeStatusClientResponse {
  changeStatusClient: string;
}

export interface ChangeStatusClientVariables {
  idClient: string;
  status: status;
}

export interface ChangeCollaboratorsClientResponse {
  changeStatusClient: string;
}

export interface ChangeCollaboratorsClientVariables {
  idClient: string;
  collaboratorId: string;
  newCollaboratorId: string;
}

export interface getCurrentLoginUser {
  _id: string;
  email: string;
  uid: string;
  phone: string;
  photo: string;
  name: string;
  surename: string;
  rol: string;
  address: {
    id: string;

    street: string | null;
    number: string | null;
    interior: string | null;
    neighbor: string | null;
    zip: string | null;
    province: string | null;
    city: string | null;
    state: string | null;
    country: string | null;
  };
  collaborators: CollaboratorDataTable[];
}

export type GetCurrentLoginUserResponse = {
  getCurrentLoginUser: getCurrentLoginUser;
};

export enum CollaboratorStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

export enum CollaboratorRol {
  MANAGER = "MANAGER",
  ADVISER = "ADVISER",
}

export interface Adviser {
  _id?: string | null;
  name?: string | null;
  surename?: string | null;
  email?: string | null;
  phone?: string | null;
  photo?: string | null;
  status?: CollaboratorStatus | null;
  rol?: CollaboratorRol | null;
}

export interface CollaboratorDataTable {
  _id: string;
  /** Nombre del colaborador */
  name: string;
  surename: string;
  email: string;
  phone?: string | null;
  adviser?: Adviser[] | null;
  photo?: string | null;
  status: CollaboratorStatus;
  rol: CollaboratorRol;
}
