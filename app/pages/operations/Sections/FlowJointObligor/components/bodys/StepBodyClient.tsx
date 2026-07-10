import React, { useState } from "react";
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
import {
  enumJointObligorType,
  useJointObligorStore,
} from "~/store/JointObligorStore";
import StepBodyBasicData from "./StepBodyBasicData";
import StepBodyDocuments from "./StepBodyDocuments";
import StepBodyReferences from "./StepBodyReferences";
import { stepsControlValues } from "../../@types";

const StepBodyClient: React.FC<{
  onClose: () => void;
  onFileSelect?: (key: string, file: File) => Promise<string | void>;
  mode?: "create" | "update";
}> = ({ onClose, onFileSelect, mode = "create" }) => {
  const {
    data,
    setFisicBasicData,
    setMoralBasicData,
    setCurrentStep,
    setFisicClientId,
    setMoralClientId,
    setMoralPrimaryContact,
    setMoralAddress,
    setFisicWorkData,
    setFisicSpouse,
    setFisicOccupants,
  } = useJointObligorStore();

  const [showSubSteps, setShowSubSteps] = useState(mode === "update");
  // Modal para solicitar al obligado solidario que complete sus datos.
  const [openRequestData, setOpenRequestData] = useState(false);
  // Modal para compartir el formulario público del obligado solidario.
  const [openShare, setOpenShare] = useState(false);

  const isCompany = data.jointObligorType === enumJointObligorType.MORAL;
  const innerStep = data.currentStep;

  const form = useForm<{ query: string; ownerId: string }>({
    mode: "all",
    defaultValues: { query: "", ownerId: "" },
  });

  const handleCompleteWithData = (client: any) => {
    // Get the client ID (can be _id or id depending on the API response)
    const clientId = client?._id || client?.id;

    if (isCompany) {
      // Completar datos básicos de empresa
      setMoralBasicData({
        commercialName: client?.name ?? "",
        legalName: client?.legalName ?? client?.name ?? "",
        rfc: client?.rfc ?? "",
        giro: client?.businessActivity ?? client?.giro ?? "",
        constitutionDate: client?.constitutionDate ?? "",
      });

      // Completar contacto principal
      setMoralPrimaryContact({
        name: client?.primaryContact?.name ?? "",
        surename: client?.primaryContact?.surename ?? "",
        email: client?.email ?? client?.primaryContact?.email ?? "",
        phone: client?.phone ?? client?.primaryContact?.phone ?? "",
        position: client?.primaryContact?.position ?? "",
      });

      // Completar dirección
      if (client?.address) {
        setMoralAddress({
          street: client.address.street ?? "",
          number: client.address.number ?? "",
          interior: client.address.interior ?? "",
          neighbor: client.address.neighbor ?? "",
          zip: client.address.zip ?? "",
          city: client.address.city ?? "",
          state: client.address.state ?? "",
          province: client.address.province ?? "",
          territorialDivision: client.address.territorialDivision ?? "",
          country: client.address.country ?? "México",
        });
      }

      // Set the clientId for linking the joint obligor to the client
      if (clientId) {
        setMoralClientId(clientId);
      }
    } else {
      // Completar datos básicos de persona física
      setFisicBasicData({
        name: client?.name ?? "",
        surename: client?.surename ?? "",
        email: client?.email ?? "",
        nationality: client?.nationality ?? "",
        localPhone: client?.localPhone ?? "",
        phone: client?.phone ?? "",
        rfc: client?.rfc ?? "",
        typeOfId: client?.typeOfId ?? "",
      });

      // Completar datos laborales si existen
      if (client?.workData) {
        setFisicWorkData({
          companyName: client.workData.companyName ?? "",
          occupation: client.workData.occupation ?? "",
          position: client.workData.position ?? "",
          antiquity: client.workData.antiquity ?? "",
          jobSeniority: client.workData.jobSeniority ?? "",
          monthlyIncome: Number(client.workData.monthlyIncome) || 0,
          incomeStatements: client.workData.incomeStatements || [],
        });
      }

      // Completar datos del cónyuge si existen
      if (client?.spouse) {
        setFisicSpouse({
          name: client.spouse.name ?? "",
          surename: client.spouse.surename ?? "",
          email: client.spouse.email ?? "",
          cellPhone: client.spouse.cellPhone ?? "",
          rfc: client.spouse.rfc ?? "",
          marriageCertificate: client.spouse.marriageCertificate ?? "",
          workData: client.spouse.workData
            ? {
                occupancy: client.spouse.workData.occupancy ?? "",
                companyPhone: client.spouse.workData.companyPhone ?? "",
              }
            : undefined,
        });
      }

      // Completar ocupantes si existen
      if (
        client?.numberOfOccupants !== undefined &&
        client?.numberOfAdults !== undefined
      ) {
        setFisicOccupants(
          Number(client.numberOfOccupants) || 0,
          Number(client.numberOfAdults) || 0,
        );
      }

      // Set the clientId for linking the joint obligor to the client
      if (clientId) {
        setFisicClientId(clientId);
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
      {innerStep === 0 && mode === "create" && (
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
                  roleLabel: "obligado solidario",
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
        <StepBodyBasicData onClose={onClose} onFileSelect={onFileSelect} />
      )}
      {innerStep === 1 && <StepBodyDocuments onFileSelect={onFileSelect} />}
      {innerStep === 2 && <StepBodyReferences />}
      <RequestDataModal
        open={openRequestData}
        onClose={() => setOpenRequestData(false)}
        defaultEmail={form.watch("query")}
        typeOfProspect={TypeOfProspect.OBLIGATOR}
        personType={isCompany ? PersonType.MORAL : PersonType.FISICA}
      />
      <ShareFormModal
        open={openShare}
        onClose={() => setOpenShare(false)}
        email={form.watch("query")}
        typeOfProspect={TypeOfProspect.OBLIGATOR}
        personType={isCompany ? PersonType.MORAL : PersonType.FISICA}
      />
    </div>
  );
};

export default StepBodyClient;
