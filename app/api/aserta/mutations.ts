import { gql } from "@apollo/client/index";

export const CREATE_ASERTA_TRANSACTION = gql`
  mutation CreateAsertaTransaction($data: AsertaTransactionInput!) {
    createAsertaTransaction(data: $data) {
      message
      transactionId
    }
  }
`;

export const SEND_ASERTA_EMAIL_TO_GUARANTOR = gql`
  mutation SendAsertaEmailToGuarantor(
    $data: SenderAsertaEmailToGuarantorInput!
  ) {
    senAsertaEmailToGuarantor(data: $data)
  }
`;

export const SEND_PROSPECT_DATA_TO_ASERTA = gql`
  mutation SendProspectDataToAserta($data: AsertaProspectInput!) {
    sendProspectDataToAserta(data: $data)
  }
`;

export const SEND_GUARANTOR_DATA_TO_ASERTA = gql`
  mutation SendGuarantorDataToAserta($data: AsertaProspectInput!) {
    sendGuarantorDataToAserta(data: $data)
  }
`;

export const CREATE_ASERTA_OWNER = gql`
  mutation CreateAsertaOwner($data: AsertaProspectInput!) {
    createAsertaOwner(data: $data)
  }
`;

export const REQUEST_RATING = gql`
  mutation RequestRating($data: RequestRatingInput) {
    requestRating(data: $data) {
      status
      message
    }
  }
`;

export const ASERTA_COTIZACION = gql`
  mutation AsertaCotizacion($asertaCaseId: ID!) {
    asertaCotizacion(asertaCaseId: $asertaCaseId) {
      codigo
      mensaje
      primaNeta
      meses
      monto
      iva
      primaTotal
      sumaAsegurada
      tarifa
      coberturas
    }
  }
`;

export const ASERTA_QR_PROCESS = gql`
  mutation AsertaQrProcess($data: GenerateQrCodeForAsertaCaseInput!) {
    asertaQrProcess(data: $data) {
      imagen
      codigo
      mensaje
      data
    }
  }
`;

export const ASERTA_EMISSION = gql`
  mutation AsertaEmission($idAsertaCase: ID!) {
    asertaEmission(idAsertaCase: $idAsertaCase)
  }
`;

export const ASERTA_FACTURACION = gql`
  mutation AsertaFacturacion($data: AsertaFacturacionInput!) {
    asertaFacturacion(data: $data)
  }
`;

export const SEND_ASERTA_PAYMENT_LINK_BY_EMAIL = gql`
  mutation SendAsertaPaymentLinkByEmail($idAsertaCase: ID!) {
    sendAsertaPaymentLinkByEmail(idAsertaCase: $idAsertaCase)
  }
`;
