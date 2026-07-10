import {
  GET_MANY_TRANSACTIONS_QUERY,
  GET_TRANSACTION_BY_ID,
  GET_TRANSATION_STATS_QUERY,
} from "~/api/transactions/queries";
import { useMutation, useQuery } from "@apollo/client/index";
import {
  AddCollaboratorToTransactionResponse,
  AddCollaboratorToTransactionVariables,
  CreateTransactionResponse,
  CreateTransactionVariables,
  DeleteCollaboratorToTransactionResponse,
  DeleteCollaboratorToTransactionVariables,
  DeleteTransactionResponse,
  DeleteTransactionVariables,
  GenerateLeaseAgreementInput,
  GenerateLeaseAgreementResponse,
  GetManyTransactionsVariables,
  GetTransactionStatsVariables,
  ManyTransactionsResponse,
  markContractAsReadResponse,
  markContractAsReadVariables,
  PagoAnticipoData,
  PagoAnticipoVariables,
  SetPolicyPaymentSplit,
  TransactionByIdResponse,
  TransactionByIdVariables,
  TransactionInvestigatioResponseInput,
  TransactionStatsResponse,
  UpdateCollaboratorToTransactionResponse,
  UpdateCollaboratorToTransactionVariables,
  UpdateTransactionResponse,
  UpdateTransactionStatusResponse,
  UpdateTransactionStatusVariables,
  UpdateTransactionVariables,
} from "~/api/transactions/types";
import {
  CREATE_TRANSACTION,
  ADD_COLLABORATOR_TO_TRANSACTION,
  DELETE_COLLABORATOR_TO_TRANSACTION,
  UPDATE_COLLABORATOR_TO_TRANSACTION,
  UPDATE_TRANSACTION_STATUS,
  DELETE_TRANSACTION,
  UPDATE_TRANSACTION,
  PAGO_ANTICIPO,
  TRANSACTION_INVESTIGATIO_RESPONSE,
  SET_POLICY_PAYMENT_SPLIT,
  GENERATE_LEASER_AGREEMENT,
  MARK_CONTRACT_AS_READ,
} from "~/api/transactions/mutations";

export const useTransaction = () => {
  const getTransactionStats = useQuery<
    TransactionStatsResponse,
    GetTransactionStatsVariables
  >(GET_TRANSATION_STATS_QUERY);

  const getManyTransaction = useQuery<
    ManyTransactionsResponse,
    GetManyTransactionsVariables
  >(GET_MANY_TRANSACTIONS_QUERY);

  const getTransactionById = useQuery<
    TransactionByIdResponse,
    TransactionByIdVariables
  >(GET_TRANSACTION_BY_ID);

  const createTransaction = useMutation<
    CreateTransactionResponse,
    CreateTransactionVariables
  >(CREATE_TRANSACTION);

  const markContractAsRead = useMutation<
    markContractAsReadResponse,
    markContractAsReadVariables
  >(MARK_CONTRACT_AS_READ);

  const AddColaboratorToTransaction = useMutation<
    AddCollaboratorToTransactionResponse,
    AddCollaboratorToTransactionVariables
  >(ADD_COLLABORATOR_TO_TRANSACTION);

  const UpdateCollaboratorToTransaction = useMutation<
    UpdateCollaboratorToTransactionResponse,
    UpdateCollaboratorToTransactionVariables
  >(UPDATE_COLLABORATOR_TO_TRANSACTION);

  const DeleteCollaboratorToTransaction = useMutation<
    DeleteCollaboratorToTransactionResponse,
    DeleteCollaboratorToTransactionVariables
  >(DELETE_COLLABORATOR_TO_TRANSACTION);

  const updateTransactionStatus = useMutation<
    UpdateTransactionStatusResponse,
    UpdateTransactionStatusVariables
  >(UPDATE_TRANSACTION_STATUS);

  const deleteTransaction = useMutation<
    DeleteTransactionResponse,
    DeleteTransactionVariables
  >(DELETE_TRANSACTION);

  const updateTransaction = useMutation<
    UpdateTransactionResponse,
    UpdateTransactionVariables
  >(UPDATE_TRANSACTION);

  const pagoAnticipo = useMutation<PagoAnticipoData, PagoAnticipoVariables>(
    PAGO_ANTICIPO,
  );

  const generateLeaseAgreement = useMutation<
    GenerateLeaseAgreementResponse,
    GenerateLeaseAgreementInput
  >(GENERATE_LEASER_AGREEMENT);

  const transactionInvestigatioResponse = useMutation<
    string,
    { input: TransactionInvestigatioResponseInput }
  >(TRANSACTION_INVESTIGATIO_RESPONSE);

  const setPolicyPaymentSplit = useMutation<
    string,
    { input: SetPolicyPaymentSplit }
  >(SET_POLICY_PAYMENT_SPLIT);

  return {
    generateLeaseAgreement,
    setPolicyPaymentSplit,
    transactionInvestigatioResponse,
    pagoAnticipo,
    updateTransaction,
    deleteTransaction,
    getTransactionStats,
    getManyTransaction,
    getTransactionById,
    createTransaction,
    AddColaboratorToTransaction,
    UpdateCollaboratorToTransaction,
    DeleteCollaboratorToTransaction,
    updateTransactionStatus,
    markContractAsRead,
  };
};
