import { GuarantorData } from "../guarantor/types";
import { ObligadoSolidarioData } from "../obligadoSolidario/types";

/* =====================================================
   ENUMS
===================================================== */

export type TypeClient = "FISIC" | "MORAL";

export type ProspectType = "Client" | "Company";

export type ClientMaritalStatus =
  | "SINGLE"
  | "MARRIED"
  | "DIVORCED"
  | "SEPARATED"
  | "WIDOWED";

export type OperationState = "DELETED" | "ACTIVE";

/* =====================================================
   COMMON TYPES
===================================================== */

export interface IncomeStatements {
  title?: string | null;
  url?: string | null;
}

export interface WorkData {
  occupation?: string | null;
  position?: string | null;
  companyName?: string | null;
  companyPhone?: string | null;
  jobSeniority?: string | null;
  monthlyIncome?: number | null;
  incomeStatements?: IncomeStatements[] | null;
}

export interface WorkDataSpouse {
  companyPhone?: string | null;
  occupancy?: string | null;
}

export interface Spouse {
  name?: string | null;
  surename?: string | null;
  email?: string | null;
  marriageCertificate?: string | null;
  workData?: WorkDataSpouse | null;
  rfc?: string | null;
  cellPhone?: string | null;
}

export interface FisicReferences {
  name?: string | null;
  yearsKnown?: number | null;
  phone?: string | null;
  relation?: string | null;
}

/* =====================================================
   INPUT TYPES
===================================================== */

export interface IncomeStatementsInput {
  title?: string;
  url?: string;
}

export interface WorkDataInput {
  occupation?: string;
  position?: string;
  companyName?: string;
  companyPhone?: string;
  jobSeniority?: string;
  monthlyIncome?: number;
  incomeStatements?: IncomeStatementsInput[];
  antiquity?: string;
}

export interface WorkDataSpouseInput {
  companyPhone?: string;
  occupancy?: string;
}

export interface SpouseInput {
  name?: string;
  surename?: string;
  email?: string;
  marriageCertificate?: string;
  workData?: WorkDataSpouseInput;
  rfc?: string;
  cellPhone?: string;
}

export interface FisicReferencesInput {
  name: string;
  yearsKnown: number;
  phone: string;
  relation: string;
}

export interface BasicData {
  name?: string;
  surename?: string;
  email?: string;
  nationality?: string;
  localPhone?: string;
  phone?: string;
  rfc?: string;
  typeOfId?: string;
  readerCredential?: string;
  immigrationDocument?: string;
  proofAddress?: string;
  maritalStatus?: ClientMaritalStatus;
}

export type BasicDataInput = BasicData;

export interface LastOwnerInput {
  name?: string;
  phone?: string;
  timeOfRentInActualProperty?: string;
}

export interface UpdateProspectInput {
  id: string;
  basicData?: BasicData;
  numberOfOccupants?: number;
  numberOfAdults?: number;
  spouse?: SpouseInput;
  rfcWithKey?: string;
  workData?: WorkDataInput;
  references?: FisicReferencesInput[];
  relationshipToApplicant?: string;
  lastOwner?: LastOwnerInput;
  maritalStatus?: ClientMaritalStatus;
  kinship?: string;
}

export interface UpdateMoralProspectInput {
  /** ID del prospecto a actualizar */
  idProspect: string;
  /** ID de la transacción */
  transactionId: string;
  basicData?: MoralProspectBasicData;
  primaryContact?: PrimaryContact;
  address?: ProspectAddress;
  representatives?: LegalRepresentative[];
  documents?: MoralDocuments;
  references?: MoralReferencesInput[];
}

export interface FisicProspectInput {
  idProspect?: string;
  basicData?: BasicData;
  numberOfOccupants?: number;
  numberOfAdults?: number;
  workData?: WorkDataInput;
  relationshipToApplicant?: string;
  kinship?: string;
  lastOwner?: LastOwnerInput;
  spouse?: SpouseInput;
  references?: FisicReferencesInput[];
  transactionId: string;
  maritalStatus?: ClientMaritalStatus;
}

export interface AddSolidaryAndGuarantorInput {
  typeClient?: TypeClient;
  idProspect: string;
  guarantors?: string[];
}

export interface RequestClientAccessFromWorkspaceInput {
  clientId: string;
  typeClient: TypeClient;
}

export interface ResponseClientAccessFromWorkspaceInput {
  token: string;
  decision: boolean;
}

/* =====================================================
   QUERY VARIABLES
===================================================== */

export interface GetProspectsVariables {
  transactionId?: string;
}

/* =====================================================
   MUTATION VARIABLES
===================================================== */

export interface CreateFisicProspectVariables {
  data: FisicProspectInput;
}

export interface CreatePublicFisicProspectVariables {
  data: FisicProspectInput;
  workspaceId: string;
}

export interface CreatePublicFisicProspectResponse {
  createPublicFisicProspect: {
    message?: string;
    id?: string;
  };
}

export interface UpdateProspectVariables {
  data: UpdateProspectInput;
}

export interface UpdateMoralProspectVariables {
  data: UpdateMoralProspectInput;
}

export interface AddSolidaryAndGuarantorVariables {
  data: AddSolidaryAndGuarantorInput;
}

export interface RequestClientAccessVariables {
  data: RequestClientAccessFromWorkspaceInput;
}

export interface ResponseClientAccessVariables {
  data: ResponseClientAccessFromWorkspaceInput;
}

export interface DeleteProspectVariables {
  prospectId: string;
}

/* =====================================================
   RESPONSE TYPES
===================================================== */

export interface CreateProspectResponse {
  message?: string | null;
  id?: string | null;
}

/* =====================================================
   PROSPECT ENTITY TYPES
===================================================== */

/* =====================================================
   UNION
===================================================== */

export type ProspectEntity = FisicProspect; // MoralProspect no definido en este schema

/* =====================================================
   MAIN RESPONSE TYPE
===================================================== */

/* =====================================================
   QUERY RESPONSES
===================================================== */

export interface GetProspectsResponse {
  getProspects: ProspectData[];
}

export interface GetProspectResponse {
  getProspect: ProspectData;
}

/* =========================
   deleteProspect
========================= */

export interface DeleteProspectVariables {
  prospectId: string;
}

export interface DeleteProspectResponse {
  deleteProspect: string; // normalmente mensaje tipo "ok" o similar
}

/* =========================
   getProspect
========================= */

export interface GetProspectVariables {
  idProspect: string;
}

export interface GetProspectResponse {
  getProspect: ProspectData;
}

/* =========================
   createMoralProspectMutation
========================= */

export interface CreateMoralProspectVariables {
  data: MoralProspectInput;
}

export interface CreateMoralProspectResponse {
  createMoralProspect: {
    message?: string;
    id?: string;
  };
}

export interface CreatePublicMoralProspectVariables {
  data: MoralProspectInput;
  workspaceId: string;
}

export interface CreatePublicMoralProspectResponse {
  createPublicMoralProspect: {
    message?: string;
    id?: string;
  };
}

/* =========================
   MODELOS COMPARTIDOS
========================= */

export interface ProspectData {
  _id: string;
  transaction: string;
  editable: boolean;
  prospectType: "Client" | "Company";
  missingFields?: string[];
  isCompletedInformation: boolean;
  operationState?: "DELETED" | "ACTIVE";
  guarantor?: GuarantorData;
  obligadosSolidarios?: ObligadoSolidarioData[];
  prospect: FisicProspect | MoralProspect;
}

/* ===== Prospectos ===== */

export interface FisicProspect {
  _id: string;
  name?: string;
  surename?: string;
  email?: string;
  phone?: string;
  localPhone?: string;
  birthday?: string;
  age?: number;
  readerCredential?: string;
  proofAddress?: string;
  maritalStatus?: ClientMaritalStatus;
  numberOfOccupants?: number;
  numberOfAdults?: number;
  kinship?: string;
  relationshipToApplicant?: string;
  workData?: WorkData;
  spouse?: Spouse;
  references?: FisicReference[];
}

export interface MoralProspect {
  _id: string;
  legalName: string;
  rfc?: string;
  address?: Address;
  primaryContact?: PrimaryContact;
  representatives?: LegalRepresentative[];
  documents?: MoralDocuments;
  references?: MoralReference[];
}

/* ===== Inputs ===== */

export interface MoralProspectInput {
  idProspect?: string;
  basicData?: MoralProspectBasicData;
  primaryContact?: PrimaryContact;
  address?: AddressInput;
  representatives?: LegalRepresentativeInput[];
  documents?: MoralDocumentsInput;
  references?: MoralReferenceInput[];
  transactionId: string;
}

/* ===== Básicos ===== */

export interface FisicReference {
  name: string;
  yearsKnown: number;
  phone: string;
  relation: string;
}

export interface IncomeStatement {
  title?: string;
  url?: string;
}

/* ===== Enums ===== */

/* ===== Stubs (si ya los tienes tipados puedes borrarlos) ===== */

export interface Address {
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

export interface ProspectAddress extends AddressInput {}

export interface PrimaryContact {
  name?: string;
  surename?: string;
  email?: string;
  phone?: string;
  position?: string;
}

export interface LegalRepresentative {
  name?: string;
  surename?: string;
  rfc?: string;
  email?: string;
  phone?: string;
  position?: string;
  nationality?: string;
  localPhone?: string;
  cellPhone?: string;
}

export interface LegalRepresentativeInput {
  name?: string;
  surename?: string;
  rfc?: string;
  email?: string;
  phone?: string;
  position?: string;
  nationality?: string;
  localPhone?: string;
  cellPhone?: string;
}

export interface MoralDocuments {
  representativeIdDocument?: string;
  articlesOfIncorporation?: string;
  powerOfAttorney?: string;
  rfcDocument?: string;
  solvencyProofs?: string[];
  proofAddress?: string;
  propertyDeedDocument?: string;
  propertyTaxCertificate?: string;
}

export interface MoralDocumentsInput {
  representativeIdDocument?: string;
  articlesOfIncorporation?: string;
  powerOfAttorney?: string;
  rfcDocument?: string;
  solvencyProofs?: string[];
  proofAddress?: string;
  propertyDeedDocument?: string;
  propertyTaxCertificate?: string;
}

export interface MoralReference {
  name?: string;
  phone?: string;
  relation?: string;
}

export interface MoralReferenceInput {
  name?: string;
  phone?: string;
  relation?: string;
  companyName?: string;
  contactName?: string;
  email?: string;
  relationship?: string;
}

export interface MoralReferencesInput {
  companyName?: string;
  contactName?: string;
  phone?: string;
  email?: string;
  relationship?: string;
}

export interface MoralProspectBasicData {
  name?: string;
  legalName?: string;
  commercialName?: string;
  rfc?: string;
  constitutionDate?: string;
  giro?: string;
  businessActivity?: string;
  webPage?: string;
  email?: string;
  phone?: string;
}
