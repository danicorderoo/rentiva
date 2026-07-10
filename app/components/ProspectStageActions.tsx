import { useState } from "react";
import { useParams } from "@remix-run/react";
import { ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { useDisclosure } from "@heroui/modal";
import { AtButton, AtModal, AtTypographic } from "~/lib/atomic";
import { useToast, useTransaction } from "~/hooks";
import {
  ProspectData,
  FisicProspect,
  MoralProspect,
} from "~/api/prospect/types";
import { TransactionInvestigationStatus } from "~/api/transactions/types";
import { isPartyComplete } from "~/utils/prospectCompletion";
import PolicyPaymentModal from "./PolicyPaymentModal";
import RejectProspectModal from "./RejectProspectModal";

interface ProspectStageActionsProps {
  prospect: ProspectData;
  hasOwnerData?: boolean;
  paymentStatus?: "pending" | "link_sent" | "paid";
  policyPaymentStatus?: "pending" | "link_sent" | "paid";
  hasReadContract?: boolean;
  ownerId?: string;
  totalPolicy?: number;
  anticipoPagado?: number;
  onPaymentStatusChange?: () => void;
  onProspectDeleted?: () => void;
}

/**
 * Acciones de etapa de un prospecto (pago del anticipo → investigación →
 * link de pago de la póliza → revisión del contrato), pensadas para mostrarse
 * a nivel de panel (al fondo de la lista de prospectos), análogo al botón
 * "Pago de anticipo" de TransactionAserta. Solo aparecen cuando inquilino,
 * fiador y obligado(s) están completos (ver `isPartyComplete`).
 */
export default function ProspectStageActions({
  prospect,
  hasOwnerData = false,
  paymentStatus = "pending",
  policyPaymentStatus = "pending",
  hasReadContract = false,
  ownerId,
  totalPolicy = 10000,
  anticipoPagado = 1500,
  onPaymentStatusChange,
  onProspectDeleted,
}: ProspectStageActionsProps) {
  const { operationId: transactionId } = useParams();
  const { showToast } = useToast();
  const {
    pagoAnticipo,
    transactionInvestigatioResponse,
    setPolicyPaymentSplit,
    getTransactionById,
    generateLeaseAgreement,
    markContractAsRead,
  } = useTransaction();

  const {
    isOpen: isOpenPagoModal,
    onOpen: onOpenPagoModal,
    onClose: onClosePagoModal,
  } = useDisclosure();
  const [showRejectConfirm, setShowRejectConfirm] = useState(false);
  const [showPolicyPaymentModal, setShowPolicyPaymentModal] = useState(false);

  const [isSendingPayment, setIsSendingPayment] = useState(false);
  const [isRejecting, setIsRejecting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [isSendingPolicyPayment, setIsSendingPolicyPayment] = useState(false);
  const [isGeneratingPreview, setIsGeneratingPreview] = useState(false);
  const [isMarkingAsRead, setIsMarkingAsRead] = useState(false);

  // Mínimo requerido para habilitar el pago: inquilino + dueño + al menos un
  // obligado solidario + fiador, todos completos.
  const allDataComplete =
    isPartyComplete(prospect) &&
    hasOwnerData &&
    (prospect.obligadosSolidarios?.length ?? 0) > 0 &&
    prospect.obligadosSolidarios!.every((o) => isPartyComplete(o)) &&
    isPartyComplete(prospect.guarantor);

  const prospectName =
    prospect.prospectType === "Client"
      ? `${(prospect.prospect as FisicProspect).name || ""} ${
          (prospect.prospect as FisicProspect).surename || ""
        }`.trim()
      : (prospect.prospect as MoralProspect).legalName || "";

  const handleConfirmPagoAnticipo = async () => {
    try {
      setIsSendingPayment(true);
      const result = await pagoAnticipo[0]({
        variables: {
          input: { idTransaction: transactionId!, idProspect: prospect._id },
        },
      });

      if (result.data?.advancePayment) {
        if (onPaymentStatusChange) onPaymentStatusChange();
        showToast({
          type: "success",
          title: "Link de pago enviado",
          description: "El link de pago ha sido enviado exitosamente",
        });
        onClosePagoModal();
      }
    } catch (error: any) {
      console.error("Error sending payment link:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo enviar el link de pago",
      });
    } finally {
      setIsSendingPayment(false);
    }
  };

  const handleRejectProspect = async () => {
    try {
      setIsRejecting(true);
      await transactionInvestigatioResponse[0]({
        variables: {
          input: {
            transactionId: transactionId!,
            prospectId: prospect._id,
            response: TransactionInvestigationStatus.REJECTED,
          },
        },
      });
      showToast({
        type: "success",
        title: "Prospecto rechazado",
        description: "El prospecto ha sido rechazado exitosamente",
      });
      if (onProspectDeleted) onProspectDeleted();
    } catch (error: any) {
      console.error("Error rejecting prospect:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo rechazar el prospecto",
      });
    } finally {
      setShowRejectConfirm(false);
      setIsRejecting(false);
    }
  };

  // Aprueba (acepta) al prospecto con la mutation de investigación. Es lo único
  // que necesita el contrato: marca al prospecto como ACCEPTED. No fija la fecha
  // de la operación (esa se define al crear/editar la renta).
  const handleApproveProspect = async () => {
    try {
      setIsApproving(true);
      await transactionInvestigatioResponse[0]({
        variables: {
          input: {
            transactionId: transactionId!,
            prospectId: prospect._id,
            response: TransactionInvestigationStatus.ACCEPTED,
          },
        },
      });

      showToast({
        type: "success",
        title: "Prospecto aprobado",
        description: "El prospecto fue aceptado en la investigación.",
      });
      if (onPaymentStatusChange) onPaymentStatusChange();
      if (onProspectDeleted) onProspectDeleted();
    } catch (error: any) {
      console.error("Error approving prospect:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo aprobar el prospecto",
      });
    } finally {
      setIsApproving(false);
    }
  };

  const handlePolicyPaymentConfirm = async (
    prospectPercentage: number,
    ownerPercentage: number,
  ) => {
    try {
      setIsSendingPolicyPayment(true);
      await setPolicyPaymentSplit[0]({
        variables: {
          input: {
            idTransaction: transactionId!,
            prospect: {
              idProspect: prospect._id,
              percentage: prospectPercentage,
            },
            owner: { idOwner: ownerId!, percentage: ownerPercentage },
          },
        },
      });

      await getTransactionById.refetch({ getTransactionByIdId: transactionId! });

      showToast({
        type: "success",
        title: "Link de pago enviado",
        description: "El link de pago de la póliza ha sido enviado exitosamente",
      });
      setShowPolicyPaymentModal(false);
      if (onProspectDeleted) onProspectDeleted();
    } catch (error: any) {
      console.error("Error sending policy payment link:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo enviar el link de pago",
      });
    } finally {
      setIsSendingPolicyPayment(false);
    }
  };

  const handleMarkContractAsRead = async () => {
    try {
      setIsMarkingAsRead(true);
      await markContractAsRead[0]({
        variables: { transactionId: transactionId! },
      });
      showToast({
        type: "success",
        title: "Contrato revisado",
        description: "El contrato ha sido marcado como revisado",
      });
      if (onPaymentStatusChange) onPaymentStatusChange();
      if (onProspectDeleted) onProspectDeleted();
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error",
        description:
          error.message || "No se pudo marcar el contrato como revisado",
      });
    } finally {
      setIsMarkingAsRead(false);
    }
  };

  const handleGeneratePreview = async () => {
    try {
      setIsGeneratingPreview(true);
      const result = await generateLeaseAgreement[0]({
        variables: {
          trasactionId: transactionId!,
          dateSignature: new Date().toISOString().split("T")[0],
        },
      });
      const url = result.data?.generateLeaseAgreement;
      if (url) window.open(url, "_blank");
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo generar la vista previa",
      });
    } finally {
      setIsGeneratingPreview(false);
    }
  };

  // Sin las partes completas no hay nada que mostrar.
  if (!allDataComplete) return null;

  return (
    <>
      {/* Etapa 1: investigación (rechazar / aprobar). Es el paso que marca al
          prospecto como ACEPTADO (mutation transactionInvestigatioResponse),
          requisito para generar el contrato. Se mantiene disponible mientras la
          póliza no esté pagada — no se oculta por `hasStartDate`, porque la
          fecha puede venir pre-fijada al crear la operación y aun así faltar la
          aceptación. */}
      {policyPaymentStatus !== "paid" && (
        <div className="flex flex-1 gap-4">
          <AtButton
            size="md"
            variant="flat"
            color="blue4"
            onClick={() => setShowRejectConfirm(true)}
            disabled={isRejecting || isApproving}
            fullWidth
          >
            Rechazar prospecto
          </AtButton>
          <AtButton
            size="md"
            variant="solid"
            color="blue4"
            onClick={handleApproveProspect}
            isLoading={isApproving}
            disabled={isRejecting || isApproving}
            fullWidth
          >
            Aprobar prospecto
          </AtButton>
        </div>
      )}

      {/* Etapa 2: pago del anticipo (tras aceptar al prospecto). */}
      {(paymentStatus === "pending" || paymentStatus === "link_sent") && (
        <AtButton
          size="md"
          variant="solid"
          color="blue4"
          className="rounded-lg text-sm"
          onClick={onOpenPagoModal}
          fullWidth
        >
          Pagar anticipo
        </AtButton>
      )}

      {/* Etapa 3: link de pago de la póliza */}
      {paymentStatus === "paid" && policyPaymentStatus !== "paid" && (
        <AtButton
          size="md"
          variant="solid"
          color="blue4"
          onClick={() => setShowPolicyPaymentModal(true)}
          fullWidth
        >
          Enviar link de pago
        </AtButton>
      )}

      {/* Etapa 4: revisión / vista previa del contrato. Se oculta una vez
          revisado (`hasReadContract`): a partir de ahí toma el relevo el paso
          "Firma" (ver SignatureStage). */}
      {paymentStatus === "paid" &&
        policyPaymentStatus === "paid" &&
        !hasReadContract && (
          <div className="flex flex-col flex-1 gap-4">
            <AtButton
              size="md"
              variant="solid"
              color="blue4"
              onClick={handleMarkContractAsRead}
              isLoading={isMarkingAsRead}
              fullWidth
            >
              Revisión de contrato
            </AtButton>
            <AtButton
              size="md"
              variant="flat"
              color="blue4"
              onClick={handleGeneratePreview}
              isLoading={isGeneratingPreview}
              fullWidth
            >
              Vista previa del contrato
            </AtButton>
          </div>
        )}

      {/* Modal de confirmación de pago del anticipo */}
      <AtModal size="md" isOpen={isOpenPagoModal} onOpenChange={onClosePagoModal}>
        <ModalContent>
          <ModalBody className="p-6">
            <div className="flex justify-between items-start mb-4">
              <AtTypographic level="h2" color="neutral1">
                Pago del anticipo
              </AtTypographic>
            </div>
            <AtTypographic level="p" color="neutral2">
              ¿Desea enviar el link de pago del anticipo al inquilino{" "}
              {prospectName}?
            </AtTypographic>
          </ModalBody>
          <ModalFooter className="gap-2 p-6 pt-0">
            <AtButton
              variant="light"
              color="blue1"
              onClick={onClosePagoModal}
              disabled={isSendingPayment}
            >
              Cancelar
            </AtButton>
            <AtButton
              variant="solid"
              color="blue4"
              onClick={handleConfirmPagoAnticipo}
              isLoading={isSendingPayment}
            >
              Enviar
            </AtButton>
          </ModalFooter>
        </ModalContent>
      </AtModal>

      <RejectProspectModal
        isOpen={showRejectConfirm}
        prospectName={prospectName}
        isRejecting={isRejecting}
        onConfirm={handleRejectProspect}
        onCancel={() => setShowRejectConfirm(false)}
      />

      <PolicyPaymentModal
        isOpen={showPolicyPaymentModal}
        isSending={isSendingPolicyPayment}
        totalPolicy={totalPolicy}
        anticipoPagado={anticipoPagado}
        onConfirm={handlePolicyPaymentConfirm}
        onCancel={() => setShowPolicyPaymentModal(false)}
      />
    </>
  );
}
