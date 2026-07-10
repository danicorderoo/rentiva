import { gql } from "@apollo/client/index";

export const CREATE_TRANSACTION = gql`
  mutation CreateTransaction($input: TransactionInput!) {
    createTransaction(input: $input) {
      id
    }
  }
`;

export const PAGO_ANTICIPO = gql`
  mutation AdvancePayment($input: PaymentInput!) {
    advancePayment(input: $input)
  }
`;
export const TRANSACTION_INVESTIGATIO_RESPONSE = gql`
  mutation TransactionInvestigatioResponse(
    $input: TransactionInvestigatioResponseInput!
  ) {
    transactionInvestigatioResponse(input: $input)
  }
`;

export const SET_POLICY_PAYMENT_SPLIT = gql`
  mutation SetPolicyPaymentSplit($input: SetPolicyPaymentSplit!) {
    setPolicyPaymentSplit(input: $input)
  }
`;
export const MARK_CONTRACT_AS_READ = gql`
  mutation MarkContractAsRead($transactionId: String!) {
    markContractAsRead(transactionId: $transactionId)
  }
`;

export const GENERATE_LEASER_AGREEMENT = gql`
  mutation GenerateLeaseAgreement(
    $trasactionId: String!
    $dateSignature: String!
  ) {
    generateLeaseAgreement(
      trasactionId: $trasactionId
      dateSignature: $dateSignature
    )
  }
`;

export const ADD_COLLABORATOR_TO_TRANSACTION = gql`
  mutation AddColaboratorToTransaction(
    $transactionId: ID!
    $collaboratorId: ID!
  ) {
    addColaboratorToTransaction(
      transactionId: $transactionId
      collaboratorId: $collaboratorId
    )
  }
`;
export const UPDATE_COLLABORATOR_TO_TRANSACTION = gql`
  mutation UpdateCollaboratorToTransaction(
    $transactionId: ID!
    $oldCollaboratorId: ID!
    $newCollaboratorId: ID!
  ) {
    updateCollaboratorToTransaction(
      transactionId: $transactionId
      oldCollaboratorId: $oldCollaboratorId
      newCollaboratorId: $newCollaboratorId
    )
  }
`;
export const DELETE_COLLABORATOR_TO_TRANSACTION = gql`
  mutation DeleteCollaboratorToTransaction(
    $transactionId: ID!
    $collaboratorId: ID!
  ) {
    deleteCollaboratorToTransaction(
      transactionId: $transactionId
      collaboratorId: $collaboratorId
    )
  }
`;

export const UPDATE_TRANSACTION_STATUS = gql`
  mutation UpdateTransactionStatus(
    $updateTransactionStatusId: ID!
    $status: TransactionStatus!
  ) {
    updateTransactionStatus(id: $updateTransactionStatusId, status: $status) {
      id
    }
  }
`;

export const DELETE_TRANSACTION = gql`
  mutation DeleteTransaction($deleteTransactionId: ID!) {
    deleteTransaction(id: $deleteTransactionId)
  }
`;

export const UPDATE_TRANSACTION = gql`
  mutation UpdateTransaction($input: UpdateTransactionInput!) {
    updateTransaction(input: $input)
  }
`;
