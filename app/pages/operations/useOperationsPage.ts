import { useDisclosure } from "@heroui/modal";
import { useNavigate } from "@remix-run/react";
import { useDebounce } from "@uidotdev/usehooks";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SortOrder, TransactionStatus } from "~/api/transactions/types";
import { useTransaction } from "~/hooks";
import { Colaborators } from "../colaborators/@types";

export const useOperationsPage = () => {
  const navigate = useNavigate();
  const {
    getTransactionById,
    getManyTransaction,
    AddColaboratorToTransaction,
    DeleteCollaboratorToTransaction,
    UpdateCollaboratorToTransaction,
    updateTransactionStatus,
    deleteTransaction,
  } = useTransaction();
  const {
    isOpen: isOpenStatusTransaction,
    onOpen: onOpenStatusTransaction,
    onOpenChange: onOpenChangeStatusTransaction,
    onClose: onCloseStatusTransaction,
  } = useDisclosure();
  const {
    isOpen: isOpenDeleteTransaction,
    onOpen: onOpenDeleteTransaction,
    onOpenChange: onOpenChangeDeleteTransaction,
    onClose: onCloseDeleteTransaction,
  } = useDisclosure();
  const [loadingChangeStatus, setLoadingChangeStatus] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [idTransaction, setIdTransaction] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [statusTransaction, setStatusTransaction] =
    useState<TransactionStatus | null>(null);
  const [status, setStatus] = useState<TransactionStatus | "all">("all");
  const [sortBy, setSortBy] = useState<string>("createdAt");
  const [sortOrder, setSortOrder] = useState<SortOrder>(SortOrder.DESC);
  const [dateRange, setDateRange] = useState<{
    start: string | null;
    end: string | null;
  }>({ start: null, end: null });
  const [addCollaboratorModal, setAddCollaboratorModal] =
    useState<boolean>(false);
  const [deleteTransactionLoading, setDeleteTransactionLoading] =
    useState(false);
  const [changeCollaboratorModal, setChangeCollaboratorModal] =
    useState<boolean>(false);
  const [removeCollaboratorModal, setRemoveCollaboratorModal] =
    useState<boolean>(false);
  const [selectedCollaboratorsOld, setSelectedCollaboratorsOld] = useState<
    Colaborators[]
  >([]);
  const idTransactionRef = useRef<string | null>(null);
  const { data, refetch, loading } = getManyTransaction;

  const debouncedSearchQuery = useDebounce(searchQuery, 400);

  const queryVariables = useMemo(
    () => ({
      searchTerm: debouncedSearchQuery || undefined,
      filters: {
        status: status === "all" ? undefined : status,
        createdAtRange:
          dateRange.start || dateRange.end
            ? {
                from: dateRange.start || undefined,
                to: dateRange.end || undefined,
              }
            : undefined,
      },
      sortBy: sortBy,
      sortOrder: sortOrder,
      pagination: {
        page: currentPage,
        limit: 9,
      },
    }),
    [currentPage, status, debouncedSearchQuery, sortBy, sortOrder, dateRange],
  );

  const refetchTransactions = useCallback(async () => {
    try {
      const result = await refetch(queryVariables);
      return result;
    } catch (error) {
      throw error;
    }
  }, [refetch, queryVariables]);

  useEffect(() => {
    refetchTransactions();
  }, [
    refetchTransactions,
    debouncedSearchQuery,
    currentPage,
    deleteTransactionLoading,
  ]);

  const getManyTransactionsData = useMemo(() => {
    return data?.getManyTransactions?.transactions?.slice(-5);
  }, [data]);

  const handleDeleteClick = useCallback(async () => {
    try {
      setDeleteTransactionLoading(true);
      const id = idTransactionRef.current;
      if (!id) {
        return;
      }

      const result = await deleteTransaction[0]({
        variables: {
          deleteTransactionId: id,
        },
      });

      if (result.errors?.length) {
        throw new Error("Failed to delete transaction");
      }

      // Esperar un poco y refrescar
      await new Promise((resolve) => setTimeout(resolve, 500));
      await refetchTransactions();
    } catch (error) {
      // Error handling for deletion
    } finally {
      onCloseDeleteTransaction();
      setDeleteTransactionLoading(false);
    }
  }, [
    idTransaction,
    deleteTransaction,
    onCloseDeleteTransaction,
    refetchTransactions,
  ]);

  const handleDropdownAction = (
    actionKey: string,
    operationId?: string,
    colaborator?: Colaborators[],
    operationStatus?: TransactionStatus,
  ) => {
    switch (actionKey) {
      case "open-operation":
        navigate(`/transactions/${operationId}`);
        break;
      case "archive-operation":
        if (!operationStatus || !operationId) return;
        setStatusTransaction(operationStatus);
        setIdTransaction(operationId);
        onOpenChangeStatusTransaction();
        break;
      case "unarchive-operation":
        if (!operationStatus || !operationId) return;
        setStatusTransaction(operationStatus);
        setIdTransaction(operationId);
        onOpenChangeStatusTransaction();
        break;
      case "delete-operation":
        if (!operationId) return;
        idTransactionRef.current = operationId;
        onOpenDeleteTransaction();
        break;
      case "change-colaborators":
        if (!operationId) return;
        colaborator && setSelectedCollaboratorsOld(colaborator);
        setChangeCollaboratorModal(true);
        setIdTransaction(operationId);
        break;
      case "Status-colaborators":
        if (!operationId) return;
        colaborator && setSelectedCollaboratorsOld(colaborator);
        setRemoveCollaboratorModal(true);
        setIdTransaction(operationId);
        break;
      case "add-colaborators":
        if (!operationId) return;
        setAddCollaboratorModal(true);
        setIdTransaction(operationId);
        break;

      default:
        break;
    }
  };

  const handleAddCollaborator = async (
    collaboratorId: string,
    transactionId: string,
  ) => {
    return AddColaboratorToTransaction[0]({
      variables: { collaboratorId, transactionId },
    });
  };

  const handleChangeCollaborator = async (
    oldCollaboratorId: string,
    newCollaboratorId: string,
    transactionId: string,
  ) => {
    return UpdateCollaboratorToTransaction[0]({
      variables: { newCollaboratorId, oldCollaboratorId, transactionId },
    });
  };

  const handleRemoveCollaborator = async (
    collaboratorId: string,
    transactionId: string,
  ) => {
    return DeleteCollaboratorToTransaction[0]({
      variables: { collaboratorId, transactionId },
    });
  };

  const handleArchiveTransaction = async (status: TransactionStatus) => {
    try {
      setLoadingChangeStatus(true);
      await updateTransactionStatus[0]({
        variables: { updateTransactionStatusId: idTransaction, status },
      });
    } catch (error) {
    } finally {
      setLoadingChangeStatus(false);
      await refetchTransactions();
      onCloseStatusTransaction();
    }
  };

  return {
    onOpenChangeDeleteTransaction,
    isOpenDeleteTransaction,
    showModal,
    setShowModal,
    setIdTransaction,
    loadingChangeStatus,
    data: data?.getManyTransactions.transactions,
    getManyTransactionsData,
    pagination: data?.getManyTransactions?.pageInfo,
    currentPage,
    onPageChange: (page: number) => setCurrentPage(page),
    loading,
    handleDropdownAction,
    setAddCollaboratorModal,
    addCollaboratorModal,
    setChangeCollaboratorModal,
    changeCollaboratorModal,
    setRemoveCollaboratorModal,
    removeCollaboratorModal,
    isOpenStatusTransaction,
    onOpenChangeStatusTransaction,
    onCloseStatusTransaction,
    deleteTransactionLoading,
    handleAddCollaborator,
    handleChangeCollaborator,
    handleRemoveCollaborator,
    handleArchiveTransaction,
    idTransaction,
    refetchTransactions,
    selectedCollaboratorsOld,
    setSelectedCollaboratorsOld,
    setStatus,
    status,
    statusTransaction,
    handleDeleteClick,
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    dateRange,
    setDateRange,
  };
};

export default useOperationsPage;
