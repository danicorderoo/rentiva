/* =========================
   SHARED ENUMS (Prospect)
========================= */

export enum ClientMaritalStatus {
  SINGLE = "SINGLE",
  MARRIED = "MARRIED",
  DIVORCED = "DIVORCED",
  SEPARATED = "SEPARATED",
  WIDOWED = "WIDOWED",
}

/* =========================
   SHARED BASE TYPES
========================= */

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
  proofAddress?: string;
  immigrationDocument?: string;
}

export interface AddressInput {
  zip?: string;
  territorialDivision?: string;
  street?: string;
  state?: string;
  province?: string;
  number?: string;
  neighbor?: string;
  interior?: string;
  country?: string;
  city?: string;
}

export interface ProspectAddress extends AddressInput {}

/* =========================
   SPOUSE
========================= */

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

export interface Spouse extends SpouseInput {}

/* =========================
   WORK DATA
========================= */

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

/* =========================
   REFERENCES
========================= */

export interface FisicReferencesInput {
  name: string;
  yearsKnown?: number;
  phone: string;
  relation?: string;
}

export interface LastOwnerInput {
  name?: string;
  phone?: string;
  timeOfRentInActualProperty?: string;
}

export interface MoralReferencesInput {
  companyName?: string;
  contactName?: string;
  phone?: string;
  email?: string;
  relationship?: string;
}

/* =========================
   MORAL SHARED
========================= */

export interface MoralProspectBasicData {
  legalName?: string;
  commercialName?: string;
  rfc?: string;
  constitutionDate?: string;
  giro?: string;
}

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

/* =========================
   INPUTS – OBLIGADO SOLIDARIO
========================= */

export interface ObligadoSolidarioDataInput {
  clientId?: string;
  basicData?: BasicData;
  numberOfOccupants?: number;
  numberOfAdults?: number;
  maritalStatus?: ClientMaritalStatus;
  spouse?: SpouseInput;
  rfcWithKey?: string;
  workData?: WorkDataInput;
  references?: FisicReferencesInput[];
  lastOwner?: LastOwnerInput;
}

export interface ObligadoSolidarioInput {
  transactionId: string;
  prospectId: string;
  obligadoSolidarioData?: ObligadoSolidarioDataInput[];
}

/* =========================
   INPUTS – MORAL OBLIGADO
========================= */

export interface MoralObligadoSolidarioDataInput {
  clientId?: string;
  basicData?: MoralProspectBasicData;
  primaryContact?: PrimaryContact;
  address?: ProspectAddress;
  representatives?: LegalRepresentative[];
  documents?: MoralDocuments;
  references?: MoralReferencesInput[];
}

export interface MoralObligadoSolidarioInput {
  transactionId: string;
  prospectId: string;
  obligadoSolidarioData?: MoralObligadoSolidarioDataInput[];
}

/* =========================
   UPDATE INPUTS
========================= */

export interface UpdateFisicObligadoSolidarioInput {
  id: string;
  basicData?: BasicData;
  numberOfOccupants?: number;
  numberOfAdults?: number;
  maritalStatus?: ClientMaritalStatus;
  spouse?: SpouseInput;
  rfcWithKey?: string;
  workData?: WorkDataInput;
  references?: FisicReferencesInput[];
  lastOwner?: LastOwnerInput;
}

export interface UpdateMoralObligadoSolidarioInput {
  id: string;
  basicData?: MoralProspectBasicData;
  primaryContact?: PrimaryContact;
  address?: ProspectAddress;
  representatives?: LegalRepresentative[];
  documents?: MoralDocuments;
  references?: MoralReferencesInput[];
}

/* =========================
   ENTITIES (QUERY)
========================= */

export interface FisicProspect {
  _id: string;
  name?: string;
  surename?: string;
  email?: string;
}

export interface MoralProspect {
  _id: string;
  legalName?: string;
}

export type ObligadoEntity = FisicProspect | MoralProspect;

/* =========================
   OBLIGADO SOLIDARIO DATA
========================= */

export interface ObligadoSolidarioData {
  _id: string;
  missingFields?: string[];
  obligadoSolidarioType?: string;
  isCompletedInformation: boolean;
  obligadoSolidario?: ObligadoEntity;
}

/* =========================
   MUTATION VARIABLES
========================= */

export interface AddFisicObligadoSolidarioVariables {
  data: ObligadoSolidarioInput;
}

export interface AddPublicFisicObligadoSolidarioVariables {
  data: ObligadoSolidarioInput;
  workspaceId: string;
}

export interface AddMoralObligadoSolidarioVariables {
  data: MoralObligadoSolidarioInput;
}

export interface AddPublicMoralObligadoSolidarioVariables {
  data: MoralObligadoSolidarioInput;
  workspaceId: string;
}

export interface UpdateFisicObligadoSolidarioVariables {
  data: UpdateFisicObligadoSolidarioInput;
}

export interface UpdateMoralObligadoSolidarioVariables {
  data: UpdateMoralObligadoSolidarioInput;
}

export interface DeleteObligadoSolidarioVariables {
  id: string;
}
