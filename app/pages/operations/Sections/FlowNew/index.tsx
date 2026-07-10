import { StepHeader } from "./components/StepHeader";
import { StepFooter } from "./components/StepFooter";
import {
  StepBodyPolicy,
  StepBodyOwnerType,
  StepBodyTypeProperty,
  StepBodyClient,
} from "./components/bodys";
import {
  breadcrumbItems,
  cardsDataTypes,
  cardsDataProperty,
  GenerateStepsProps,
  Step,
} from "../../utils";
import { useTransactionStore } from "~/store/TransactionStore";

interface StepsOperationHandlers {
  handleCreateClient: () => Promise<void>;
  handleCreateProperty: () => Promise<void>;
  handleAdvanceFromStep1: () => void;
  handleValidateAndCreateTransaction: () => Promise<void>;
  createClientLoading: boolean;
  createPropertyLoading: boolean;
  stepControl: number;
  disabledNext: boolean;
}

// Hooks
export { useOperationHandlers } from "./hooks/useOperationHandlers";

// Components
export { default as OperationsFlow } from "./components/OperationsFlow";
export { default as CloseModal } from "./components/CloseModal";
export { default as PropertyExistent } from "./components/PropertyExistent";
export { default as PropertyCreate } from "./components/PropertyCreate";
export { default as TransactionCreate } from "./components/TransactionCreate";
export { default as ShareModal } from "./components/ShareModal";
export { CustomModal } from "./components/DataProperty";

// Steps
export { getStepsTramites } from "./steps/getStepsTramites";

export const getStepsOperation = (
  props: GenerateStepsProps & StepsOperationHandlers,
): Step[] => {
  const {
    handleBackClick,
    handleConfirmClose,
    handleContinueClick,
    handleRequestClose,
    createTransactionLoading,
    handleCreateClient,
    handleAdvanceFromStep1,
    handleValidateAndCreateTransaction,
    createClientLoading,
    createPropertyLoading,
    stepControl,
    disabledNext,
  } = props;
  const { data } = useTransactionStore();
  // En edición (hay una transacción cargada) los botones cambian de texto.
  const isEditMode = !!data.id;

  let handle = null;

  switch (stepControl) {
    case 0:
      handle = handleCreateClient;
      break;
    case 1:
      handle = handleAdvanceFromStep1;
      break;
    case 2:
      handle = handleValidateAndCreateTransaction;
      break;
    default:
      handle = handleConfirmClose;
      break;
  }

  return [
    {
      id: "step_2",
      header: <StepHeader breadcrumbItems={breadcrumbItems} />,
      body: <StepBodyTypeProperty cards={cardsDataTypes} />,
      footer: (
        <StepFooter
          onBack={handleBackClick}
          onNext={handleContinueClick}
          disabledNext={false}
        />
      ),
    },
    {
      id: "step_3",
      header: <StepHeader breadcrumbItems={breadcrumbItems} />,
      body: <StepBodyPolicy />,
      footer: (
        <StepFooter
          onBack={handleBackClick}
          onNext={handleContinueClick}
          disabledNext={false}
        />
      ),
    },
    {
      id: "step_4",
      header: <StepHeader breadcrumbItems={breadcrumbItems} />,
      body: <StepBodyOwnerType cards={cardsDataProperty} />,
      footer: (
        <StepFooter
          onBack={handleBackClick}
          onNext={handleContinueClick}
          disabledNext={!data.owner.ownerType}
        />
      ),
    },
    {
      id: "step_5",
      header: <StepHeader breadcrumbItems={breadcrumbItems} />,
      body: <StepBodyClient onClose={handleConfirmClose} />,
      footer: (
        <StepFooter
          onBack={stepControl === 0 ? handleBackClick : handleRequestClose}
          onNext={handle}
          disabledNext={disabledNext}
          disabledBack={
            stepControl === 0 ? false : !data.owners.owner.ownerId
          }
          nextTitle={
            stepControl === 2
              ? isEditMode
                ? "Editar operación"
                : "Crear operación"
              : "Siguiente"
          }
          backTitle={
            stepControl === 0
              ? "Regresar"
              : isEditMode
              ? "Cancelar"
              : "Guardar y completar luego"
          }
          loading={
            createClientLoading ||
            createPropertyLoading ||
            createTransactionLoading
          }
        />
      ),
    },
  ];
};
