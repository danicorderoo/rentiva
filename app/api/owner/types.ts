/* ================== ENTITY ================== */
export interface Owner {
  id: string;
  name: string;
  email: string;
  phone?: string;
  status: string;
  createdAt: string;
}
export interface CoOwnersInput {
  firstName: string;
  lastName: string;
  documentNumber: string;
  percentage: number;
}

export interface BankDetails {
  bankName?: string | null;
  holder?: string | null;
  accountNumber?: string | null;
  CLABE?: string | null;
}

export interface OwnerAddressWrapper {
  address: OwnerAddress;
  territorialUnit?: string | null;
}

export interface OwnerAddress {
  city?: string | null;
  country?: string | null;
  state?: string | null;
  province?: string | null;
  zip?: string | null;
  neighbor?: string | null;
  interior?: string | null;
  number?: string | null;
  street?: string | null;
}

export interface OwnerBasicData {
  name?: string | null;
  surename?: string | null;
  email?: string | null;
  nationality?: string | null;
  localPhone?: string | null;
  phone?: string | null;
}

/* ================== QUERIES ================== */

export interface GetOwnersResponse {
  getOwners: Owner[];
}

export interface GetOwnersVariables {
  search?: string;
}

export interface GetOwnerByIdResponse {
  getOwnerById: Owner;
}

export interface GetOwnerByIdVariables {
  id: string;
}

export enum TypeOfProspect {
  FISICO = "FISICO",
  MORAL = "MORAL",
  OWNER = "OWNER",
  TENANT = "TENANT",
  GUARANTOR = "GUARANTOR",
  OBLIGATOR = "OBLIGATOR",
}

// Tipo de persona del propietario. Lo devuelve validatePublicFormToken y define
// qué formulario público se renderiza (físico vs moral).
export enum PersonType {
  FISICA = "FISICA",
  MORAL = "MORAL",
}

export interface PublicFormInput {
  email?: string | null;
  typeOfProspect: TypeOfProspect;
  personType?: PersonType | null;
}

export interface GetPublicFormUrlResponse {
  getPublicFormUrl: string;
}

export interface GetPublicFormUrlVariables {
  data: PublicFormInput;
}

export interface SendPublicFormResponse {
  sendPublicForm: string;
}

export interface SendPublicFormVariables {
  data: PublicFormInput;
}

/* ===== Validación del token del formulario público ===== */

export interface ValidatePublicFormTokenResult {
  typeOfProspect?: string | null;
  email?: string | null;
  clientId?: string | null;
  workspaceId: string;
  personType?: string | null;
}

export interface ValidatePublicFormTokenData {
  validatePublicFormToken: ValidatePublicFormTokenResult;
}

export interface ValidatePublicFormTokenVariables {
  token: string;
}

/* ================== MUTATIONS ================== */

export interface CreateOwnerInput {
  name: string;
  email: string;
  phone?: string;
}

export interface AsertaAddressInput {
  street: string;
  zipCode: string;
  exteriorNumber: string;
  interiorNumber?: string;
  neighborhood: string;
  municipality: string;
  state: string;
  currentSquareMeters: number;
}

export interface AsertaProspectInput {
  idAsertaCase?: string;
  name?: string;
  secondName?: string;
  lastName: string;
  secondLastName?: string;
  rfc?: string;
  email: string;
  birthDate?: string;
  curp?: string;
  occupation?: string;
  phone?: string;
  rent?: number;
  cardExpirationDate?: string;
  nue?: string;
  residenceType?: string;
  recidenceNumber?: string;
  nationality?: string;
  address?: AsertaAddressInput;
}

export interface FisicOwnerInputData {
  clientId?: string;
  isPublicForm?: boolean;
  data?: AsertaProspectInput;
  bankDetails?: BankDetails;
}

export interface FisicOwnerInput {
  owner: FisicOwnerInputData;
}

export interface OwnerResponse {
  owner: string;
  clientId: string;
  message: string;
}

export interface CreateFisicOwnerResponse {
  createFisicOwner: OwnerResponse;
}

export interface CreateFisicOwnerVariables {
  input: FisicOwnerInput;
}

export interface CreatePublicFisicOwnerResponse {
  createPublicFisicOwner: OwnerResponse;
}

export interface CreatePublicFisicOwnerVariables {
  input: FisicOwnerInput;
  workspaceId: string;
}

export interface CreateFisicOwnerVariables {
  input: {
    owner: FisicOwnerInputData;
  };
}

export interface CreateOwnerVariables {
  input: FisicOwnerInputData;
}

export interface UpdateOwnerResponse {
  updateOwner: Owner;
}

export interface UpdateOwnerVariables {
  id: string;
  input: Partial<CreateOwnerInput>;
}

export interface DeleteOwnerResponse {
  deleteOwner: boolean;
}

export interface DeleteOwnerVariables {
  id: string;
}

export interface ChangeOwnerStatusResponse {
  changeOwnerStatus: Owner;
}

export interface ChangeOwnerStatusVariables {
  id: string;
  status: string;
}

export interface OwnerMoralResponse {
  owner: string;
  clientId: string;
  message: string;
}

export interface BasicDataOwnerModal {
  name?: string;
  legalName?: string;
  email?: string;
  localPhone?: string;
  phone?: string;
}

export interface ProspectAddress {
  street: string;
  number: string;
  interior: string;
  zip: string;
  neighbor: string;
  territorialDivision: string;
  state: string;
  province: string;
  country: string;
  city: string;
}

export interface OwnerMoralInput {
  clientId: string;
  basicData: BasicDataOwnerModal;
  address: ProspectAddress;
  isCashPayment?: boolean;
  documents?: DocumentesRepresentative;
  representatives?: RepresentativeMoralOwner[];
  bankDetails?: BankData;
  pendingFormStep?: boolean;
}

export interface DocumentesRepresentative {
  representativeIdDocument?: string;
  articlesOfIncorporation?: string;
  powerOfAttorney?: string;
  rfcDocument?: string;
  solvencyProofs?: string[];
}

export interface RepresentativeMoralOwner {
  name?: string;
  surename?: string;
  rfc?: string;
  localPhone?: string;
  phone?: string;
}
export interface BankData {
  bankName?: string;
  holder?: string;
  accountNumber?: string;
  CLABE?: string;
}

export interface CreateMoralOwnerResponse {
  createMoralOwner: OwnerMoralResponse;
}

export interface CreateMoralOwnerVariables {
  input: OwnerMoralInput;
}

export interface CreatePublicMoralOwnerResponse {
  createPublicMoralOwner: OwnerMoralResponse;
}

export interface CreatePublicMoralOwnerVariables {
  input: OwnerMoralInput;
  workspaceId: string;
}
