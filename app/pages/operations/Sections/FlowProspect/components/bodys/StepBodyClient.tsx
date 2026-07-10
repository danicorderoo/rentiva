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
import { AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import { useProspectStore, enumProspectType } from "~/store/ProspectStore";
import StepBodyBasicData from "./StepBodyBasicData";
import StepBodyBasicDocuments from "./StepBodyBasicDocuments";
import StepBodyBasicReference from "./StepBodyBasicReference";
import { stepsControlValues } from "../../@types";

const StepBodyClient: React.FC<{
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
  mode?: "create" | "update";
}> = ({ onFileSelect, mode = "create" }) => {
  const {
    data,
    setFisicBasicData,
    setMoralBasicData,
    setCurrentStep,
    setFisicMaritalStatus,
    setFisicIdProspect,
    setMoralIdProspect,
  } = useProspectStore();
  // Usar el prop mode en lugar de derivarlo del idProspect
  const isEditMode = mode === "update";

  const [showSubSteps, setShowSubSteps] = useState(isEditMode);
  // Modal para solicitar al inquilino que complete sus datos (sendPublicForm).
  const [openRequestData, setOpenRequestData] = useState(false);
  // Modal para compartir el formulario público del inquilino.
  const [openShare, setOpenShare] = useState(false);

  useEffect(() => {
    setShowSubSteps(isEditMode);
  }, [isEditMode]);

  const isCompany = data.prospectType === enumProspectType.MORAL;
  const innerStep = data.currentStep;

  const form = useForm<{ query: string; ownerId: string }>({
    mode: "all",
    defaultValues: { query: "", ownerId: "" },
  });

  const handleCompleteWithData = (client: any) => {
    // Get the client ID (can be _id or id depending on the API response)
    const clientId = client?._id || client?.id;

    if (isCompany) {
      setMoralBasicData({
        name: client?.name ?? "",
        email: client?.email ?? "",
        phone: client?.phone ?? "",
        legalName: client?.legalName ?? "",
        rfc: client?.rfc ?? "",
        businessActivity: client?.businessActivity ?? "",
        webPage: client?.webPage ?? "",
      });

      // Set the idProspect (client ID) for linking the prospect to the client
      if (clientId) {
        setMoralIdProspect(clientId);
      }
    } else {
      setFisicBasicData({
        name: client?.name ?? null,
        surename: client?.surename ?? null,
        email: client?.email ?? null,
        phone: client?.phone ?? null,
        localPhone: client?.localPhone ?? null,
        rfc: client?.rfc ?? null,
        nationality: client?.nationality ?? null,
        typeOfId: client?.typeOfId ?? null,
        readerCredential: client?.readerCredential ?? null,
        proofAddress: client?.proofAddress ?? null,
      });

      // Set marital status if available
      if (client?.maritalStatus) {
        setFisicMaritalStatus(client.maritalStatus);
      }

      // Set the idProspect (client ID) for linking the prospect to the client
      if (clientId) {
        setFisicIdProspect(clientId);
      }
    }

    // Show substeps to display the completed data
    setShowSubSteps(true);
  };

  return (
    <div className="flex flex-col">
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
            Buscar usuario
          </AtTypographic>
          <OrForm
            form={form}
            inputs={[
              {
                type: "component",
                name: "query",
                component: OwnerEmailComboInput,
                componentProps: {
                  typeClient: isCompany ? TypeUser.COMPANY : TypeUser.USER,
                  ownerIdFieldName: "ownerId",
                  showSearchFeedback: true,
                  roleLabel: "inquilino",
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
                    title: isCompany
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
        <StepBodyBasicData onFileSelect={onFileSelect} />
      )}{" "}
      {innerStep === 1 && (
        <StepBodyBasicDocuments onFileSelect={onFileSelect} />
      )}
      {innerStep === 2 && <StepBodyBasicReference />}
      <RequestDataModal
        open={openRequestData}
        onClose={() => setOpenRequestData(false)}
        defaultEmail={form.watch("query")}
        typeOfProspect={TypeOfProspect.TENANT}
        personType={isCompany ? PersonType.MORAL : PersonType.FISICA}
      />
      <ShareFormModal
        open={openShare}
        onClose={() => setOpenShare(false)}
        email={form.watch("query")}
        typeOfProspect={TypeOfProspect.TENANT}
        personType={isCompany ? PersonType.MORAL : PersonType.FISICA}
      />
    </div>
  );
};

export default StepBodyClient;
