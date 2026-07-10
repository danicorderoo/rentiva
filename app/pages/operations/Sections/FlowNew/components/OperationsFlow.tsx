import { ModalCustom, SelectableIconCard } from "~/components";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { cardsData } from "../../../utils";
import { useTransitionsPage } from "~/pages/singles/useTransitionsPage";
import { useTransactionStore } from "~/store/TransactionStore";
import { TransactionType } from "~/api/transactions/types";
import CloseModal from "./CloseModal";
import { useOperationHandlers } from "../hooks/useOperationHandlers";
import { StepFooter } from "./StepFooter";
import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { useMutation } from "@apollo/client/index";
import { CREATE_ASERTA_TRANSACTION } from "~/api/aserta/mutations";
import type {
  CreateAsertaTransactionResponse,
  CreateAsertaTransactionVariables,
} from "~/api/aserta/types";
import { useToast } from "~/hooks";
import { useNavigate } from "@remix-run/react";

const OperationsFlow = ({
  open,
  onClose,
  transactionId,
}: {
  open: boolean;
  onClose: () => void;
  transactionId?: string;
}) => {
  const {
    stepsByOperation,
    showCloseConfirmation,
    handleRequestClose,
    handleConfirmClose,
    handleCancelClose,
    handleBackClick,
    handleContinueClick,
    handleCreateDraftTransaction,
    showBlackPlanConfirmation,
    handleConfirmBlackPlan,
    handleCancelBlackPlan,
    resetFlowState,
    setCurrentStep,
    setStepControl,
  } = useTransitionsPage(onClose);
  const { data, setData, step: currentStep } = useTransactionStore();
  const { stepControl } = useOperationHandlers();
  const [blackPlanStep, setBlackPlanStep] = useState(0);

  // Reinicio del flujo entre operaciones. El patrón de instancias múltiples +
  // window.executeCreateTransaction hace que cleanupAfterTransaction a veces no
  // reinicie el paso de ESTA instancia, así que lo forzamos aquí:
  // - al ABRIR una operación NUEVA (sin data.id = no es edición) empezamos en 0;
  // - al CERRAR limpiamos el estado local para la próxima vez.
  const prevOpenRef = useRef(open);
  useEffect(() => {
    const wasOpen = prevOpenRef.current;
    prevOpenRef.current = open;

    if (open && !wasOpen && !data.id) {
      setCurrentStep(0);
      setStepControl(0);
      resetFlowState();
    }

    if (!open && wasOpen) {
      resetFlowState();
    }
  }, [open, data.id, resetFlowState, setCurrentStep, setStepControl]);
  const [sendingInvite, setSendingInvite] = useState(false);
  const emailForm = useForm<{ tenantEmail: string }>({ mode: "onChange" });
  const [createAsertaTransaction] = useMutation<
    CreateAsertaTransactionResponse,
    CreateAsertaTransactionVariables
  >(CREATE_ASERTA_TRANSACTION);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const resetBlackPlanModal = () => {
    setBlackPlanStep(0);
    emailForm.reset();
  };

  const handleSendInvite = emailForm.handleSubmit(async ({ tenantEmail }) => {
    try {
      setSendingInvite(true);
      const result = await createAsertaTransaction({
        variables: {
          data: {
            email: tenantEmail,
            rent: Number(data.rental.amount) ?? 0,
          },
        },
      });
      const transactionId = result.data?.createAsertaTransaction?.transactionId;
      showToast({
        type: "success",
        title: "Invitación enviada",
        description: `Se envió el correo a ${tenantEmail}`,
      });
      handleConfirmBlackPlan();
      resetBlackPlanModal();
      if (transactionId) {
        navigate(`/transactions/${transactionId}`);
      }
    } catch {
      showToast({
        type: "danger",
        title: "Error",
        description: "No se pudo enviar la invitación",
      });
    } finally {
      setSendingInvite(false);
    }
  });

  const steps = [
    {
      id: "step_1",
      header: (
        <div className="flex flex-col justify-between w-full">
          <AtTypographic level="p" color="neutral1">
            Nueva operación
          </AtTypographic>
        </div>
      ),
      body: (
        <>
          <AtTypographic level="span" color="neutral4">
            Selecciona la operación que deseas para continuar
          </AtTypographic>
          <div className="gap-4 grid grid-cols-2 mt-8">
            {cardsData.map((card) => (
              <SelectableIconCard
                key={card.id}
                id={card.id}
                title={card.title}
                description={card.description}
                isSelected={data.type === card.id}
                onSelect={() =>
                  setData({ ...data, type: card.id as TransactionType })
                }
                icon={card.icon}
              />
            ))}
          </div>
        </>
      ),
      footer: (
        <>
          <AtButton
            variant="ghost"
            color="blue4"
            onPress={handleConfirmClose}
            className="bg-light-neutral9 w-fit text-light-blue1"
          >
            Cancelar
          </AtButton>
          <AtButton
            variant="solid"
            color="blue4"
            onPress={handleContinueClick}
            className="bg-light-blue4 w-fit text-light-neutral9"
            isDisabled={data.type === null}
          >
            Siguiente
          </AtButton>
        </>
      ),
    },
  ];

  const fullSteps = [
    ...steps,
    ...(stepsByOperation[data.type as TransactionType] || []),
  ];

  if (!open) return null;

  const handleCloseFlow = () => {
    if (currentStep <= 4 && !data.owners.owner.ownerId) {
      handleConfirmClose();
      return;
    }
    handleRequestClose();
  };

  const infoBody = (
    <div className="flex flex-col justify-around gap-6 h-full">
      <AtTypographic level="p">
        Estás eligiendo la póliza Plan integral + Seguro de renta que incluye
        Seguro de rentas respaldado por la afianzadora Fidenza Fianzas.
      </AtTypographic>
      <AtTypographic level="p">
        Para poder ofrecer este seguro al propietario, el inquilino deberá
        completar un formulario que le enviaremos por correo electrónico.
      </AtTypographic>
      <AtTypographic level="p">
        En este formulario, el inquilino deberá:
        <ul className="pl-5 font-normal list-disc">
          <li>Aceptar los términos y condiciones de Fidenza.</li>
          <li>Aceptar el aviso de privacidad y el uso de datos personales.</li>
          <li>
            Autorizar la consulta y validación de su información para evaluar si
            procede el Seguro de Rentas.
          </li>
        </ul>
      </AtTypographic>
      <AtTypographic level="span" className="bg-light-neutral8 p-4 rounded-lg">
        Si Fidenza no autoriza el Seguro de Rentas, la operación podrá continuar
        únicamente con la póliza jurídica de Rentiva.
      </AtTypographic>
    </div>
  );

  return (
    <div className="w-full h-full">
      <CloseModal
        isOpen={showCloseConfirmation}
        onCancel={handleCancelClose}
        onClose={handleConfirmClose}
        onConfirm={handleCreateDraftTransaction}
      />
      <ModalCustom
        isOpen={showBlackPlanConfirmation}
        onClose={() => {
          handleCancelBlackPlan();
          resetBlackPlanModal();
        }}
        stepControl={blackPlanStep}
        fullSteps={[
          {
            id: "black-plan-0",
            header: (
              <AtTypographic level="p">Plan integral + Seguro de renta</AtTypographic>
            ),
            body: infoBody,
            footer: (
              <StepFooter
                onBack={() => {
                  handleCancelBlackPlan();
                  resetBlackPlanModal();
                }}
                backTitle="Cancelar"
                onNext={() => setBlackPlanStep(1)}
                disabledNext={false}
              />
            ),
          },
          {
            id: "black-plan-1",
            header: (
              <AtTypographic level="p">Plan integral + Seguro de renta</AtTypographic>
            ),
            body: (
              <div className="flex flex-col justify-around gap-6 h-full">
                {infoBody}
                <OrForm
                  form={emailForm}
                  inputs={[
                    {
                      type: "text",
                      name: "tenantEmail",
                      inputMode: "email",
                      variant: "bordered",
                      labeled: {
                        label: {
                          title: "Correo electrónico del inquilino",
                        },
                      },
                      placeholder: "correo@ejemplo.com",
                      rules: {
                        required: "El correo es requerido",
                        pattern: {
                          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                          message: "Ingresa un correo válido",
                        },
                      },
                    },
                  ]}
                />
              </div>
            ),
            footer: (
              <StepFooter
                onBack={() => setBlackPlanStep(0)}
                onNext={handleSendInvite}
                disabledNext={!emailForm.formState.isValid || sendingInvite}
                nextTitle="Enviar correo al inquilino"
                loading={sendingInvite}
              />
            ),
          },
        ]}
        widthClass="max-w-[500px]"
      />

      <ModalCustom
        isOpen={open}
        onClose={handleCloseFlow}
        fullSteps={fullSteps}
        stepControl={currentStep}
        isDismissable={false}
      />
    </div>
  );
};

export default OperationsFlow;
