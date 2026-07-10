/* =========================
   ENUMS (compartidos con Prospect)
========================= */

export enum ClientMaritalStatus {
  SINGLE = "SINGLE",
  MARRIED = "MARRIED",
  DIVORCED = "DIVORCED",
  SEPARATED = "SEPARATED",
  WIDOWED = "WIDOWED",
}

export enum PropertyGuaranteeStatus {
  OWN = "OWN",
  MORTGAGED = "MORTGAGED",
  RENTED = "RENTED",
}

export enum PropertyTypeEnum {
  HOUSE = "HOUSE",
  APARTMENT = "APARTMENT",
  LAND = "LAND",
  COMMERCIAL = "COMMERCIAL",
}

/* =========================
   BASE TYPES (Prospect shared)
========================= */

export interface BasicData {
  name?: string;
  surename?: string;
  email?: string;
  nationality?: string;
  localPhone?: string;
  phone?: string;
  cellPhone?: string;
  rfc?: string;
  typeOfId?: string;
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
   REFERENCES
========================= */

export interface FisicReferencesInput {
  name: string;
  yearsKnown?: number;
  phone: string;
  relation?: string;
}

export interface MoralReferencesInput {
  name?: string;
  legalName?: string;
  phone?: string;
  timeOfRelation?: string;
  relationshipToApplicant?: string;
}

/* =========================
   WORK DATA
========================= */

export interface WorkDataGuarantor {
  companyName?: string;
  companyPhone?: string;
  occupation?: string;
  department?: string;
  position?: string;
  antiquity?: string;
}

/* =========================
   GUARANTEE PROPERTY
========================= */

export interface GuaranteeProperty {
  propertyId?: string;
  address?: AddressInput;
  propertyGuaranteeStatus?: PropertyGuaranteeStatus;
  propertyType?: PropertyTypeEnum;
  propertyDeed?: string;
  predialReceipt?: string;
}

/* =========================
   MORAL GUARANTOR
========================= */

export interface MoralGuarantorDocuments {
  representativeIdDocument?: string;
  articlesOfIncorporation?: string;
  powerOfAttorney?: string;
  rfcDocument?: string;
  solvencyProofs?: string[];
  proofAddress?: string;
  propertyDeedDocument?: string;
  propertyTaxCertificate?: string;
}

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

export interface MoralProspectGuarantorInput {
  idGuarantor?: string;
  idProspect?: string;
  transactionId: string;
  basicData?: MoralProspectBasicData;
  primaryContact?: PrimaryContact;
  address?: ProspectAddress;
  representatives?: LegalRepresentative[];
  references?: MoralReferencesInput[];
  documents?: MoralGuarantorDocuments;
  guaranteeProperty?: GuaranteeProperty;
}

/* =========================
   FISIC GUARANTOR INPUTS
========================= */

export interface FiadorInput {
  guarantorId?: string;
  idTransaction: string;
  idProspect: string;
  basicData?: BasicData;
  maritalStatus?: ClientMaritalStatus;
  spouse?: SpouseInput;
  workData?: WorkDataGuarantor;
  address?: ProspectAddress;
  guaranteeProperty?: GuaranteeProperty;
  references?: FisicReferencesInput[];
  relationshipToApplicant?: string;
}

export interface UpdateGuarantorInput {
  id: string;
  basicData?: BasicData;
  numberOfOccupants?: number;
  numberOfAdults?: number;
  spouse?: SpouseInput;
  rfcWithKey?: string;
  workData?: WorkDataGuarantor;
  references?: FisicReferencesInput[];
  relationshipToApplicant?: string;
  address?: AddressInput;
}

/* =========================
   ENTITIES (QUERY)
========================= */

export interface FisicGuarantor {
  _id: string;
  isSolidary?: boolean;
  name?: string;
  surename?: string;
  email?: string;
  nationality?: string;
  localPhone?: string;
  cellPhone?: string;
  rfc?: string;
  typeOfId?: string;
  spouse?: Spouse;
  maritalStatus?: ClientMaritalStatus;
  address?: AddressInput;
}

export interface MoralProspect {
  _id: string;
  legalName?: string;
}

/* =========================
   GUARANTOR DATA
========================= */

export type GuarantorEntity = FisicGuarantor | MoralProspect;

export interface GuaranteedProperty {
  propertyId?: string;
  address?: AddressInput;
  propertyGuaranteeStatus?: PropertyGuaranteeStatus;
  propertyType?: PropertyTypeEnum;
}

export interface GuarantorData {
  _id: string;
  missingFields?: string[];
  prospectGuarantorType?: string;
  isCompletedInformation: boolean;
  prospectGuarantor?: GuarantorEntity;
  propiedad?: GuaranteedProperty;
}

/* =========================
   MUTATION RESPONSES
========================= */

export interface CreateGuarantorResponse {
  message?: string;
  id?: string;
}

/* =========================
   MUTATION VARIABLES
========================= */

export interface AddFisicGuarantorVariables {
  data: FiadorInput;
}

export interface AddPublicFisicGuarantorVariables {
  data: FiadorInput;
  workspaceId: string;
}

export interface UpdateGuarantorVariables {
  data: UpdateGuarantorInput;
}

export interface AddMoralGuarantorVariables {
  data: MoralProspectGuarantorInput;
}

export interface AddPublicMoralGuarantorVariables {
  data: MoralProspectGuarantorInput;
  workspaceId: string;
}

export interface DeleteGuarantorVariables {
  idProspect: string;
}
