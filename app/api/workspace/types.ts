// types.ts
export enum WorkspaceRol {
  REALSTATE = "REALSTATE",
  ADVISER = "INDEPENDENT_ADVISER",
  OWNER = "INDEPENDENT_OWNER",
}

export interface AddressInput {
  country?: string;
  state: string;
  city?: string;
  province: string;
  zip?: string;
  neighbor: string;
  interior: string;
  number: string;
  street?: string;
}

export interface DataBankInput {
  CLABE: string;
  bankName: string;
  beneficiary: string;
  invoice: string;
}

export interface User {
  _id: string;
  name: string;
  surename: string;
  email: string;
  phone?: string;
}

export interface WorkspaceResponse {
  workspace: Workspace;
  collaborator: User;
  message?: string;
  workspaceId?: string;
}

interface AddressStreet {
  street: string | null;
  number: string | null;
  interior: string | null;
  neighbor: string | null;
  zip: string | null;
  province: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
}

interface WorkspaceAddress {
  name: string;
  propertyReferences: string | null;
  street: string | null;
  number: string | null;
  interior: string | null;
  neighbor: string | null;
  zip: string | null;
  province: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  propertyPurpose: string;
  ownerDeed: string | null;
  proofProperty: string | null;
  propertyDeed: string | null;
  proofAddress: string | null;
  direccionEscritura: string | null;
  cancelacionHipoteca: string | null;
  area: string | null;
  operation: string | null;
  numDeed: string | null;
  seller: string | null;
  price: string | null;
  folioReal: boolean; // Cambiado a boolean
  folioRealOSeccion: string | null;
  owner: string;
  ownerType: string;
  createdAt: string | null;
  updatedAt: string | null;
}

interface WorkspaceDataBank {
  CLABE: string;
  bankName: string;
  beneficiary: string;
  invoice: string;
}

export interface Workspace {
  _id: string;
  name: string;
  email: string;
  phone: string | null;
  logo: string | null;
  workspaceRol: string;
  address: WorkspaceAddress;
  bank: WorkspaceDataBank;
}

// Tipo para la respuesta completa
export interface GetWorkspaceResponse {
  getWorkspace: Workspace;
}

export interface WorkspaceInput {
  name: string;
  workspaceRol: WorkspaceRol;
}

export interface UpdateWorkspaceInput {
  name: string;
  email: string;
  phone?: string;
  address?: AddressInput;
  dataBank?: DataBankInput;
  logo?: string;
}

export interface FindWorkspaceResponse {
  findWorkspace: Workspace;
}

export interface FindWorkspaceVariables {
  query: string;
}

export interface CreateWorkspaceResponse {
  createWorkspace: Pick<WorkspaceResponse, "message" | "workspaceId">;
}

export interface CreateWorkspaceVariables {
  data: WorkspaceInput;
}

export interface UpdateWorkspaceResponse {
  updateWorkspace: string;
}

export interface UpdateWorkspaceVariables {
  data: UpdateWorkspaceInput;
}
