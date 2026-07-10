import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@remix-run/react";
import { useForm } from "react-hook-form";
import * as cotizador from "@rgasesores/cotizador";
import {
  OperationType,
  OwnerEntityRefEnum,
  PropertyType,
} from "~/api/property/types";
import { OwnerEntityType as OwnerEntityEnum } from "~/api/transactions/types";
import {
  createTransactionStatus,
  TransactionInput,
  TransactionType,
  PropertyUseType,
  MaintenanceFeeIncludedType,
} from "~/api/transactions/types";

import { getStepsTramites } from "~/pages/operations/Sections/FlowNew";
import {
  getStepsOperation,
  useOperationHandlers,
} from "../operations/Sections/FlowNew";
import { Step, stepsControlValues } from "../operations/utils";
import { useTransactionStore } from "~/store/TransactionStore";
import { useTransaction, useToast } from "~/hooks";
import useOperationsPage from "../operations/useOperationsPage";
import { useDisclosure } from "@heroui/modal";
import { useClientSearch } from "./useClientSearch";
import { useCalculatorPage } from "~/pages/calculator/useCalculatorPage";

export const useTransitionsPage = (onClose?: () => void) => {
  // Usar useRef para mantener la referencia actualizada de onClose
  const onCloseRef = useRef(onClose);

  // Actualizar la referencia cuando onClose cambie
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  const {
    data,
    setData,
    setStepControl,
    propertyId,
    setStep: setCurrentStep,
    stepControl,
    step: currentStep,
    setClient,
    setPropertyId,
    setProperty,
  } = useTransactionStore();

  // Hook para manejar las operaciones de creación
  const operationHandlers = useOperationHandlers();
  const {
    updateTransaction,
    createTransaction,
    getTransactionById,
    deleteTransaction,
  } = useTransaction();

  // Hook para búsqueda de clientes
  const { searchClientByOwner } = useClientSearch();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { form: formCotization, productsData } = useCalculatorPage();
  const {
    isOpen: isOpenDeleteTransaction,
    onOpen: onOpenDeleteTransaction,
    onOpenChange: onOpenChangeDeleteTransaction,
    onClose: onCloseDeleteTransaction,
  } = useDisclosure();
  const [idTransaction, setIdTransaction] = useState<string>("");
  const [showModal, setShowModal] = useState(false);
  const [selectedOperation, setSelectedOperation] = useState("0");
  const [selectedType, setSelectedType] = useState("0");
  const [selectedPlan, setSelectedPlan] = useState("0");
  const { refetchTransactions } = useOperationsPage();
  const [selectedProperty, setSelectedProperty] = useState("0");
  const [showCloseConfirmation, setShowCloseConfirmation] = useState(false);
  const [hasPendingChanges, setHasPendingChanges] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [createTransactionLoading, setCreateTransactionLoading] =
    useState(false);
  const [deleteTransactionLoading, setDeleteTransactionLoading] =
    useState(false);
  const [showBlackPlanConfirmation, setShowBlackPlanConfirmation] =
    useState(false);
  const [showBlackPlanData, setShowBlackPlanData] = useState(false);
  const idTransactionRef = useRef<string | null>(null);
  const {
    data: dataById,
    refetch: refetchById,
    loading: loadingById,
  } = getTransactionById;

  const takeTransaction = useCallback(
    async (operationId: string) => {
      try {
        const { data } = await refetchById({
          getTransactionByIdId: operationId,
        });

        if (!data?.getTransactionById) return;

        const formStatus = data.getTransactionById.formStatus;

        // Buscar el cliente basado en el owner
        const clientInfo = await searchClientByOwner(
          data.getTransactionById.owner,
        );

        // Si encontramos el cliente, setearlo en el store
        if (clientInfo) {
          // Type guard para determinar si es SearchClient o LegalEntity
          const isSearchClient = "surename" in clientInfo.clientData;

          setClient({
            id: clientInfo.clientId,
            name: clientInfo.clientData.name || "",
            surename: isSearchClient
              ? (clientInfo.clientData as any).surename || ""
              : "",
            email: clientInfo.clientData.email || "",
            phone: clientInfo.clientData.phone || "",
            localPhone: isSearchClient
              ? (clientInfo.clientData as any).localPhone || ""
              : "",
            nationality: isSearchClient
              ? (clientInfo.clientData as any).nationality || ""
              : "",
            address: isSearchClient
              ? (clientInfo.clientData as any).address || {}
              : clientInfo.clientData.address || {},
            bank: isSearchClient
              ? (clientInfo.clientData as any).bank || {}
              : {},
          });

          // Setear el propertyId con el clientId para poder crear propiedades
          setPropertyId(clientInfo.clientId);
        }

        setData((prev) => ({
          ...prev,
          id: data.getTransactionById.id,
          email: (data.getTransactionById.owner as any)?.owner?.email ?? "",
          type: data?.getTransactionById?.type,
          owner: {
            ownerType:
              (data?.getTransactionById?.owner as any)?.ownerType ===
              OwnerEntityRefEnum.Client
                ? OwnerEntityEnum.CLIENT
                : OwnerEntityEnum.COMPANY,
          },
          owners: {
            type: "LANDLORD",
            owner: {
              type:
                (data?.getTransactionById?.owner as any)?.ownerType ?? "CLIENT",
              ownerId: (data?.getTransactionById?.owner as any)?._id ?? null,
              typeRef: "Client",
              bankDetails: {
                accountHolder: "",
                accountNumber: "",
                bank: "",
                clabe: "",
                isCashPayment: false,
              },
            },
          },
          leaseDetails: {
            ...prev.leaseDetails,
            durationInMonths:
              data.getTransactionById.leaseDetails?.durationInMonths ??
              prev.leaseDetails.durationInMonths,
            monthlyRent:
              data.getTransactionById.leaseDetails?.monthlyRent ??
              prev.leaseDetails.monthlyRent,
            propertyUse:
              data.getTransactionById.leaseDetails?.propertyUse ??
              prev.leaseDetails.propertyUse,
            specificUse:
              data.getTransactionById.leaseDetails?.specificUse ??
              prev.leaseDetails.specificUse,
            startDate:
              data.getTransactionById.leaseDetails?.startDate ??
              prev.leaseDetails.startDate,
            securityDeposit: {
              ...prev.leaseDetails.securityDeposit,
              required:
                data.getTransactionById.leaseDetails?.securityDeposit
                  ?.isRequired ?? prev.leaseDetails.securityDeposit.required,
              amount:
                data.getTransactionById.leaseDetails?.securityDeposit?.amount ??
                prev.leaseDetails.securityDeposit.amount,
              additional:
                data.getTransactionById.leaseDetails?.securityDeposit
                  ?.additional ?? prev.leaseDetails.securityDeposit.additional,
            },
            customClauses: {
              ...prev.leaseDetails.customClauses,
              attachInventory:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.attachInventory ??
                prev.leaseDetails.customClauses.attachInventory,
              lateFees:
                data.getTransactionById.leaseDetails?.customClauses?.lateFees ??
                prev.leaseDetails.customClauses.lateFees,
              maintenanceFeeIncluded:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.maintenanceFeeIncluded ??
                prev.leaseDetails.customClauses.maintenanceFeeIncluded,
              maintenanceAmount:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.maintenanceAmount ??
                prev.leaseDetails.customClauses.maintenanceAmount,
              monthlyPercentage:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.monthlyPercentage ??
                prev.leaseDetails.customClauses.monthlyPercentage,
              parking:
                data.getTransactionById.leaseDetails?.customClauses?.parking ??
                prev.leaseDetails.customClauses.parking,
              noParkingNumber:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.noParkingNumber ??
                prev.leaseDetails.customClauses.noParkingNumber,
              parkingSpaceNumber:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.parkingSpaceNumber ??
                prev.leaseDetails.customClauses.parkingSpaceNumber,
              petsAllowed:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.petsAllowed ?? prev.leaseDetails.customClauses.petsAllowed,
              useOfCommonAreas:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.useOfCommonAreas ??
                prev.leaseDetails.customClauses.useOfCommonAreas,
              otherSpecifications:
                data.getTransactionById.leaseDetails?.customClauses
                  ?.otherSpecifications ??
                prev.leaseDetails.customClauses.otherSpecifications,
            },
          },
          property: {
            PropertyType:
              (data?.getTransactionById?.rentalProperty as any)?.type ??
              PropertyType.HOME,
            id: data?.getTransactionById?.rentalProperty?.id ?? null,
          },
          rental: {
            ...prev.rental,
            amount: data.getTransactionById.leaseDetails?.amount ?? undefined,
            policyProductId: data?.getTransactionById?.product?.id ?? null,
          },
          step: {
            incompleteStep: formStatus?.incompleteStep ?? "",
            index: formStatus?.index ?? 0,
            pendingFormStep: formStatus?.pendingFormStep ?? false,
          },
        }));

        setHasPendingChanges(true);
        setCurrentStep(4);

        let stepControlValue = 0;

        if (data.getTransactionById.rentalProperty?.id) {
          stepControlValue = 2;
        } else if ((data.getTransactionById.owner as any)?._id) {
          stepControlValue = 1;
        }

        setStepControl(stepControlValue);
      } catch (error) {
        // Error handling for transaction
      } finally {
        setShowModal(true);
      }
    },
    [
      refetchById,
      searchClientByOwner,
      setClient,
      setPropertyId,
      setData,
      setHasPendingChanges,
      setCurrentStep,
      setStepControl,
    ],
  );

  const createTransactionPayload = useCallback(
    (status: createTransactionStatus) => {
      // Validar y crear fecha
      const startDate = data?.leaseDetails?.startDate;
      let timestamp = "";

      if (startDate && typeof startDate === "string") {
        // Si startDate es string, usarlo directamente
        timestamp = startDate;
      } else if (
        startDate &&
        typeof startDate === "object" &&
        startDate !== null &&
        "year" in startDate
      ) {
        // Si startDate es objeto con propiedades year, month, day
        const dateObj = startDate as {
          year: number;
          month: number;
          day: number;
        };
        const date = new Date(dateObj.year, dateObj.month - 1, dateObj.day);
        timestamp = date.getTime().toString();
      }

      return {
        type: data.type,
        productId: data.rental.policyProductId || null,
        owner: data.owners.owner.ownerId || null,
        rentalProperty: data.property.id || null,

        leaseDetails: {
          startDate: timestamp,
          durationInMonths: data.leaseDetails.durationInMonths,
          monthlyRent: data.leaseDetails.monthlyRent,
          amount: Number(data.rental.amount),
          securityDeposit: {
            isRequired: data.leaseDetails.securityDeposit.required,
            amount: data.leaseDetails.securityDeposit.amount,
            additional: data.leaseDetails.securityDeposit.additional,
          },
          propertyUse: data.leaseDetails.propertyUse,
          specificUse: data.leaseDetails.specificUse,
          customClauses: {
            attachInventory: data.leaseDetails.customClauses.attachInventory,
            lateFees: data.leaseDetails.customClauses.lateFees,
            maintenanceAmount: Number(
              data.leaseDetails.customClauses.maintenanceAmount,
            ),
            maintenanceFeeIncluded:
              data.leaseDetails.customClauses.maintenanceFeeIncluded,
            monthlyPercentage:
              data.leaseDetails.customClauses.monthlyPercentage,
            noParkingNumber: data.leaseDetails.customClauses.noParkingNumber,
            otherSpecifications:
              data.leaseDetails.customClauses.otherSpecifications,
            parking: data.leaseDetails.customClauses.parking,
            parkingSpaceNumber:
              data.leaseDetails.customClauses.parkingSpaceNumber,
            petsAllowed: data.leaseDetails.customClauses.petsAllowed,
            useOfCommonAreas: data.leaseDetails.customClauses.useOfCommonAreas,
          },
        },
        formStatus: {
          index: 0,
          incompleteStep: "0",
          pendingFormStep: false,
        },
        status,
      };
    },
    [data],
  );

  // Helper function para limpiar estado después de crear transacción
  const cleanupAfterTransaction = useCallback(() => {
    // Resetear steps
    setStepControl(0);
    setCurrentStep(0);

    // Limpiar estados del store a valores por defecto
    setData({
      id: "",
      email: "",
      type: TransactionType.LEGAL_POLICIES,
      owner: {
        ownerType: OwnerEntityEnum.CLIENT,
      },
      rental: {
        amount: undefined,
        policyProductId: null,
      },
      property: {
        PropertyType: PropertyType.HOME,
        id: null,
      },
      leaseDetails: {
        monthlyRent: undefined,
        startDate: null,
        durationInMonths: undefined,
        propertyUse: PropertyUseType.HOUSE,
        specificUse: "",
        securityDeposit: {
          required: true,
          amount: undefined,
          additional: undefined,
        },
        customClauses: {
          attachInventory: false,
          lateFees: false,
          maintenanceFeeIncluded: MaintenanceFeeIncludedType.INCLUDED,
          maintenanceAmount: undefined,
          monthlyPercentage: "",
          parking: false,
          noParkingNumber: false,
          parkingSpaceNumber: "",
          petsAllowed: false,
          useOfCommonAreas: false,
          otherSpecifications: "",
        },
      },
      step: {
        incompleteStep: "",
        index: 0,
        pendingFormStep: false,
      },
      owners: {
        type: "LANDLORD",
        owner: {
          type: "CLIENT",
          ownerId: null,
          typeRef: "Client",
          bankDetails: {
            accountHolder: "",
            accountNumber: "",
            bank: "",
            clabe: "",
            isCashPayment: false,
          },
        },
      },
    });

    // Limpiar otros estados del store
    setClient(null);
    setPropertyId(null);
    setProperty(null);

    // Refetch y cerrar

    refetchTransactions();

    if (onCloseRef.current) {
      onCloseRef.current();
    } else {
      // Fallback: usar la función global que usa setShowModal
      if ((window as any).forceCloseModal) {
        (window as any).forceCloseModal();
      } else {
        setShowModal(false);
      }
    }
  }, [
    setStepControl,
    setCurrentStep,
    setData,
    setClient,
    setPropertyId,
    setProperty,
    refetchTransactions,
    setShowModal,
  ]);

  const handleCreateTransaction = useCallback(async () => {
    try {
      setCreateTransactionLoading(true);

      const isUpdate = !!data.id;

      const payload = createTransactionPayload(createTransactionStatus.NEW);

      // Si es update (viene de TransactionAserta), calcular amount del plan BLACK
      if (isUpdate && data.leaseDetails.monthlyRent) {
        try {
          const plansData = await cotizador.cotizarRGP(
            data.leaseDetails.monthlyRent,
            true,
          );
          const blackPlan = plansData?.find((p: any) => p.plan === "R_BLACK");
          if (blackPlan?.conIVA) {
            payload.leaseDetails = {
              ...payload.leaseDetails,
              amount: blackPlan.conIVA,
            };
          }
          // Obtener productId del plan BLACK
          const blackProduct = (productsData as any)?.getRgpProducts?.find(
            (p: any) => p.cotizador === "R_BLACK",
          );
          if (blackProduct?.id) {
            payload.productId = blackProduct.id;
          }
        } catch (e) {
          console.warn("Error calculando amount BLACK:", e);
        }
      }

      let result;
      // Al crear, llevar al usuario al detalle de la nueva operación
      let createdTransactionId: string | null = null;
      if (isUpdate) {
        result = await updateTransaction[0]({
          variables: {
            input: {
              transactionId: data.id,
              data: payload,
            },
          },
        });
      } else {
        const createResult = await createTransaction[0]({
          variables: {
            input: payload,
          },
        });
        result = createResult;
        createdTransactionId =
          createResult.data?.createTransaction?.id ?? null;
      }

      const { errors } = result;
      if (errors?.length) {
        showToast({
          type: "danger",
          title: "Error",
          description: `No se pudo ${
            isUpdate ? "actualizar" : "crear"
          } la transacción`,
        });
        return; // No ejecutar cleanup si hay error
      }

      showToast({
        type: "success",
        title: "Éxito",
        description: `Transacción ${
          isUpdate ? "actualizada" : "creada"
        } correctamente`,
      });

      // Usar setTimeout para asegurar que el toast se muestre antes de cerrar
      setTimeout(() => {
        cleanupAfterTransaction();
        if (createdTransactionId) {
          navigate(`/transactions/${createdTransactionId}`);
        }
      }, 100);
    } catch (error) {
      showToast({
        type: "danger",
        title: "Error",
        description: "Ocurrió un error inesperado al procesar la transacción",
      });
    } finally {
      setCreateTransactionLoading(false);
    }
  }, [
    data,
    createTransactionPayload,
    updateTransaction,
    createTransaction,
    cleanupAfterTransaction,
    showToast,
    navigate,
  ]);

  const handleCreateDraftTransaction = useCallback(async () => {
    try {
      setCreateTransactionLoading(true);

      // Crear payload base y modificar para draft
      const payload = createTransactionPayload(createTransactionStatus.DRAFT);

      // Modificar formStatus para draft
      payload.formStatus = {
        index: stepControl,
        incompleteStep: stepsControlValues[stepControl]?.label || "",
        pendingFormStep: true,
      };

      const { errors } = await createTransaction[0]({
        variables: {
          input: payload,
        },
      });

      if (errors?.length) {
        throw new Error("No se pudo crear el borrador de transacción");
      }
    } catch (error) {
      // Error handling for draft creation
    } finally {
      setCreateTransactionLoading(false);
      setShowCloseConfirmation(false);
      cleanupAfterTransaction();
      setStepControl(0);
      setCurrentStep(0);
      refetchTransactions();
      onCloseRef.current?.();
    }
  }, [
    createTransactionPayload,
    stepControl,
    createTransaction,
    refetchTransactions,
  ]);

  const formOperation = useForm<TransactionInput>({ mode: "onTouched" });
  const formTramite = useForm<TransactionInput>({ mode: "onChange" });

  // Reinicia el estado LOCAL del flujo (selecciones y formularios RHF) de esta
  // instancia, para que al reabrir se cree una operación desde cero. El store y
  // los steps se reinician aparte en cleanupAfterTransaction / handleConfirmClose.
  const resetFlowState = useCallback(() => {
    setSelectedOperation("0");
    setSelectedType("0");
    setSelectedPlan("0");
    setSelectedProperty("0");
    setSearchValue("");
    setHasPendingChanges(false);
    setShowCloseConfirmation(false);
    setShowBlackPlanConfirmation(false);
    formOperation.reset();
    formTramite.reset();
  }, [formOperation, formTramite]);

  const handleRequestClose = () => {
    setShowCloseConfirmation(true);
  };

  const handleConfirmClose = () => {
    setCurrentStep(0);
    setStepControl(0);
    setData((prev) => ({
      ...prev,
      id: "",
      email: "",
      owner: {
        ownerType: OwnerEntityEnum.CLIENT,
      },
      owners: {
        type: "LANDLORD",
        owner: {
          type: "CLIENT",
          ownerId: "",
          typeRef: "Client",
          bankDetails: {
            accountHolder: "",
            accountNumber: "",
            bank: "",
            clabe: "",
            isCashPayment: false,
          },
        },
      },
      property: {
        PropertyType: "",
        id: "",
      },
      rental: {
        amount: undefined,
        policyProductId: "",
      },
      step: {
        incompleteStep: "",
        index: 0,
        pendingFormStep: false,
      },
    }));
    setShowCloseConfirmation(false);

    onCloseRef.current?.();
  };

  const handleCancelClose = () => {
    setShowCloseConfirmation(false);
  };

  const handleBackClick = () => {
    if (stepControl > 0) {
      setStepControl(stepControl - 1);
      return;
    }
    // En edición no se regresa a los pasos previos de la operación (póliza,
    // tipo de inmueble): el flujo vive en "Propietario e inmueble", así que
    // "Regresar" en el primer sub-paso cierra el flujo en vez de retroceder.
    if (data.id) {
      handleRequestClose();
      return;
    }
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    } else {
      handleRequestClose();
    }
  };

  const handleContinueClick = () => {
    // Validar según el step actual
    // currentStep 2 = step_3 = StepBodyPolicy (Policy step) — solo para pólizas jurídicas
    if (currentStep === 2 && data.type === TransactionType.LEGAL_POLICIES) {
      const rentAmount = data.rental.amount;
      const hasValidAmount = rentAmount != null && rentAmount > 0;
      const hasSelectedPolicy =
        data.rental.policyProductId != null &&
        data.rental.policyProductId !== "";

      if (!hasValidAmount || !hasSelectedPolicy) {
        // Activar validación visual en el componente
        if ((window as any).triggerPolicyValidation) {
          (window as any).triggerPolicyValidation();
        }

        // Priorizar el error del monto (más básico)
        if (!hasValidAmount) {
          try {
            formCotization.trigger("rentAmount");
            formCotization.setFocus("rentAmount");
          } catch (error) {
            console.warn("Error triggering form validation:", error);
          }
          showToast({
            type: "warning",
            title: "Monto requerido",
            description:
              "Debe ingresar un monto de renta mayor a 0 para continuar",
          });
        } else if (!hasSelectedPolicy) {
          // Solo mostrar error de póliza si el monto es válido
          showToast({
            type: "warning",
            title: "Póliza requerida",
            description: "Debe seleccionar una póliza para continuar",
          });
        }

        return;
      }

      // Verificar si se seleccionó el plan Black
      const selectedPlanId = (window as any).getSelectedPlan?.();
      if (selectedPlanId === "R_BLACK") {
        setShowBlackPlanConfirmation(true);
        return;
      }
    }

    // Avanzar al siguiente paso
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
  };

  const handleConfirmBlackPlan = () => {
    setShowBlackPlanConfirmation(false);
    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);
  };

  const handleCancelBlackPlan = () => {
    setShowBlackPlanConfirmation(false);
  };

  const handleEditClick = (operationId: string) => {
    takeTransaction(operationId);
  };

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

      // Esperar un poco antes de refrescar para asegurar que la eliminación se complete
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Refrescar la lista de transacciones
      await refetchTransactions();
    } catch (error) {
      // Error handling for deletion
    } finally {
      onCloseDeleteTransaction();
      setDeleteTransactionLoading(false);
    }
  }, [deleteTransaction, onCloseDeleteTransaction, refetchTransactions]);

  const handleDropdownAction = (actionKey: string, operationId?: string) => {
    switch (actionKey) {
      case "edit-operation":
        if (!operationId) return;
        handleEditClick(operationId);
        break;
      case "delete-operation":
        if (!operationId) return;
        idTransactionRef.current = operationId;
        onOpenDeleteTransaction();
        break;
      default:
        break;
    }
  };

  // Exponer la función de crear transacción globalmente
  useEffect(() => {
    (window as any).executeCreateTransaction = handleCreateTransaction;
  }, [handleCreateTransaction]);

  // Exponer la función de cerrar modal globalmente
  useEffect(() => {
    (window as any).forceCloseModal = () => {
      setShowModal(false);

      // También intentar con onClose como fallback
      if (onClose) {
        onClose();
      }
    };
  }, [onClose, setShowModal]);

  const stepsByOperation: Record<string, Step[]> = {
    [TransactionType.LEGAL_POLICIES]: getStepsOperation({
      currentStep,
      setCurrentStep,
      selectedType,
      setSelectedType,
      selectedPlan,
      setSelectedPlan,
      selectedProperty,
      setSelectedProperty,
      searchValue,
      setSearchValue,
      setStepControl,
      form: formOperation,
      handleBackClick,
      handleContinueClick,
      handleRequestClose,
      handleConfirmClose,
      handleCreateTransaction,
      createTransactionLoading,
      ...operationHandlers,
    }),
    [TransactionType.RPP_PROCEDURES]: getStepsTramites({
      currentStep,
      setCurrentStep,
      selectedType,
      setSelectedType,
      selectedPlan,
      setSelectedPlan,
      selectedProperty,
      setSelectedProperty,
      searchValue,
      setSearchValue,
      stepControl,
      setStepControl,
      form: formTramite,
      handleBackClick,
      handleContinueClick,
      onClose: onCloseRef.current || (() => {}),
    }),
  };

  return {
    deleteTransactionLoading,
    showModal,
    setShowModal,
    takeTransaction,
    handleDropdownActionEdit: handleDropdownAction,
    handleCreateDraftTransaction,
    stepControl,
    selectedOperation,
    setSelectedOperation,
    showCloseConfirmation,
    hasPendingChanges,
    formOperation,
    formTramite,
    searchValue,
    setSearchValue,
    stepsByOperation,
    handleRequestClose,
    handleConfirmClose,
    handleCancelClose,
    handleBackClick,
    handleContinueClick,
    setCurrentStep,
    setStepControl,
    setShowCloseConfirmation,
    setHasPendingChanges,
    handleCreateTransaction,
    createTransactionLoading,
    isOpenDeleteTransaction,
    handleDeleteClick,
    onOpenDeleteTransaction,
    onOpenChangeDeleteTransaction,
    onCloseDeleteTransaction,
    idTransaction,
    showBlackPlanConfirmation,
    handleConfirmBlackPlan,
    handleCancelBlackPlan,
    resetFlowState,
  };
};
