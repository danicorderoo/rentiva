import { useLazyQuery, useQuery, useMutation } from "@apollo/client/index";
import {
  CREATE_ASERTA_TRANSACTION,
  SEND_PROSPECT_DATA_TO_ASERTA,
  SEND_GUARANTOR_DATA_TO_ASERTA,
  REQUEST_RATING,
  SEND_ASERTA_EMAIL_TO_GUARANTOR,
  CREATE_ASERTA_OWNER,
  ASERTA_COTIZACION,
  ASERTA_QR_PROCESS,
  ASERTA_EMISSION,
  ASERTA_FACTURACION,
  SEND_ASERTA_PAYMENT_LINK_BY_EMAIL,
} from "~/api/aserta/mutations";
import {
  GET_ASERTA_TRANSACTION,
  GET_ASERTA_CASE_BY_ID,
} from "~/api/aserta/querys";
import {
  GetAsertaTransactionResponse,
  GetAsertaTransactionVariables,
  GetAsertaCaseByIdResponse,
  GetAsertaCaseByIdVariables,
  CreateAsertaTransactionResponse,
  CreateAsertaTransactionVariables,
  SendProspectDataToAsertaResponse,
  SendProspectDataToAsertaVariables,
  SendGuarantorDataToAsertaResponse,
  SendGuarantorDataToAsertaVariables,
  RequestRatingResponse,
  RequestRatingVariables,
  SendAsertaEmailToGuarantorResponse,
  SendAsertaEmailToGuarantorVariables,
  CreateAsertaOwnerResponse,
  CreateAsertaOwnerVariables,
  AsertaCotizacionResponse,
  AsertaCotizacionVariables,
  AsertaQrProcessResponse,
  AsertaQrProcessVariables,
  AsertaEmissionResponse,
  AsertaEmissionVariables,
  AsertaFacturacionResponse,
  AsertaFacturacionVariables,
  SendAsertaPaymentLinkByEmailResponse,
  SendAsertaPaymentLinkByEmailVariables,
} from "~/api/aserta/types";

export const useAserta = () => {
  // Queries
  const getAsertaTransaction = useLazyQuery<
    GetAsertaTransactionResponse,
    GetAsertaTransactionVariables
  >(GET_ASERTA_TRANSACTION);

  const getAsertaCaseById = useLazyQuery<
    GetAsertaCaseByIdResponse,
    GetAsertaCaseByIdVariables
  >(GET_ASERTA_CASE_BY_ID);

  // Mutations
  const createAsertaTransaction = useMutation<
    CreateAsertaTransactionResponse,
    CreateAsertaTransactionVariables
  >(CREATE_ASERTA_TRANSACTION);

  const sendProspectDataToAserta = useMutation<
    SendProspectDataToAsertaResponse,
    SendProspectDataToAsertaVariables
  >(SEND_PROSPECT_DATA_TO_ASERTA);

  const sendGuarantorDataToAserta = useMutation<
    SendGuarantorDataToAsertaResponse,
    SendGuarantorDataToAsertaVariables
  >(SEND_GUARANTOR_DATA_TO_ASERTA);

  const requestRating = useMutation<
    RequestRatingResponse,
    RequestRatingVariables
  >(REQUEST_RATING);

  const sendAsertaEmailToGuarantor = useMutation<
    SendAsertaEmailToGuarantorResponse,
    SendAsertaEmailToGuarantorVariables
  >(SEND_ASERTA_EMAIL_TO_GUARANTOR);

  const createAsertaOwner = useMutation<
    CreateAsertaOwnerResponse,
    CreateAsertaOwnerVariables
  >(CREATE_ASERTA_OWNER);

  const asertaCotizacion = useMutation<
    AsertaCotizacionResponse,
    AsertaCotizacionVariables
  >(ASERTA_COTIZACION);

  const asertaQrProcess = useMutation<
    AsertaQrProcessResponse,
    AsertaQrProcessVariables
  >(ASERTA_QR_PROCESS);

  const asertaEmission = useMutation<
    AsertaEmissionResponse,
    AsertaEmissionVariables
  >(ASERTA_EMISSION);

  const asertaFacturacion = useMutation<
    AsertaFacturacionResponse,
    AsertaFacturacionVariables
  >(ASERTA_FACTURACION);

  const sendAsertaPaymentLinkByEmail = useMutation<
    SendAsertaPaymentLinkByEmailResponse,
    SendAsertaPaymentLinkByEmailVariables
  >(SEND_ASERTA_PAYMENT_LINK_BY_EMAIL);

  return {
    getAsertaTransaction,
    getAsertaCaseById,
    createAsertaTransaction,
    sendProspectDataToAserta,
    sendGuarantorDataToAserta,
    requestRating,
    sendAsertaEmailToGuarantor,
    createAsertaOwner,
    asertaCotizacion,
    asertaQrProcess,
    asertaEmission,
    asertaFacturacion,
    sendAsertaPaymentLinkByEmail,
  };
};
