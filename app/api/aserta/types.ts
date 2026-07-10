export interface GetAsertaTransactionResponse {
  getAsertaTransaction: GetAsertaTransactionResult;
}

export interface AsertaTransactionResponse {
  _id: string;
  workSpace?: string | null;
  transaction?: string | null;
  obligadoSolidarioData?: AsertaObligadoData | null;
  prospectData?: AsertaProspectData | null;
  owner?: string | null;
  prospectEmail?: string | null;
  bucket?: string | null;
  capacidadRenta?: number | null;
  buroScore?: string | null;
  rent?: number | null;
  clientTransactionId?: string | null;
  asertaTransactionId?: string | null;
  status?: string | null;
  processes?: AsertaProcessEntry[] | null;
  asertaCotizacion?: AsertaCotizacionData | null;
}

export interface AsertaObligadoData {
  obligadoSolidario?: string | null;
  statusForm?: string | null;
  statusPermissions?: string | null;
  statusBiometry?: string | null;
}

export interface AsertaProspectData {
  prospect?: string | null;
  statusForm?: string | null;
  statusPermissions?: string | null;
  statusBiometry?: string | null;
  statusRating?: string | null;
}

export interface AsertaProcessEntry {
  proceso?: string | null;
  perfil?: string | null;
  codigo?: string | null;
  mensaje?: string | null;
  completado?: boolean | null;
  completedAt?: string | null;
}

export interface AsertaCotizacionData {
  primaNeta?: number | null;
  meses?: number | null;
  monto?: number | null;
  iva?: number | null;
  primaTotal?: number | null;
  sumaAsegurada?: number | null;
  tarifa?: number | null;
  coberturas?: string[] | null;
}

export interface GetAsertaTransactionVariables {
  token: string;
}

export interface GetAsertaTransactionResult {
  prospect?: {
    id?: string | null;
    name?: string | null;
    surename?: string | null;
    email?: string | null;
    phone?: string | null;
    birthday?: string | null;
    nationality?: string | null;
    rfc?: string | null;
    address?: {
      street?: string | null;
      number?: string | null;
      interior?: string | null;
      neighbor?: string | null;
      zip?: string | null;
      state?: string | null;
      city?: string | null;
    } | null;
  } | null;
  asertaCase?: {
    _id: string;
    rent?: number | null;
    status?: string | null;
    asertaTransactionId?: string | null;
    prospectEmail?: string | null;
  } | null;
}

export interface AsertaProspect {
  name?: string;
  secondName?: string;
  lastName?: string;
  secondLastName?: string;
  rfc?: string;
  email?: string;
  birthDate?: string;
  curp?: string;
  occupation?: string;
  phone?: string;
  rent?: number;
  nationality?: string;
}

export interface GetAsertaCaseByIdResponse {
  getAsertaCaseById: {
    id: string;
    bucket?: string;
    capacidadRenta?: number;
    buroScore?: string;
    rent?: number;
    clientTransactionId: string;
    asertaTransactionId: string;
    status: string;
    prospect?: AsertaProspect;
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
  };
}

export interface GetAsertaCaseByIdVariables {
  id: string;
}

export interface AsertaTransactionInput {
  email: string;
  rent: number;
}

export interface CreateAsertaTransactionResponse {
  createAsertaTransaction: {
    message: string;
    transactionId: string;
  };
}

export interface CreateAsertaTransactionVariables {
  data: AsertaTransactionInput;
}

export interface SenderAsertaEmailToGuarantorInput {
  idAsertaCase: string;
  email: string;
}

export interface SendAsertaEmailToGuarantorResponse {
  senAsertaEmailToGuarantor: string;
}

export interface SendAsertaEmailToGuarantorVariables {
  data: SenderAsertaEmailToGuarantorInput;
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

export interface SendProspectDataToAsertaResponse {
  sendProspectDataToAserta: string;
}

export interface SendProspectDataToAsertaVariables {
  data: AsertaProspectInput;
}

export interface SendGuarantorDataToAsertaResponse {
  sendGuarantorDataToAserta: string;
}

export interface SendGuarantorDataToAsertaVariables {
  data: AsertaProspectInput;
}

export interface CreateAsertaOwnerResponse {
  createAsertaOwner: string;
}

export interface CreateAsertaOwnerVariables {
  data: AsertaProspectInput;
}

export type RenewalStatus = "Y" | "N";

export interface RequestRatingInput {
  idAsertaCase: string;
  renewalStatus?: RenewalStatus;
}

export interface RequestRatingResponse {
  requestRating: {
    status?: string;
    message?: string;
  };
}

export interface RequestRatingVariables {
  data?: RequestRatingInput;
}

// =====================
// COTIZACION
// =====================
export interface AsertaCotizacionResponse {
  asertaCotizacion: {
    codigo: string;
    mensaje: string;
    primaNeta: number;
    meses: number;
    monto: number;
    iva: number;
    primaTotal: number;
    sumaAsegurada: number;
    tarifa: number;
    coberturas: string[];
  };
}

export interface AsertaCotizacionVariables {
  asertaCaseId: string;
}

// =====================
// QR PROCESS
// =====================
export interface AsertaQrProcessResponse {
  asertaQrProcess: {
    imagen?: string;
    codigo?: string;
    mensaje?: string;
    data?: string;
  };
}

export interface AsertaQrProcessVariables {
  data: {
    idAsertaCase: string;
    process: "biometria" | "firma"; // 👈 ojo: enum en minúsculas
    typeOfPerfil: "INQUILINO" | "OBLIGADO";
  };
}

// =====================
// EMISSION
// =====================
export interface AsertaEmissionResponse {
  asertaEmission: string;
}

export interface AsertaEmissionVariables {
  idAsertaCase: string;
}

// =====================
// FACTURACION
// =====================
export interface AsertaFacturacionResponse {
  asertaFacturacion: string;
}

export interface AsertaFacturacionVariables {
  data: {
    idAsertaCase: string;
    facturarFlag: "Y" | "N";
    perfil?: string;
    regimenFiscal?: string;
    usocfdi?: string;
    flgDirPartFiscal?: boolean;
    nombre?: string;
    apellidoPaterno?: string;
    apellidoMaterno?: string;
    calle?: string;
    numExt?: string;
    numInt?: string;
    colonia?: string;
    municipio?: string;
    cp?: string;
    estado?: string;
  };
}

// =====================
// PAYMENT LINK
// =====================
export interface SendAsertaPaymentLinkByEmailResponse {
  sendAsertaPaymentLinkByEmail: string;
}

export interface SendAsertaPaymentLinkByEmailVariables {
  idAsertaCase: string;
}
