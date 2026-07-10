import { useState } from "react";
import { AtButton, AtModal, AtTypographic } from "~/lib/atomic";
import { ModalBody, ModalContent, ModalFooter } from "@heroui/modal";
import { Calendar } from "@heroui/calendar";
import { CalendarDate } from "@internationalized/date";

interface ApproveProspectModalProps {
  isOpen: boolean;
  isApproving: boolean;
  onConfirm: (date: CalendarDate) => void;
  onCancel: () => void;
}

export default function ApproveProspectModal({
  isOpen,
  isApproving,
  onConfirm,
  onCancel,
}: ApproveProspectModalProps) {
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);

  const handleConfirm = () => {
    if (selectedDate) {
      onConfirm(selectedDate);
    }
  };

  return (
    <AtModal size="2xl" isOpen={isOpen} onOpenChange={onCancel}>
      <ModalContent>
        <ModalBody className="p-6">
          <div className="flex justify-between items-start mb-4">
            <AtTypographic level="h2" color="neutral1">
              Calendario
            </AtTypographic>
          </div>

          <div className="mb-4">
            <AtTypographic level="h3" color="neutral1" className="mb-2 text-center">
              Fecha de firma del contrato
            </AtTypographic>
            <AtTypographic level="p" color="neutral3" className="text-center">
              Elige la fecha en la que se firmará el contrato de arrendamiento o
              en la que se propone firmarlo.
            </AtTypographic>
          </div>

          <div className="flex justify-center">
            <Calendar
              aria-label="Seleccionar fecha de firma"
              value={selectedDate}
              onChange={setSelectedDate}
              minValue={
                new CalendarDate(
                  new Date().getFullYear(),
                  new Date().getMonth() + 1,
                  new Date().getDate(),
                )
              }
              classNames={{
                base: "bg-light-neutral9",
                headerWrapper: "bg-light-neutral9",
                gridHeader: "bg-light-neutral9",
                gridBody: "bg-light-neutral9",
              }}
            />
          </div>
        </ModalBody>
        <ModalFooter className="gap-2 p-6 pt-0">
          <AtButton
            variant="light"
            color="blue1"
            onClick={onCancel}
            disabled={isApproving}
          >
            Regresar
          </AtButton>
          <AtButton
            variant="solid"
            color="blue4"
            onClick={handleConfirm}
            isLoading={isApproving}
            disabled={!selectedDate}
          >
            Continuar
          </AtButton>
        </ModalFooter>
      </ModalContent>
    </AtModal>
  );
}
