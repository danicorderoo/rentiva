import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { TypeUser } from "~/api/cotizacion/types";
import { PersonType, TypeOfProspect } from "~/api/owner/types";
import {
  OwnerEmailComboInput,
  RequestDataModal,
  ShareFormModal,
  Stepper,
} from "~/components";
import { OrForm } from "~/lib/atomic/organisms";
import { AtTypographic } from "~/lib/atomic";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { stepsControlValues } from "../../@types";
import StepBodyGuarantorBasicData from "./StepBodyGuarantorBasicData";
import StepBodyGuarantorPropertyDocuments from "./StepBodyGuarantorPropertyDocuments";
import StepBodyGuarantorReferences from "./StepBodyGuarantorReferences";

interface StepBodyGuarantorInnerProps {
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
  mode?: "create" | "update";
}

const StepBodyGuarantorInner: React.FC<StepBodyGuarantorInnerProps> = ({
  onFileSelect,
  mode = "create",
}) => {
  const {
    data,
    setCurrentStep,
    setFisicBasicData,
    setFisicAddress,
    setFisicMaritalStatus,
    setMoralBasicData,
    setMoralPrimaryContact,
    setMoralAddress,
    setFisicGuarantorId,
    setMoralGuarantorId,
    setSelectedClientId,
  } = useGuarantorStore();
  // Modal para solicitar al fiador que complete sus datos (sendPublicForm).
  const [openRequestData, setOpenRequestData] = useState(false);
  // Modal para compartir el formulario público del fiador.
  const [openShare, setOpenShare] = useState(false);

  const innerStep = data.currentStep;
  const { guarantorType } = data;
  const isFisic = guarantorType === "FISIC";

  // Usar el prop mode en lugar de derivarlo
  const isEditMode = mode === "update";

  const [showSubSteps, setShowSubSteps] = useState(isEditMode);

  useEffect(() => {
    setShowSubSteps(isEditMode);
  }, [isEditMode]);

  const searchForm = useForm<{ query: string; ownerId: string }>({
    mode: "all",
    defaultValues: { query: "", ownerId: "" },
  });

  const handleCompleteWithData = (client: any) => {
    console.log(
      "[StepBodyGuarantorInner] Completing with client data:",
      client,
    );

    // Get the client ID (can be _id or id depending on the API response)
    const clientId = client?._id || client?.id;
    // Guarda el cliente seleccionado para poder buscar sus domicilios
    // (propiedades en garantía) en el paso de "Domicilio que estará en garantía".
    if (clientId) {
      setSelectedClientId(clientId);
    }
    const addr = client?.address;
    const mappedAddress = addr
      ? {
          street: addr.street ?? undefined,
          number: addr.number ?? undefined,
          interior: addr.interior ?? undefined,
          neighbor: addr.neighbor ?? undefined,
          zip: addr.zip ?? undefined,
          province: addr.province ?? undefined,
          city: addr.city ?? undefined,
          state: addr.state ?? undefined,
          country: addr.country ?? undefined,
        }
      : undefined;

    if (!isFisic) {
      setMoralBasicData({
        commercialName: client?.name ?? undefined,
        rfc: client?.rfc ?? undefined,
      });
      setMoralPrimaryContact({
        email: client?.email ?? undefined,
        phone: client?.phone ?? undefined,
      });
      if (mappedAddress) setMoralAddress(mappedAddress);

      // Set the guarantorId (client ID) for linking the guarantor to the client
      if (clientId) {
        setMoralGuarantorId(clientId);
      }
    } else {
      setFisicBasicData({
        name: client?.name ?? undefined,
        surename: client?.surename ?? undefined,
        email: client?.email ?? undefined,
        phone: client?.phone ?? undefined,
        localPhone: client?.localPhone ?? undefined,
        nationality: client?.nationality ?? undefined,
        rfc: client?.rfc ?? undefined,
      });
      if (mappedAddress) setFisicAddress(mappedAddress);

      // Set marital status if available
      if (client?.maritalStatus) {
        setFisicMaritalStatus(client.maritalStatus);
      }

      // Set the guarantorId (client ID) for linking the guarantor to the client
      if (clientId) {
        setFisicGuarantorId(clientId);
      }
    }

    // Show substeps to display the completed data
    setShowSubSteps(true);
  };

  return (
    <div className="flex flex-col overflow-hidden">
      {showSubSteps && (
        <div className="my-4">
          <Stepper
            setStepControl={setCurrentStep}
            activeStep={innerStep}
            steps={stepsControlValues}
          />
        </div>
      )}
      {innerStep === 0 && !isEditMode && (
        <>
          <AtTypographic level="p" color="neutral1" className="mb-2">
            Buscar garante
          </AtTypographic>
          <OrForm
            form={searchForm}
            inputs={[
              {
                type: "component",
                name: "query",
                component: OwnerEmailComboInput,
                componentProps: {
                  typeClient: !isFisic ? TypeUser.COMPANY : TypeUser.USER,
                  ownerIdFieldName: "ownerId",
                  showSearchFeedback: true,
                  roleLabel: "fiador",
                  onCompleteWithData: handleCompleteWithData,
                  onRequestOwnerData: () => setOpenRequestData(true),
                  onShare: () => setOpenShare(true),
                  onClientSelected: () => setShowSubSteps(true),
                  onClientDeselected: () => setShowSubSteps(false),
                  onSearchComplete: (
                    _hasResults: boolean,
                    searchPerformed: boolean,
                  ) => {
                    if (searchPerformed) setShowSubSteps(true);
                  },
                },
                labeled: {
                  label: {
                    title: !isFisic
                      ? "Correo de la empresa"
                      : "Correo del cliente",
                    color: "neutral1",
                  },
                  required: true,
                },
                rules: {
                  required: "El correo es requerido",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Ingresa un correo válido",
                  },
                },
              },
            ]}
          />
        </>
      )}
      {showSubSteps && innerStep === 0 && (
        <StepBodyGuarantorBasicData onFileSelect={onFileSelect} mode={mode} />
      )}
      {innerStep === 1 && (
        <StepBodyGuarantorPropertyDocuments
          onFileSelect={onFileSelect}
          mode={mode}
        />
      )}
      {innerStep === 2 && <StepBodyGuarantorReferences />}
      <RequestDataModal
        open={openRequestData}
        onClose={() => setOpenRequestData(false)}
        defaultEmail={searchForm.watch("query")}
        typeOfProspect={TypeOfProspect.GUARANTOR}
        personType={isFisic ? PersonType.FISICA : PersonType.MORAL}
      />
      <ShareFormModal
        open={openShare}
        onClose={() => setOpenShare(false)}
        email={searchForm.watch("query")}
        typeOfProspect={TypeOfProspect.GUARANTOR}
        personType={isFisic ? PersonType.FISICA : PersonType.MORAL}
      />
    </div>
  );
};

export default StepBodyGuarantorInner;
