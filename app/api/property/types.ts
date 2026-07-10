// types.ts
// --- ENUMS ---
export enum PropertyRolPurpose {
  ARRENDADO = "RENTAL",
  GARANTIA = "GARANTIA",
  RPP = "RPP",
}

export enum OwnerEntityEnum {
  CLIENT = "CLIENT",
  COMPANY = "COMPANY",
}

export enum OperationType {
  LEGAL_POLICIES = "LEGAL_POLICIES",
  SMART_CONTRACTS = "SMART_CONTRACTS",
  RPP_PROCEDURES = "RPP_PROCEDURES",
}

export enum TypeSearchClient {
  REGISTERED_ELSEWHERE = "REGISTERED_ELSEWHERE",
  CLIENT_NOT_FOUND = "CLIENT_NOT_FOUND",
  CLIENTS_NOT_FOUND = "CLIENTS_NOT_FOUND",
  CLIENT_FOUND = "CLIENT_FOUND",
  CLIENTS_FOUND = "CLIENTS_FOUND",
}

export enum PropertyType {
  HOME = "HOUSE",
  LOCAL = "LOCAL",
  GARAGE = "GARAGE",
  OFFICE = "OFFICE",
  APARTMENT = "APARTMENT",
  COMMERCIAL = "COMMERCIAL",
}

export enum PropertyGuaranteeStatus {
  FREE_OF_LIEN = "FREE_OF_LIEN",
  MORTGAGED = "MORTGAGED",
  ACTIVE_BOND = "ACTIVE_BOND",
  INACTIVE_BOND = "INACTIVE_BOND",
}

export type PropertyGuaranteeStatusType = keyof typeof PropertyGuaranteeStatus;

export enum SortOrder {
  ASC = "ASC",
  DESC = "DESC",
}

export enum GuaranteedPropertyStatus {
  FREE_OF_LIEN = "FREE_OF_LIEN",
  WITH_SURETY = "WITH_SURETY",
  WITH_MORTGAGE = "WITH_MORTGAGE",
  EXPIRED_SURETY = "EXPIRED_SURETY",
}

export enum OwnerEntityRefEnum {
  Client = "Client",
  User = "User",
  Company = "Company",
}

export type OwnerEntityType = "CLIENT" | "COMPANY";

export type OwnerEntityRefType = "Client" | "Company";

export enum OwnerEnum {
  LANDLORD = "LANDLORD",
  CO_OWNER = "CO_OWNER",
  COMPANY = "COMPANY",
  CLIENT = "CLIENT",
}

export type OwnerType = "LANDLORD" | "CO_OWNER" | "COMPANY" | "CLIENT";

export interface BankDetails {
  accountHolder: string;
  bank: string;
  clabe: string;
  accountNumber: string;
  isCashPayment: boolean;
}

export interface Owner {
  type: OwnerEntityType;
  ownerId: string | null;
  bankDetails: BankDetails;
  typeRef: OwnerEntityRefType;
}
export interface Owners {
  type: OwnerType;
  owner: Owner;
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
  territorialDivision?: string;
}

export interface Address {
  id: string;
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

export interface GuaranteedPropertyInput {
  // ======================
  // Metadata
  // ======================
  rol: PropertyRolEnum;
  guarantorId: string;

  // ======================
  // Property fields
  // ======================
  type: PropertyTypeEnum;
  street: string;
  interiorNumber: string;
  externalNumber?: string;
  postalCode: string;
  neighborhood?: string;
  district: string;
  state: string;
  territorialDemarcation?: string;

  area?: string;
  rooms?: number;
  bathrooms?: number;
  gasType?: string;
  independentServiceRoom?: boolean;
  serviceProofFile?: string;

  availability?: PropertyAvailability;
  owner?: string;
  ownerType?: OwnerType;

  // ======================
  // GuaranteedProperty fields
  // ======================
  status?: GuaranteedPropertyStatus;
  hasRealFolio?: boolean;
  realFolioNumber?: string;
  ownerName: string;

  propertyDeedFile?: string;
  propertyTaxFile?: string;
  marriageCertificateFile?: string;
  comments?: string;
}

export interface CreateGuaranteedPropertyVariables {
  data: GuaranteedPropertyInput;
}

export interface CreateGuaranteedPropertyResponse {
  createGuaranteedProperty: {
    message: string;
    guaranteedPropertyId: string;
    propertyId: string;
  };
}

export type PropertyRole = "RENTAL" | "GUARANTEED" | "RPP";

export enum PropertyRolEnum {
  RENTAL = "RENTAL",
  GUARANTEED = "GUARANTEED",
  RPP = "RPP",
}

export interface PropertyInput {
  owner: string;
  ownerType: OwnerType;
  name: string;
  address: AddressInput;
  propertyPurpose: PropertyRolPurpose;
  propertyType: PropertyType;

  maintenanceIncluded?: boolean | null;
  commonAreas?: boolean | null;
  independentServiceRoom?: boolean | null;
  hasParking?: boolean | null;
  petsAllowed?: boolean | null;
  includesInventory?: boolean | null;

  maintenanceFee?: number | null;
  parkingSpaces?: number | null;

  propertyArea?: number | null;
  bedrooms?: number | null;
  bathrooms?: number | null;

  comments?: string | null;
}

export interface UpdatePropertyInput {
  propertyId: string;
  name?: string;
  propertyReferences?: string;
  address?: AddressInput;
  propertyPurpose?: PropertyRolPurpose;
  propertyType?: PropertyType;
  ownerDeed?: string;
  proofProperty?: string;
  propertyDeed?: string;
  proofAddress?: string;
  direccionEscritura?: string;
  cancelacionHipoteca?: string;
  area?: string;
  operation?: string;
  numDeed?: string;
  seller?: string;
  price?: number;
  folioReal?: boolean;
  folioRealOSeccion?: string;
}

export enum PropertyTypeEnum {
  HOUSE = "HOUSE",
  APARTMENT = "APARTMENT",
  OFFICE = "OFFICE",
  LAND = "LAND",
  OTHER = "OTHER",
  COMMERCIAL = "COMMERCIAL",
}

export enum PropertyAvailability {
  AVAILABLE = "AVAILABLE",
  UNAVAILABLE = "UNAVAILABLE",
  RENTED = "RENTED",
  SOLD = "SOLD",
  DRAFT = "DRAFT",
  ACTIVE = "ACTIVE",
  IN_REVIEW = "IN_REVIEW",
  INACTIVE = "INACTIVE",
}

export interface BasicPropertyType {
  _id: string;
  type: PropertyTypeEnum;
  street: string;
  interiorNumber: string;
  postalCode: string;
  neighborhood?: string | null;
  district: string;
  state: string;
  area?: string | null;
  rooms?: number | null;
  bathrooms?: number | null;
  gasType?: string | null;
  independentServiceRoom?: boolean | null;
  serviceProofFile?: string | null;
  availability: PropertyAvailability;
  owner?: string | null;
  ownerType?: OwnerType | null;
}

export interface BasicPropertyInput {
  address: {
    street: string | null;
    interiorNumber: string | null;
    externalNumber: string | null;
    postalCode: string | null;
    neighborhood: string | null;
    district: string | null;
    state: string | null;
  };
  gasType: string | null;
  type: PropertyTypeEnum | null;
  availability?: PropertyAvailability | null;
  ownerType: OwnerEntityRefEnum | null;
  owner: string | null;
  serviceProofFile: string | null;
  independentServiceRoom: boolean | null;
  bathrooms: number | null;
  rooms: number | null;
  area: string | null;
}

export interface Property {
  id: string;
  type: PropertyTypeEnum;
  street: string;
  interiorNumber: string;
  postalCode: string;
  neighborhood?: string | null;
  district: string;
  state: string;
  area?: string | null;
  rol: PropertyRolPurpose;
  isInTransaction?: boolean;
  rooms?: number | null;
  bathrooms?: number | null;
  gasType?: string | null;
  independentServiceRoom?: boolean | null;
  serviceProofFile?: string | null;
  availability: PropertyAvailability;
  owner?: string | null;
  ownerType?: OwnerType | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface RentalPropertyInput {
  propertyId: string;
  isNewProperty?: boolean;
  useAddressAsLabel?: boolean;

  monthlyPercentage?: number;
  maintenanceAmount?: number;
  parkingIdentifier?: string;
  otherSpecifications?: string;

  lateInterest?: boolean;
  parking?: boolean;
  maintenanceFee?: boolean;
  commonAreasUse?: boolean;
  petsAllowed?: boolean;
  hasInventory?: boolean;
}

export interface CreateRentalPropertyVariables {
  data: RentalPropertyInput;
}

export interface CreateRentalPropertyResponse {
  message?: string;
  rentalPropertyId?: string;
  propertyId?: string;
}

export interface GetOwnerPropertiesResponse {
  getOwnerRentalProperties: Property[];
}

export interface GetOwnerPropertiesVariables {
  ownerId: string;
}

export interface GetRentalPropertyByIdResponse {
  getRentalPropertyById: Property;
}

export interface GetGuaranteedPropertyByIdResponse {
  getGuaranteedPropertyById: GuaranteedProperty;
}

// Ambas consultas por ID usan el mismo argumento.
export interface GetPropertyByIdVariables {
  propertyId: string;
}

export interface CreatePropertyResponse {
  createProperty: string;
}

export interface CreatePropertyVariables {
  data: PropertyInput;
}
export interface DeletePropertyResponse {
  deletePropertyById: string;
}

export interface DeletePropertyVariables {
  propertyId: string;
  ownerId: string;
}

export interface UpdatePropertyResponse {
  updateProperty: string;
}

export interface UpdatePropertyVariables {
  data: UpdatePropertyInput;
}

export interface CreateBasicPropertyResponse {
  createBasicProperty: string;
}

export interface CreateBasicPropertyVariables {
  data: BasicPropertyInput;
}

// ================== NEW RENTAL PROPERTY SCHEMA ==================

export interface BasicPropertyAddressInput {
  district?: string | null;
  externalNumber?: string | null;
  interiorNumber?: string | null;
  neighborhood?: string | null;
  postalCode?: string | null;
  state?: string | null;
  street?: string | null;
}

export interface CreateRentalPropertyInput {
  type?: PropertyTypeEnum | null;
  serviceProofFile?: string | null;
  rooms?: number | null;
  ownerType?: string | null;
  owner?: string | null;
  inicioVigenciaGarantia?: string | null;
  inicioVigenciaContrato?: string | null;
  independentServiceRoom?: boolean | null;
  gasType?: string | null;
  finVigenciaGarantia?: string | null;
  finVigenciaContrato?: string | null;
  bathrooms?: number | null;
  asertaCaseId?: string | null;
  area?: string | null;
  address?: BasicPropertyAddressInput | null;
}

export interface CreateBasicPropertyResponse2 {
  createBasicProperty: {
    propertyId: string;
    message: string;
  };
}

export interface CreateBasicPropertyVariables2 {
  data: CreateRentalPropertyInput;
}

// ================== GUARANTEED PROPERTIES QUERY ==================

export interface GuaranteedPropertyFiltersInput {
  status?: GuaranteedPropertyStatus;
  propertyType?: PropertyTypeEnum;
  state?: string;
  hasRealFolio?: boolean;
}

export interface PaginationInput {
  page?: number;
  limit?: number;
}

export interface GuaranteedProperty {
  id: string;
  type: PropertyTypeEnum;
  street: string;
  interiorNumber: string;
  externalNumber?: string;
  postalCode: string;
  neighborhood?: string;
  district: string;
  state: string;
  territorialDemarcation?: string;
  area?: string;
  rooms?: number;
  bathrooms?: number;
  gasType?: string;
  independentServiceRoom?: boolean;
  serviceProofFile?: string;
  availability: PropertyAvailability;
  owner?: string;
  ownerType?: OwnerType;
  status?: GuaranteedPropertyStatus;
  hasRealFolio?: boolean;
  realFolioNumber?: string;
  ownerName: string;
  propertyDeedFile?: string;
  propertyTaxFile?: string;
  marriageCertificateFile?: string;
  comments?: string;
  guarantorId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface GuaranteedPropertiesResponse {
  getOwnerGuaranteedProperties: {
    properties: GuaranteedProperty[];
    totalCount: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface GetOwnerGuaranteedPropertiesVariables {
  ownerId: string;
  searchTerm?: string;
  filters?: GuaranteedPropertyFiltersInput;
  pagination?: PaginationInput;
  sortBy?: string;
  sortOrder?: SortOrder;
}
