export type LandlordType = "USER" | "COMPANY";

export type MaintenanceType = "INCLUDED" | "NOT_INCLUDED" | "NO_MAINTENANCE";

export interface TransactionFiltersInput {
  status?: TransactionStatus;
  type?: TransactionType;
}

export interface PaginationInput {
  page?: number;
  limit?: number;
}

export interface PropertyInput {
  propertyId?: string | null;
  pendingFormStep?: boolean | null;
}

export interface OwnerInput {
  owners?: OwnerDetailsInput[] | null;
  pendingFormStep?: boolean | null;
}
export interface OwnerDetailsInput {
  type?: OwnerType | null;
  owner?: OwnerDetailsDataInput | null;
}
export interface OwnerDetailsDataInput {
  type?: OwnerEntityType | null;
  ownerId?: string | null;
  typeRef?: OwnerEntityRefType | null;
  bankDetails?: BankDetailsInput | null;
}
export interface BankDetailsInput {
  isCashPayment?: boolean | null;
  accountHolder?: string | null;
  bank?: BankType | null;
  accountNumber?: string | null;
  clabe?: string | null;
  coOwners?: CoOwnerInput[] | null;
}
export interface CoOwnerInput {
  accountHolder?: string | null;
  accountNumber?: string | null;
  clabe?: string | null;
  bank?: string | null;
}
export interface LeaseDetailsInput {
  startDate?: string | null;
  durationInMonths?: number | null;
  monthlyRent?: number | null;
  amount?: number | null;
  pendingFormStep?: boolean | null;
  securityDeposit?: SecurityDepositInput | null;
  propertyUse?: PropertyUseType | null;
  specificUse?: string | null;
  customClauses?: CustomClausesInput | null;
}
export interface SecurityDepositInput {
  isRequired?: boolean | null;
  amount?: number | null;
  additional?: number | null;
}
export interface CustomClausesInput {
  lateFees?: boolean | null;
  monthlyPercentage?: string | null;
  maintenanceFeeIncluded?: MaintenanceFeeIncludedType;
  maintenanceAmount?: number | null;
  useOfCommonAreas?: boolean | null;
  parking?: boolean | null;
  parkingSpaceNumber?: string | null;
  noParkingNumber?: boolean | null;
  petsAllowed?: boolean | null;
  attachInventory?: boolean | null;
  otherSpecifications?: string | null;
}

export enum OwnerType {
  LANDLORD = "LANDLORD",
  CO_OWNER = "CO_OWNER",
}

export enum OwnerEntityType {
  CLIENT = "CLIENT",
  COMPANY = "COMPANY",
  LANDLORD = "LANDLORD",
}

export enum OwnerEntityRefType {
  Client = "Client",
  Company = "Company",
}

export enum BankType {
  BBVA = "BBVA",
  SANTANDER = "SANTANDER",
  CITIBANAMEX = "CITIBANAMEX",
  HSBC = "HSBC",
  BANORTE = "BANORTE",
  OTRO = "OTRO",
}

export enum createTransactionStatus {
  NEW = "NEW",
  DRAFT = "DRAFT",
}

export interface TransactionInput {
  type: TransactionType;
  productId?: string | null;
  rentalProperty?: string | null;
  owner?: string | null;
  leaseDetails?: LeaseDetailsInput | null;
  formStatus?: FormStatus | null;
  status?: createTransactionStatus;
}

export interface FormStatus {
  pendingFormStep?: boolean | null;
  incompleteStep?: string | null;
  index?: number | null;
}

export interface LeaseDetailsInput {
  startDate?: string | null; // DateTime
  durationInMonths?: number | null;
  monthlyRent?: number | null;
  amount?: number | null;
  securityDeposit?: SecurityDepositInput | null;
  propertyUse?: PropertyUseType | null;
  specificUse?: string | null;
  customClauses?: CustomClausesInput | null;
}

export interface SecurityDepositInput {
  isRequired?: boolean | null;
  amount?: number | null;
  additional?: number | null;
}

export interface CustomClausesInput {
  lateFees?: boolean | null;
  monthlyPercentage?: string | null;
  maintenanceFeeIncluded?: MaintenanceFeeIncludedType;
  maintenanceAmount?: number | null;
  useOfCommonAreas?: boolean | null;
  parking?: boolean | null;
  parkingSpaceNumber?: string | null;
  noParkingNumber?: boolean | null;
  petsAllowed?: boolean | null;
  attachInventory?: boolean | null;
  otherSpecifications?: string | null;
}

export interface GetManyTransactionsVariables {
  workSpaceId: string;
  searchTerm?: string;
  filters?: TransactionFiltersInput;
  pagination?: PaginationInput;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface GetTransactionStatsVariables {
  workSpaceId: string;
  filters?: TransactionFiltersInput;
}

export interface GetTransactionByIdVariables {
  workSpaceID: string;
  id: string;
}

export interface CreateTransactionVariables {
  input: TransactionInput;
}

export interface UpdateTransactionStatusVariables {
  updateTransactionStatusId: string;
  status: TransactionStatus;
}

export interface DeleteTransactionVariables {
  deleteTransactionId: string;
}
export interface markContractAsReadVariables {
  transactionId: string;
}

export interface markContractAsReadResponse {
  markContractAsRead: string;
}

export interface DeleteTransactionResponse {
  deleteTransaction: string;
}
export interface UpdateTransactionVariables {
  input: {
    transactionId: string;
    data: TransactionInput;
  };
}
export interface UpdateTransactionResponse {
  updateTransaction: string;
}

export interface PageInfo {
  total: number;
  page: number;
  pages: number;
  limit: number;
}

export interface TransactionsPagination {
  transactions: Transaction[];
  pageInfo: PageInfo;
}

export interface RentalProperty {
  id: string;

  propertyId: Property;

  isNewProperty: boolean;
  useAddressAsLabel: boolean;

  lateInterest: boolean;
  monthlyPercentage: number;

  parking: boolean;
  parkingIdentifier?: string | null;

  maintenanceFee: boolean;
  maintenanceAmount: number;

  commonAreasUse: boolean;
  petsAllowed: boolean;
  hasInventory: boolean;

  otherSpecifications?: string | null;

  serviceProofFile?: string | null;

  createdAt: string;
  updatedAt: string;
}
export interface PropertyAddress {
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

export type PropertyOwnerType = "User" | "Company";

export interface Property {
  id: string;

  name: string;

  propertyType?: string | null;

  proofProperty?: string | null;
  propertyDeed?: string | null;
  direccionEscritura?: string | null;
  cancelacionHipoteca?: string | null;
  propertyReferences?: string | null;
  territorialDivision?: string | null;
  ownerDeed?: string | null;

  area?: string | null;
  operation?: string | null;
  numDeed?: string | null;
  seller?: string | null;

  price?: number | null;

  folioReal: boolean;
  folioRealOSeccion?: string | null;

  address?: PropertyAddress | null;

  owner?: string | null;
  ownerType: PropertyOwnerType;

  personOwner?: string | null;
  companyOwner?: string | null;

  createdAt: string;
  updatedAt: string;
}

export interface TransactionStats {
  total: number;
  byStatus: Record<TransactionStatus, number>;
  byType: Record<TransactionType, number>;
  pendingPayments: number;
  inSignature: number;
  active: number;
  vigent: number;
  closed: number;
  legalPolicies: number;
  smartContracts: number;
  rppProcedures: number;
}

export interface TransactionStatsResponse {
  getTransactionStats: TransactionStats;
}

export interface ManyTransactionsResponse {
  getManyTransactions: TransactionsPagination;
}

export interface TransactionByIdResponse {
  getTransactionById: Transaction;
}

export interface TransactionByIdVariables {
  getTransactionByIdId: string;
  collaboratorId: string;
}

export interface OwnerInput {
  type: "LANDLORD" | "CO_OWNER";
  ownerType: OwnerEntityRefType;
  owner: {
    type: "CLIENT" | "COMPANY";
    ownerId: string;
    bankDetails: {
      accountHolder: string | null;
      bank: string | null;
      clabe: string | null;
      accountNumber: string | null;
      isCashPayment: boolean;
    };
    typeRef: "Client" | "Company";
  };
}

export interface CreateTransactionResponse {
  createTransaction: Transaction;
}

export interface AddCollaboratorToTransactionVariables {
  transactionId: string;
  collaboratorId: string;
}

export interface AddCollaboratorToTransactionResponse {
  addColaboratorToTransaction: boolean | string | null;
}

export interface UpdateTransactionStatusVariables {
  updateTransactionStatusId: string;
  status: TransactionStatus;
}

export interface UpdateTransactionStatusResponse {
  updateTransactionStatus: {
    id: string;
  };
}

export interface UpdateCollaboratorToTransactionVariables {
  transactionId: string;
  oldCollaboratorId: string;
  newCollaboratorId: string;
}

export interface UpdateCollaboratorToTransactionResponse {
  updateCollaboratorToTransaction: boolean | string | null;
}

export interface DeleteCollaboratorToTransactionVariables {
  transactionId: string;
  collaboratorId: string;
}

export interface DeleteCollaboratorToTransactionResponse {
  deleteCollaboratorToTransaction: boolean | string | null;
}

/* =========================
   ENUMS
========================= */

export enum SortOrder {
  ASC = "ASC",
  DESC = "DESC",
}

export enum TransactionStatus {
  DRAFT = "DRAFT",
  NEW = "NEW",
  ASERTA_PENDING = "ASERTA_PENDING",
  DATA = "DATA",
  RESEARCH = "RESEARCH",
  UNSIGNED = "UNSIGNED",
  SIGNED = "SIGNED",
  ACTIVE = "ACTIVE",
  RENEWAL_PENDING = "RENEWAL_PENDING",
  CONTRACT_REVIEW = "CONTRACT_REVIEW",
  EXPIRED = "EXPIRED",
  LAWSUIT = "LAWSUIT",
  ARCHIVED = "ARCHIVED",
  CLAIM = "CLAIM",
  PENDING_PAYMENT = "PENDING_PAYMENT",
  DELETED = "DELETED",
}

export enum TransactionType {
  LEGAL_POLICIES = "LEGAL_POLICIES",
  SMART_CONTRACTS = "SMART_CONTRACTS",
  RPP_PROCEDURES = "RPP_PROCEDURES",
}

/* =========================
   INPUTS
========================= */

export interface DateRangeInput {
  from?: string; // DateTime
  to?: string; // DateTime
}

export interface TransactionFiltersInput {
  status?: TransactionStatus;
  type?: TransactionType;
  collaboratorId?: string;
  leaseStartDateRange?: DateRangeInput;
  startDateRange?: DateRangeInput;
  createdAtRange?: DateRangeInput;
  updatedAtRange?: DateRangeInput;
}

export interface PaginationInput {
  page?: number;
  limit?: number;
}

/* =========================
   QUERY VARIABLES
========================= */

export interface GetManyTransactionsVariables {
  searchTerm?: string;
  filters?: TransactionFiltersInput;
  pagination?: PaginationInput;
  sortBy?: string;
  sortOrder?: SortOrder;
}

/* =========================
   QUERY RESPONSE
========================= */

export interface GetManyTransactionsResponse {
  getManyTransactions: TransactionsPagination;
}

/* =========================
   PAGINATION
========================= */

export interface TransactionsPagination {
  transactions: Transaction[];
  pageInfo: PageInfo;
}

export interface PageInfo {
  totalItems: number;
  itemCount: number;
  itemsPerPage: number;
  totalPages: number;
  currentPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  nextPage?: number | null;
  previousPage?: number | null;
}

/* =========================
   TRANSACTION
========================= */

export interface Transaction {
  id: string;
  internalId: string;
  type: TransactionType;
  owner?: Owner;
  leaseDetails?: LeaseDetailsData;
  transactionInvoice?: string;
  pendingPayment?: boolean;
  hasReadContract?: boolean;
  paymentStatusTransaction?: string;
  pagoIdTransaction?: string;
  pagoLinkTransaction?: string;
  contratoArrendamiento?: string;
  certificadoCobertura?: string;
  contratoFirmado?: string;
  enFirma?: boolean;
  interesMoratorio?: boolean;
  porcentajeInteres?: string;
  rentalProperty?: RentalProperty;
  stateWarranty?: string;
  stateSignature?: string;
  startDate?: string;
  contractLength?: number;
  addTax?: boolean;
  status: TransactionStatus;
  workSpaceId: string;
  collaborators?: CollaboratorDataTable[];
  createdAt: string;
  updatedAt: string;
  formStatus?: FormStatusType;
  product?: ProductType;
  asertaCase?: AsertaCaseData | null;
  payments?: PaymentData[];
}

export interface PaymentData {
  status: string;
  typeOfPayment: string;
  amount: number;
  rol: string;
}

export interface PagoAnticipoInput {
  idProspect: string;
  idTransaction: string;
}

export interface PagoAnticipoResponse {
  paymentLink: string;
  paymentIntentId: string;
  paymentStatus: string;
  amount: number;
}

export enum TransactionInvestigationStatus {
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
}

export interface TransactionInvestigatioResponseInput {
  /** ID de la transacción */
  transactionId: string;
  /** ID del prospecto */
  prospectId: string;
  /** Respuesta de la investigación (ACCEPTED o REJECTED) */
  response: TransactionInvestigationStatus;
}

export interface SetPolicyPaymentSplitProspectInput {
  /** ID del prospecto/inquilino */
  idProspect: string;
  /** Porcentaje que le corresponde pagar (ej: 50.0) */
  percentage: number;
}

export interface SetPolicyPaymentSplitOwnerInput {
  /** ID del propietario */
  idOwner: string;
  /** Porcentaje que le corresponde pagar (ej: 50.0) */
  percentage: number;
}

export interface SetPolicyPaymentSplit {
  /** ID de la transacción a la que se aplica el split */
  idTransaction: string;
  /** Configuración del pago para el prospecto (inquilino) */
  prospect: SetPolicyPaymentSplitProspectInput;
  /** Configuración del pago para el propietario */
  owner: SetPolicyPaymentSplitOwnerInput;
}

// Para la mutación
export interface PagoAnticipoData {
  advancePayment: PagoAnticipoResponse;
}

export interface PagoAnticipoVariables {
  input: PagoAnticipoInput;
}

export interface GenerateLeaseAgreementResponse {
  generateLeaseAgreement: string;
}

export interface GenerateLeaseAgreementInput {
  trasactionId: string;
  dateSignature: string;
}

/* =========================
   ASERTA CASE
========================= */

export interface AsertaCaseData {
  _id: string;
  workSpace?: string | null;
  transaction?: string | null;
  obligadoSolidarioData?: {
    obligadoSolidario?: string | null;
    statusForm?: string | null;
    statusPermissions?: string | null;
    statusBiometry?: string | null;
  } | null;
  prospectData?: {
    statusForm?: string | null;
    statusPermissions?: string | null;
    statusBiometry?: string | null;
    statusRating?: string | null;
  } | null;
  owner?: string | null;
  prospectEmail?: string | null;
  bucket?: string | null;
  capacidadRenta?: number | null;
  buroScore?: string | null;
  rent?: number | null;
  clientTransactionId?: string | null;
  asertaTransactionId?: string | null;
  status?: string | null;
  asertaCotizacion?: {
    primaNeta?: number | null;
    meses?: number | null;
    monto?: number | null;
    iva?: number | null;
    primaTotal?: number | null;
    sumaAsegurada?: number | null;
    tarifa?: number | null;
    coberturas?: string[] | null;
  } | null;
}

/* =========================
   NESTED TYPES
========================= */

export interface FormStatusType {
  incompleteStep?: string;
  index?: number;
  pendingFormStep?: boolean;
}

export interface ProductType {
  id?: string;
  name?: string;
  description?: string;
}

export interface LeaseDetailsData {
  startDate?: string;
  durationInMonths?: number;
  monthlyRent?: number;
  amount?: number;
  pendingFormStep?: boolean;
  securityDeposit: SecurityDepositData;
  propertyUse?: PropertyUseType;
  specificUse?: string;
  customClauses?: CustomClausesData;
}

export interface SecurityDepositData {
  isRequired: boolean;
  amount?: number;
  additional?: number;
}

export interface CustomClausesData {
  lateFees?: boolean;
  monthlyPercentage?: string;
  maintenanceFeeIncluded?: MaintenanceFeeIncludedType;
  maintenanceAmount?: number;
  useOfCommonAreas?: boolean;
  parking?: boolean;
  parkingSpaceNumber?: string;
  noParkingNumber?: boolean;
  petsAllowed?: boolean;
  attachInventory?: boolean;
  otherSpecifications?: string;
}

/* =========================
   ENUMS AUX
========================= */

export enum PropertyUseType {
  HOUSE = "HOUSE",
  LOCAL = "LOCAL",
  GARAGE = "GARAGE",
  OFFICE = "OFFICE",
  LAND = "LAND",
  OTHER = "OTHER",
}

export enum MaintenanceFeeIncludedType {
  INCLUDED = "INCLUDED",
  NOT_INCLUDED = "NOT_INCLUDED",
  NO_MAINTENANCE = "NO_MAINTENANCE",
}

/* =========================
   STUBS (ajústalos si ya existen)
========================= */

export interface Owner {
  id?: string;
  type?: string;
}

export interface CollaboratorDataTable {
  _id: string;
  name?: string;
  email?: string;
}

export interface MarkContractAsReadResponse {
  markContractAsRead: boolean;
}

export interface MarkContractAsReadInput {
  transactionId: string;
}
