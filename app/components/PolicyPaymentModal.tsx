import { useState, useEffect } from "react";
import { AtButton, AtModal, AtSelect, AtInput, AtTypographic } from "~/lib/atomic";
import { ModalBody, ModalContent, ModalFooter } from "@heroui/modal";

interface PolicyPaymentModalProps {
  isOpen: boolean;
  isSending: boolean;
  totalPolicy: number;
  anticipoPagado: number;
  onConfirm: (prospectPercentage: number, ownerPercentage: number) => void;
  onCancel: () => void;
}

type PaymentMode = "custom" | "owner" | "prospect";

export default function PolicyPaymentModal({
  isOpen,
  isSending,
  totalPolicy,
  anticipoPagado,
  onConfirm,
  onCancel,
}: PolicyPaymentModalProps) {
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("custom");
  const [prospectPercentage, setProspectPercentage] = useState<number>(50);
  const [ownerPercentage, setOwnerPercentage] = useState<number>(50);

  const aDividir = totalPolicy - anticipoPagado;
  const prospectAmount = (aDividir * prospectPercentage) / 100;
  const ownerAmount = (aDividir * ownerPercentage) / 100;

  // Actualizar porcentajes según la modalidad seleccionada
  useEffect(() => {
    switch (paymentMode) {
      case "owner":
        setProspectPercentage(0);
        setOwnerPercentage(100);
        break;
      case "prospect":
        setProspectPercentage(100);
        setOwnerPercentage(0);
        break;
      case "custom":
        // Mantener los valores actuales o resetear a 50/50
        if (prospectPercentage === 0 || prospectPercentage === 100) {
          setProspectPercentage(50);
          setOwnerPercentage(50);
        }
        break;
    }
  }, [paymentMode]);

  // Sincronizar porcentajes cuando se cambia manualmente
  const handleProspectPercentageChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    const clampedValue = Math.max(0, Math.min(100, numValue));
    setProspectPercentage(clampedValue);
    setOwnerPercentage(100 - clampedValue);
  };

  const handleOwnerPercentageChange = (value: string) => {
    const numValue = parseFloat(value) || 0;
    const clampedValue = Math.max(0, Math.min(100, numValue));
    setOwnerPercentage(clampedValue);
    setProspectPercentage(100 - clampedValue);
  };

  const handleConfirm = () => {
    onConfirm(prospectPercentage, ownerPercentage);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(amount);
  };

  const paymentModeOptions = [
    { value: "custom", label: "Porcentaje personalizado" },
    { value: "owner", label: "100% propietario" },
    { value: "prospect", label: "100% inquilino" },
  ];

  return (
    <AtModal size="md" isOpen={isOpen} onOpenChange={onCancel}>
      <ModalContent>
        <ModalBody className="p-6">
          <div className="flex justify-between items-start mb-6">
            <AtTypographic level="h2" color="neutral1">
              Modalidad de pago
            </AtTypographic>
          </div>

          {/* Resumen de la operación */}
          <div className="mb-6">
            <AtTypographic level="h3" className="mb-3" color="neutral1">
              Resumen de la operación
            </AtTypographic>
            <div className="space-y-2">
              <div className="flex justify-between">
                <AtTypographic level="span" color="neutral3">
                  Total póliza
                </AtTypographic>
                <AtTypographic level="span" color="neutral1">
                  {formatCurrency(totalPolicy)}
                </AtTypographic>
              </div>
              <div className="flex justify-between">
                <AtTypographic level="span" color="neutral3">
                  Anticipo pagado
                </AtTypographic>
                <AtTypographic level="span" className="text-green-600">
                  -{formatCurrency(anticipoPagado)}
                </AtTypographic>
              </div>
              <div className="bg-light-neutral8 mt-2 p-2 border-light-neutral7 border-t">
                <div className="flex justify-between">
                  <AtTypographic level="span" color="neutral1">
                    A dividir
                  </AtTypographic>
                  <AtTypographic level="span" className="text-blue-600">
                    {formatCurrency(aDividir)}
                  </AtTypographic>
                </div>
              </div>
            </div>
          </div>

          {/* Modalidad de pago */}
          <div className="mb-6">
            <AtTypographic level="h3" className="mb-3" color="neutral1">
              Elija cómo será pagada la póliza
            </AtTypographic>
            <AtSelect
              variant="bordered"
              placeholder="Elija una opción"
              value={paymentMode}
              onChange={(value) => setPaymentMode(String(value) as PaymentMode)}
              color="blue4"
              options={paymentModeOptions}
              isRequired
            />
          </div>

          {/* Inputs de porcentajes */}
          {paymentMode === "custom" && (
            <div className="gap-4 grid grid-cols-2 mb-6">
              <div>
                <label className="block mb-2 font-medium text-light-neutral1 text-sm">
                  Propietario <AtTypographic level="span" className="text-red-500">*</AtTypographic>
                </label>
                <div className="flex items-center gap-2">
                  <AtInput
                    variant="bordered"
                    type="number"
                    value={ownerPercentage.toString()}
                    onChange={(e) =>
                      handleOwnerPercentageChange(e.target.value)
                    }
                    color="blue4"
                    endContent={<AtTypographic level="span" color="neutral3">%</AtTypographic>}
                  />
                  <AtTypographic level="span" className="whitespace-nowrap" color="neutral1">
                    {formatCurrency(ownerAmount)}
                  </AtTypographic>
                </div>
              </div>
              <div>
                <label className="block mb-2 font-medium text-light-neutral1 text-sm">
                  Inquilino <AtTypographic level="span" className="text-red-500">*</AtTypographic>
                </label>
                <div className="flex items-center gap-2">
                  <AtInput
                    variant="bordered"
                    type="number"
                    value={prospectPercentage.toString()}
                    onChange={(e) =>
                      handleProspectPercentageChange(e.target.value)
                    }
                    color="blue4"
                    endContent={<AtTypographic level="span" color="neutral3">%</AtTypographic>}
                  />
                  <AtTypographic level="span" className="whitespace-nowrap" color="neutral1">
                    {formatCurrency(prospectAmount)}
                  </AtTypographic>
                </div>
              </div>
            </div>
          )}

          {/* Resumen de pagos */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 bg-light-neutral9 p-3 rounded-lg">
              <div className="flex justify-center items-center bg-blue-100 rounded-full w-10 h-10">
                <AtTypographic level="span" className="text-blue-600">P</AtTypographic>
              </div>
              <div className="flex-1">
                <AtTypographic level="p" color="neutral1">
                  Propietario
                </AtTypographic>
                <AtTypographic level="p" color="neutral3">Pago a Rentiva</AtTypographic>
              </div>
              <AtTypographic level="span" color="neutral1">
                {formatCurrency(ownerAmount)}
              </AtTypographic>
            </div>

            <div className="flex items-center gap-3 bg-light-neutral9 p-3 rounded-lg">
              <div className="flex justify-center items-center bg-purple-100 rounded-full w-10 h-10">
                <AtTypographic level="span" className="text-purple-600">I</AtTypographic>
              </div>
              <div className="flex-1">
                <AtTypographic level="p" color="neutral1">
                  Inquilino
                </AtTypographic>
                <AtTypographic level="p" color="neutral3">Pago a Rentiva</AtTypographic>
              </div>
              <AtTypographic level="span" color="neutral1">
                {formatCurrency(prospectAmount)}
              </AtTypographic>
            </div>
          </div>
        </ModalBody>
        <ModalFooter className="gap-2 p-6 pt-0">
          <AtButton
            variant="light"
            color="blue1"
            onClick={onCancel}
            disabled={isSending}
          >
            Cancelar
          </AtButton>
          <AtButton
            variant="solid"
            color="blue4"
            onClick={handleConfirm}
            isLoading={isSending}
          >
            Pago Rentiva
          </AtButton>
        </ModalFooter>
      </ModalContent>
    </AtModal>
  );
}
