import { Breadcrumbs, BreadcrumbItem } from "@heroui/breadcrumbs";
import { Icon } from "@iconify/react";
import React from "react";
import { useTransactionStore } from "~/store/TransactionStore";

export interface BreadcrumbItemData {
  key: string | number;
  label: string;
  stepIndex: number;
}

interface StepHeaderProps {
  breadcrumbItems: BreadcrumbItemData[];
}

export const StepHeader: React.FC<StepHeaderProps> = ({ breadcrumbItems }) => {
  const { step, setStep, setStepControl, stepControl, data } =
    useTransactionStore();

  // En edición (hay una transacción cargada) el flujo arranca en "Propietario e
  // inmueble" y NO se permite navegar hacia atrás a los pasos previos (Nueva
  // póliza jurídica, Tipo de inmueble, Póliza Rentiva).
  const isEditMode = !!data.id;

  return (
    <div className="flex flex-col w-full">
      <Breadcrumbs
        separator={
          <Icon icon="lucide:chevron-right" className="text-light-neutral5" />
        }
        itemClasses={{
          item: isEditMode
            ? ["text-gray-500"]
            : ["text-gray-500", "hover:text-gray-700"],
          separator: "px-2",
          base: "font-medium",
        }}
        className={isEditMode ? "cursor-default" : "cursor-pointer"}
      >
        <BreadcrumbItem
          onClick={() => {
            if (isEditMode) return;
            setStep(0);
            setStepControl(0);
          }}
          className="text-light-blue1"
        >
          Nueva póliza jurídica
        </BreadcrumbItem>

        {breadcrumbItems.map(({ key, label, stepIndex }, index) => {
          // Si estamos en step 4 (step_5 - Buscar usuario), mostrar como activo el step 3 (Propietario e inmueble)
          const isCurrentStep =
            step === stepIndex || (step === 4 && stepIndex === 3);

          return (
            <BreadcrumbItem
              key={key}
              isCurrent={isCurrentStep}
              onClick={() => {
                if (isEditMode) return;
                if (stepIndex <= step) {
                  setStep(stepIndex);
                  setStepControl(0);
                }
              }}
            >
              <p
                className={
                  isCurrentStep ? "text-light-blue1 font-semibold" : ""
                }
              >
                {label}
              </p>
            </BreadcrumbItem>
          );
        })}
      </Breadcrumbs>
    </div>
  );
};
