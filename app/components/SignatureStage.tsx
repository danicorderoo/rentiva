import { useState } from "react";
import { useParams } from "@remix-run/react";
import { CalendarDate } from "@internationalized/date";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { useToast, useTransaction } from "~/hooks";
import StatusChip, { StatusChipState } from "./StatusChip";
import ApproveProspectModal from "./ApproveProspectModal";

interface SignatureStageProps {
  enFirma?: boolean;
  contratoFirmado?: string | null;
  contratoArrendamiento?: string | null;
  stateSignature?: string | null;
  onSignatureUpdated?: () => void;
}

/**
 * Paso "Firma" del flujo de una operación (Transaction), pensado para mostrarse
 * al fondo del panel derecho una vez que el contrato fue revisado
 * (`hasReadContract`). Análogo a la etapa "Pago de la póliza" de
 * `AsertaProspectCard`: un `StatusChip` con el estado + acciones. Usa únicamente
 * mutations existentes (`generateLeaseAgreement`, con la fecha de firma elegida
 * en `ApproveProspectModal`) y enlaces directos a los PDFs de la transacción.
 */
export default function SignatureStage({
  enFirma = false,
  contratoFirmado,
  contratoArrendamiento,
  stateSignature,
  onSignatureUpdated,
}: SignatureStageProps) {
  const { operationId: transactionId } = useParams();
  const { showToast } = useToast();
  const { generateLeaseAgreement } = useTransaction();

  const [showDateModal, setShowDateModal] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const isSigned = !!contratoFirmado;

  // Firmado → "Completado"; en proceso de firma → "Link enviado"; sino
  // "Pendiente". El texto exacto lo define `StatusChip` por estado.
  const signatureState: StatusChipState = isSigned
    ? "completed"
    : enFirma
    ? "link_sent"
    : "pending";

  const handleSendToSignature = async (date: CalendarDate) => {
    try {
      setIsSending(true);
      const dateSignature = `${date.year}-${String(date.month).padStart(
        2,
        "0",
      )}-${String(date.day).padStart(2, "0")}`;
      const result = await generateLeaseAgreement[0]({
        variables: { trasactionId: transactionId!, dateSignature },
      });
      const url = result.data?.generateLeaseAgreement;
      if (url) window.open(url, "_blank");
      showToast({
        type: "success",
        title: "Contrato enviado a firma",
        description:
          "Se generó el contrato con la fecha de firma seleccionada.",
      });
      setShowDateModal(false);
      onSignatureUpdated?.();
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo enviar el contrato a firma",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex flex-col gap-2 shrink-0 pt-2">
      <AtTypographic level="span" color="neutral1">
        Firma del contrato
      </AtTypographic>

      <StatusChip
        label="Firma"
        labelColor="blue4"
        labelVariant="solid"
        status={signatureState}
      />

      {isSigned ? (
        <AtButton
          size="md"
          variant="solid"
          color="blue4"
          onClick={() => window.open(contratoFirmado!, "_blank")}
          fullWidth
        >
          Descargar contrato firmado
        </AtButton>
      ) : (
        <div className="flex flex-1 gap-4">
          {contratoArrendamiento && (
            <AtButton
              size="md"
              variant="flat"
              color="blue4"
              onClick={() => window.open(contratoArrendamiento!, "_blank")}
              fullWidth
            >
              Ver contrato
            </AtButton>
          )}
          <AtButton
            size="md"
            variant="solid"
            color="blue4"
            onClick={() => setShowDateModal(true)}
            isLoading={isSending}
            fullWidth
          >
            {enFirma ? "Reenviar a firma" : "Enviar a firma"}
          </AtButton>
        </div>
      )}

      <ApproveProspectModal
        isOpen={showDateModal}
        isApproving={isSending}
        onConfirm={handleSendToSignature}
        onCancel={() => setShowDateModal(false)}
      />
    </div>
  );
}
