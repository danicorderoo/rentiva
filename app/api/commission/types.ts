// Enums

export enum TransferCommissionStatus {
  PENDING_COLLECTION = "PENDING_COLLECTION",
  PENDING_TRANSFER = "PENDING_TRANSFER",
  PAID = "PAID",
  REJECTED = "REJECTED",
}

type TransferCommissionStatusType =
  | "PENDING_COLLECTION"
  | "PENDING_TRANSFER"
  | "PAID";

export type MonthlyComission = {
  year?: number;
  month?: number;
  total?: number;
};

type TransferCommission = {
  _id?: string;
  origin?: string;
  action?: string;
  transaction?: string;
  amountCommission?: number;
  status?: TransferCommissionStatus;
};

// Inputs

export interface GetComissionsResponse {
  data: {
    getComissions: Comission[];
  };
}

export interface GetComissionsVariables {
  input: GetComissionsInput;
}

export interface MonthlyCommissionInput {
  year: number;
  month?: number;
}

export interface MonthlyCommission {
  total: number;
  month: number; // 1 = enero, 2 = febrero...
  year: number;
}

export interface GetMonthlyCommissionsResponse {
  getMonthlyComissions: MonthlyCommission[];
}

type TransferCommissionInput = {
  origin: string;
  action: string;
  transaction: string;
  amountCommission: number;
  status?: TransferCommissionStatus;
};

// Tipos para las operaciones GraphQL
export type QueryComission = {
  getComissions: (input: GetComissionsInput) => Promise<Comission[]>;
  getMonthlyComissions: (args: {
    year: number;
    month?: number;
  }) => Promise<MonthlyComission[]>;
};

export type MutationComission = {
  createTransferCommission: (data: TransferCommissionInput) => Promise<string>;
  chargeComission: (args: { idComissions: string[] }) => Promise<string>;
};

export interface ChargeComissionResponse {
  chargeComission: string;
}

export interface ChargeComissionVariables {
  idComissions: string[];
}

// Tipo para el contexto de GraphQL
// type GraphQLContext = {
// Aquí puedes agregar dependencias como repositorios o servicios
// Ejemplo:
// commissionService: CommissionService;
// logger: Logger;
// };

/* =========================
   ENUMS
========================= */

export interface LandlordFisic {
  __typename?: "LandlordFisic";
  _id?: string;
  name?: string;
  surename?: string;
}

export interface LandlordCompany {
  __typename?: "LandlordCompany";
  _id?: string;
  name?: string;
}

export type Landlord = LandlordFisic | LandlordCompany;

/* =========================
   INPUTS
========================= */

export interface GetComissionsInput {
  page: number;
  limit: number;
  status?: TransferCommissionStatus;
}

export interface CreateTransferCommissionInput {
  origin: string;
  action: string;
  transaction: string;
  amountCommission: number;
  status?: TransferCommissionStatus;
}

/* =========================
   QUERIES - VARIABLES
========================= */

export interface GetComissionsVariables {
  input: GetComissionsInput;
}

export interface GetMonthlyComissionsVariables {
  year: number;
  month: number;
}

/* =========================
   MUTATIONS - VARIABLES
========================= */

export interface CreateTransferCommissionVariables {
  data: CreateTransferCommissionInput;
}

export interface ChargeComissionVariables {
  idComissions: string[];
}

/* =========================
   QUERIES - RESPONSES
========================= */

export interface GetComissionsResponse {
  getComissions: ComissionResponse;
}

export interface GetMonthlyComissionsResponse {
  getMonthlyComissions: MonthlyComission[];
}

/* =========================
   MUTATIONS - RESPONSES
========================= */

export interface CreateTransferCommissionResponse {
  createTransferCommission: string;
}

export interface ChargeComissionResponse {
  chargeComission: string;
}

/* =========================
   RESPONSE MODELS
========================= */

export interface ComissionResponse {
  comissions?: Comission[];
  total?: number;
  numberOfPages?: number;
  totalAvailableBalance?: string;
}

export interface Comission {
  _id: string;
  origin: string;
  action: string;
  amountCommission?: number | null;
  status?: TransferCommissionStatus | null;
  transaction?: TransactionTableCommission | null;
  fecha?: string | null;
  comissionPayout?: string | null;
}

/* =========================
   TRANSACTION TABLE
========================= */

export interface TransactionTableCommission {
  id: string;
  internalId: string;
  rental: RentalTransaction;
  landlord?: Landlord;
}

export interface RentalTransaction {
  _id?: string;
  name?: string;
  address?: Address;
}

/* =========================
   LANDLORD UNION
========================= */

export interface LandlordFisic {
  __typename?: "LandlordFisic";
  _id?: string;
  name?: string;
  surename?: string;
}

export interface LandlordCompany {
  __typename?: "LandlordCompany";
  _id?: string;
  name?: string;
}

/* =========================
   MONTHLY COMISSIONS
========================= */

/* =========================
   SHARED / STUBS
   (si ya los tienes, puedes borrarlos)
========================= */

export interface Address {
  street?: string;
  city?: string;
  state?: string;
  zip?: string;
}
