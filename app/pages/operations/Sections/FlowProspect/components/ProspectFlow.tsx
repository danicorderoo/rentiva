import CloseModal from "./CloseModal";
import ModalCustom from "./ModalCustom";
import { useProspectPage } from "../hooks";
import { StepHeader } from "./StepHeader";
import { StepFooter } from "./StepFooter";
import { StepBodyOwnerType, StepBodyClient } from "./bodys";
import { breadcrumbItemsOperations, cardsDataProperty, Step } from "../@types";
import { useProspectStore } from "~/store/ProspectStore";
import { useToast } from "~/hooks";
import { useEffect } from "react";
import { useMutation } from "@apollo/client/index";
import {
  CREATE_FISIC_PROSPECT,
  CREATE_MORAL_PROSPECT,
  UPDATE_PROSPECT,
  UPDATE_MORAL_PROSPECT,
} from "~/api/prospect/mutations";
import {
  FisicProspectInput,
  MoralProspectInput,
  UpdateProspectInput,
  UpdateMoralProspectInput,
} from "~/api/prospect/types";
import useUploadFile from "~/hooks/useUploadFile";

// En modo edición el store se hidrata desde la query (Apollo agrega __typename
// a cada objeto anidado). Las mutations no aceptan __typename, así que lo
// removemos en profundidad antes de enviar.
const stripTypename = <T,>(value: T): T => {
  if (Array.isArray(value)) {
    return value.map((item) => stripTypename(item)) as unknown as T;
  }
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([key]) => key !== "__typename")
        .map(([key, val]) => [key, stripTypename(val)]),
    ) as T;
  }
  return value;
};

const ProspectFlow = ({
  open,
  onClose,
  transactionId,
  onProspectCreated,
  mode = "create", // Nuevo prop para indicar explícitamente el modo
}: {
  open: boolean;
  onClose: () => void;
  transactionId?: string;
  onProspectCreated?: () => void;
  mode?: "create" | "update"; // Nuevo prop
}) => {
  const {
    stepControl,
    setStepControl,
    handleBackStep,
    handleNextStep,
    onCloseCreateProspect,
    isOpenModalSaveProspect,
    onCloseModalSaveProspect,
  } = useProspectPage();
  const {
    data,
    setFisicTransactionId,
    setMoralTransactionId,
    resetForm,
    setCurrentStep,
  } = useProspectStore();
  const { showToast } = useToast();

  // Usar el prop mode en lugar de derivarlo del idProspect
  const isEditMode = mode === "update";

  console.log("[ProspectFlow] Mode:", mode, "isEditMode:", isEditMode);
  console.log("[ProspectFlow] Prospect data:", {
    prospectType: data.prospectType,
    fisicIdProspect: data.fisicProspect.idProspect,
    moralIdProspect: data.moralProspect.idProspect,
  });

  // Data transformation function for Fisic Prospects
  const transformStoreToFisicInput = (
    storeData: typeof data,
    transactionId?: string,
  ): FisicProspectInput => {
    const { fisicProspect } = storeData;

    const transformedData = {
      idProspect: fisicProspect.idProspect,
      transactionId: transactionId || fisicProspect.transactionId,
      basicData: {
        name: fisicProspect.basicData?.name || undefined,
        surename: fisicProspect.basicData?.surename || undefined,
        email: fisicProspect.basicData?.email || undefined,
        nationality: fisicProspect.basicData?.nationality || undefined,
        localPhone:
          fisicProspect.basicData?.localPhone ||
          fisicProspect.basicData?.phone ||
          undefined,
        phone: fisicProspect.basicData?.phone || undefined,
        rfc: fisicProspect.basicData?.rfc || undefined,
        typeOfId: fisicProspect.basicData?.typeOfId || undefined,
        readerCredential:
          fisicProspect.basicData?.readerCredential || undefined,
        immigrationDocument:
          fisicProspect.basicData?.immigrationDocument || undefined,
        proofAddress: fisicProspect.basicData?.proofAddress || undefined,
      },
      numberOfOccupants: fisicProspect.numberOfOccupants,
      numberOfAdults: fisicProspect.numberOfAdults,
      maritalStatus: fisicProspect.maritalStatus || "SINGLE",
      relationshipToApplicant: fisicProspect.relationshipToApplicant,
      kinship: fisicProspect.kinship,
      spouse:
        fisicProspect.spouse &&
        Object.keys(fisicProspect.spouse).length > 1 &&
        (fisicProspect.spouse.name ||
          fisicProspect.spouse.surename ||
          fisicProspect.spouse.email ||
          fisicProspect.spouse.cellPhone ||
          fisicProspect.spouse.rfc)
          ? {
              name: fisicProspect.spouse.name || undefined,
              surename: fisicProspect.spouse.surename || undefined,
              email: fisicProspect.spouse.email || undefined,
              cellPhone: fisicProspect.spouse.cellPhone || undefined,
              rfc: fisicProspect.spouse.rfc || undefined,
              marriageCertificate:
                fisicProspect.spouse.marriageCertificate || undefined,
              workData:
                fisicProspect.spouse.workData &&
                (fisicProspect.spouse.workData.occupancy ||
                  fisicProspect.spouse.workData.companyPhone)
                  ? {
                      occupancy:
                        fisicProspect.spouse.workData.occupancy || undefined,
                      companyPhone:
                        fisicProspect.spouse.workData.companyPhone || undefined,
                    }
                  : undefined,
            }
          : undefined,
      workData:
        fisicProspect.workData &&
        (fisicProspect.workData.occupation ||
          fisicProspect.workData.position ||
          fisicProspect.workData.companyName ||
          fisicProspect.workData.companyPhone ||
          fisicProspect.workData.jobSeniority ||
          fisicProspect.workData.monthlyIncome ||
          fisicProspect.workData.antiquity ||
          fisicProspect.workData.incomeStatements)
          ? {
              occupation: fisicProspect.workData.occupation || undefined,
              position: fisicProspect.workData.position || undefined,
              companyName: fisicProspect.workData.companyName || undefined,
              companyPhone: fisicProspect.workData.companyPhone || undefined,
              jobSeniority: fisicProspect.workData.jobSeniority || undefined,
              monthlyIncome:
                Number(fisicProspect.workData.monthlyIncome) || undefined,
              antiquity: fisicProspect.workData.antiquity || undefined,
              incomeStatements: Array.isArray(
                fisicProspect.workData.incomeStatements,
              )
                ? fisicProspect.workData.incomeStatements.map((s) => ({
                    title: s.title != null ? String(s.title) : undefined,
                    url: s.url || undefined,
                  }))
                : undefined,
            }
          : undefined,
      references:
        fisicProspect.references && fisicProspect.references.length > 0
          ? fisicProspect.references
          : undefined,
      lastOwner:
        fisicProspect.lastOwner &&
        (fisicProspect.lastOwner.name ||
          fisicProspect.lastOwner.phone ||
          fisicProspect.lastOwner.timeOfRentInActualProperty)
          ? fisicProspect.lastOwner
          : undefined,
    };

    return transformedData;
  };

  // Data transformation function for Moral Prospects
  const transformStoreToMoralInput = (
    storeData: typeof data,
    transactionId?: string,
  ): MoralProspectInput => {
    const { moralProspect } = storeData;

    const transformedData = {
      idProspect: moralProspect.idProspect,
      transactionId: transactionId || moralProspect.transactionId,
      basicData: {
        name: moralProspect.basicData?.name || "",
        email: moralProspect.basicData?.email || "",
        phone: moralProspect.basicData?.phone || "",
        legalName: moralProspect.basicData?.legalName || "",
        rfc: moralProspect.basicData?.rfc || "",
        businessActivity: moralProspect.basicData?.businessActivity || "",
        webPage: moralProspect.basicData?.webPage || "",
      },
      primaryContact: {
        name: moralProspect.primaryContact?.name || "",
        surename: moralProspect.primaryContact?.surename || "",
        email: moralProspect.primaryContact?.email || "",
        phone: moralProspect.primaryContact?.phone || "",
      },
      address: {
        street: moralProspect.address?.street || "",
        number: moralProspect.address?.number || "",
        interior: moralProspect.address?.interior || "",
        neighbor: moralProspect.address?.neighbor || "",
        zip: moralProspect.address?.zip || "",
        city: moralProspect.address?.city || "",
        state: moralProspect.address?.state || "",
        country: moralProspect.address?.country || "",
      },
      representatives: moralProspect.representatives || [],
      documents: {
        representativeIdDocument:
          moralProspect.documents?.representativeIdDocument || "",
        articlesOfIncorporation:
          moralProspect.documents?.articlesOfIncorporation || "",
        powerOfAttorney: moralProspect.documents?.powerOfAttorney || "",
        rfcDocument: moralProspect.documents?.rfcDocument || "",
        proofAddress: moralProspect.documents?.proofAddress || "",
        solvencyProofs: moralProspect.documents?.solvencyProofs || [],
      },
      references: moralProspect.references || [],
    };

    return transformedData;
  };

  // Apollo mutation hooks
  const [createFisicProspect, { loading: isFisicLoading }] = useMutation(
    CREATE_FISIC_PROSPECT,
  );
  const [createMoralProspect, { loading: isMoralLoading }] = useMutation(
    CREATE_MORAL_PROSPECT,
  );
  const [updateProspect, { loading: isUpdateLoading }] =
    useMutation(UPDATE_PROSPECT);
  const [updateMoralProspect, { loading: isUpdateMoralLoading }] = useMutation(
    UPDATE_MORAL_PROSPECT,
  );

  const { upload, loadingUpload } = useUploadFile();

  const isLoading =
    isFisicLoading ||
    isMoralLoading ||
    isUpdateLoading ||
    isUpdateMoralLoading ||
    loadingUpload;

  // Helper function to ensure we only send string URLs, not File objects
  const ensureStringValue = (value: any): string | undefined => {
    if (!value) return undefined;
    if (typeof value === "string") return value;

    return undefined;
  };

  const handleFileSelect = async (
    key: string,
    file: File,
  ): Promise<string | void> => {
    try {
      const results = await upload({ [key]: [file] });

      if (results && results.length > 0) {
        const fileUrl = results[0].url;
        console.log(`File uploaded for ${key}:`, fileUrl);
        return fileUrl;
      }
    } catch (error) {
      console.error(`Error uploading file for ${key}:`, error);
      showToast({
        type: "danger",
        title: "Error al subir archivo",
        description: "No se pudo subir el archivo. Intenta de nuevo.",
      });
    }
  };

  useEffect(() => {
    if (open) {
      // En modo edición, saltar directo al paso de datos del cliente (step 2)
      // y comenzar en el primer substep de datos básicos
      if (isEditMode) {
        setStepControl(1);
        setCurrentStep(0);
      } else {
        setStepControl(0);
        setCurrentStep(0);
      }
    }
  }, [open, isEditMode, setCurrentStep]);

  useEffect(() => {
    if (open && transactionId) {
      if (data.prospectType === "FISIC") {
        setFisicTransactionId(transactionId);
      } else if (data.prospectType === "MORAL") {
        setMoralTransactionId(transactionId);
      }
    }
  }, [
    open,
    transactionId,
    data.prospectType,
    setFisicTransactionId,
    setMoralTransactionId,
  ]);

  const handleClose = () => {
    onClose();
    onCloseCreateProspect();
    // Resetear el formulario al cerrar
    resetForm();
  };

  const handleSubmitProspect = async () => {
    try {
      const isFisicProspect = data.prospectType === "FISIC";
      let response;

      // Subir archivos pendientes antes de crear/actualizar
      console.log("[handleSubmitProspect] Uploading pending files...");
      const uploadResults = await upload();
      console.log("[handleSubmitProspect] Upload results:", uploadResults);

      const getUploadedUrls = (results: any[]) => {
        const urls: Record<string, string[]> = {};
        results.forEach((result) => {
          if (result.key && result.url) {
            if (!urls[result.key]) {
              urls[result.key] = [];
            }
            urls[result.key].push(result.url);
          }
        });
        return urls;
      };
      const uploadedFiles = getUploadedUrls(uploadResults);
      console.log("[handleSubmitProspect] Uploaded files URLs:", uploadedFiles);

      if (isEditMode) {
        // Modo edición: usar UPDATE_PROSPECT
        const prospectId = isFisicProspect
          ? data.fisicProspect.idProspect
          : data.moralProspect.idProspect;

        const fisicUpdateData: UpdateProspectInput = {
          id: prospectId!,
          basicData: {
            name: data.fisicProspect.basicData?.name || undefined,
            surename: data.fisicProspect.basicData?.surename || undefined,
            email: data.fisicProspect.basicData?.email || undefined,
            nationality: data.fisicProspect.basicData?.nationality || undefined,
            localPhone: data.fisicProspect.basicData?.localPhone || undefined,
            phone: data.fisicProspect.basicData?.phone || undefined,
            rfc: data.fisicProspect.basicData?.rfc || undefined,
            typeOfId: data.fisicProspect.basicData?.typeOfId || undefined,
            readerCredential:
              uploadedFiles?.readerCredential?.[0] ||
              data.fisicProspect.basicData?.readerCredential ||
              undefined,
            immigrationDocument:
              uploadedFiles?.immigrationDocument?.[0] ||
              data.fisicProspect.basicData?.immigrationDocument ||
              undefined,
            proofAddress:
              uploadedFiles?.proofAddress?.[0] ||
              data.fisicProspect.basicData?.proofAddress ||
              undefined,
          },
          numberOfOccupants: data.fisicProspect.numberOfOccupants || undefined,
          numberOfAdults: data.fisicProspect.numberOfAdults || undefined,
          kinship: data.fisicProspect.kinship || undefined,
          relationshipToApplicant:
            data.fisicProspect.relationshipToApplicant || undefined,
          workData: data.fisicProspect.workData
            ? {
                occupation: data.fisicProspect.workData.occupation || undefined,
                position: data.fisicProspect.workData.position || undefined,
                companyName:
                  data.fisicProspect.workData.companyName || undefined,
                companyPhone:
                  data.fisicProspect.workData.companyPhone || undefined,
                jobSeniority:
                  data.fisicProspect.workData.jobSeniority || undefined,
                monthlyIncome:
                  Number(data.fisicProspect.workData.monthlyIncome) ||
                  undefined,
                antiquity: data.fisicProspect.workData.antiquity || undefined,
                incomeStatements: data.fisicProspect.workData.incomeStatements
                  ? data.fisicProspect.workData.incomeStatements
                      .filter((s: any) => s?.title || s?.url)
                      .map((s: any) => ({
                        title: s.title || undefined,
                        url: s.url || undefined,
                      }))
                  : undefined,
              }
            : undefined,
          spouse: data.fisicProspect.spouse
            ? {
                name: data.fisicProspect.spouse.name || undefined,
                surename: data.fisicProspect.spouse.surename || undefined,
                email: data.fisicProspect.spouse.email || undefined,
                cellPhone: data.fisicProspect.spouse.cellPhone || undefined,
                rfc: data.fisicProspect.spouse.rfc || undefined,
                marriageCertificate:
                  uploadedFiles?.marriageCertificate?.[0] ||
                  data.fisicProspect.spouse.marriageCertificate ||
                  undefined,
                workData: data.fisicProspect.spouse.workData
                  ? {
                      occupancy:
                        data.fisicProspect.spouse.workData.occupancy ||
                        undefined,
                      companyPhone:
                        data.fisicProspect.spouse.workData.companyPhone ||
                        undefined,
                    }
                  : undefined,
              }
            : undefined,
          references: data.fisicProspect.references
            ? data.fisicProspect.references.map((r) => ({
                name: r.name || "",
                yearsKnown: r.yearsKnown || 0,
                phone: r.phone || "",
                relation: r.relation || "",
              }))
            : undefined,
          lastOwner: data.fisicProspect.lastOwner
            ? {
                name: data.fisicProspect.lastOwner.name || undefined,
                phone: data.fisicProspect.lastOwner.phone || undefined,
                timeOfRentInActualProperty:
                  data.fisicProspect.lastOwner.timeOfRentInActualProperty ||
                  undefined,
              }
            : undefined,
        };

        // Solo incluir maritalStatus si tiene un valor válido, default SINGLE
        fisicUpdateData.maritalStatus =
          data.fisicProspect.maritalStatus || "SINGLE";

        if (isFisicProspect) {
          response = await updateProspect({
            variables: { data: fisicUpdateData },
          });
        } else {
          // Prospecto moral: usa la mutation dedicada con todos sus campos.
          const moralBase = transformStoreToMoralInput(data, transactionId);
          const moralUpdateData: UpdateMoralProspectInput = {
            ...moralBase,
            idProspect: prospectId!,
            transactionId:
              transactionId ||
              data.moralProspect.transactionId ||
              moralBase.transactionId,
          };

          response = await updateMoralProspect({
            variables: { data: stripTypename(moralUpdateData) },
          });
        }

        showToast({
          type: "success",
          title: "Prospecto actualizado",
          description:
            (isFisicProspect
              ? response.data?.updateProspect?.message
              : response.data?.updateMoralProspect?.message) ||
            "El prospecto se ha actualizado exitosamente",
        });
      } else if (isFisicProspect) {
        // Crear prospecto físico - aplicar archivos subidos
        const transformedData = transformStoreToFisicInput(data, transactionId);

        // Aplicar URLs de archivos subidos
        if (transformedData.basicData) {
          transformedData.basicData.readerCredential =
            uploadedFiles?.readerCredential?.[0] ||
            ensureStringValue(transformedData.basicData.readerCredential);
          transformedData.basicData.immigrationDocument =
            uploadedFiles?.immigrationDocument?.[0] ||
            ensureStringValue(transformedData.basicData.immigrationDocument);
          transformedData.basicData.proofAddress =
            uploadedFiles?.proofAddress?.[0] ||
            ensureStringValue(transformedData.basicData.proofAddress);
        }

        if (transformedData.spouse) {
          transformedData.spouse.marriageCertificate =
            uploadedFiles?.marriageCertificate?.[0] ||
            ensureStringValue(transformedData.spouse.marriageCertificate);
        }

        console.log(
          "[CREATE FISIC PROSPECT] Sending data:",
          JSON.stringify(transformedData, null, 2),
        );

        response = await createFisicProspect({
          variables: { data: transformedData },
        });

        showToast({
          type: "success",
          title: "Prospecto físico creado",
          description:
            response.data?.createFisicProspect?.message ||
            "El prospecto físico se ha creado exitosamente",
        });
      } else {
        // Crear prospecto moral
        const transformedData = transformStoreToMoralInput(data, transactionId);
        response = await createMoralProspect({
          variables: { data: transformedData },
        });

        showToast({
          type: "success",
          title: "Prospecto moral creado",
          description:
            response.data?.createMoralProspect?.message ||
            "El prospecto moral se ha creado exitosamente",
        });
      }

      if (onProspectCreated) {
        onProspectCreated();
      }

      resetForm();
      handleClose();
    } catch (error: any) {
      console.error("Mutation error:", error);
      showToast({
        type: "danger",
        title: "Error",
        description:
          error.message ||
          (isEditMode
            ? "No se pudo actualizar el prospecto"
            : "No se pudo crear el prospecto"),
      });
    }
  };

  const { prospectType } = data;
  const innerStep = data.currentStep;

  const simpleHeader = (
    <StepHeader
      breadcrumbItems={breadcrumbItemsOperations}
      onClose={handleClose}
    />
  );

  const handleNextInner = () => {
    // Paso de documentos (innerStep 1): para el prospecto moral, el comprobante
    // de domicilio y los comprobantes de solvencia económica son obligatorios
    // antes de continuar.
    if (innerStep === 1 && data.prospectType === "MORAL") {
      const documents = data.moralProspect.documents;
      const hasProofAddress = !!documents?.proofAddress;
      const solvency = documents?.solvencyProofs;
      // Se exigen los 3 comprobantes de solvencia (posiciones 0, 1 y 2).
      const hasSolvency =
        Array.isArray(solvency) && [0, 1, 2].every((i) => !!solvency[i]);

      if (!hasProofAddress || !hasSolvency) {
        const missing = [
          !hasProofAddress && "Comprobante de domicilio",
          !hasSolvency && "los 3 comprobantes de solvencia económica",
        ].filter(Boolean);
        showToast({
          type: "danger",
          title: "Documentos obligatorios",
          description: `Debes subir: ${missing.join(
            " y ",
          )} antes de continuar.`,
        });
        return;
      }
    }

    if (innerStep < 2) {
      setCurrentStep(innerStep + 1);
    } else {
      handleSubmitProspect();
    }
  };

  const handleBackInner = () => {
    if (innerStep > 0) {
      setCurrentStep(innerStep - 1);
      return;
    }
    // En edición no se regresa a la selección de tipo (la entidad ya existe);
    // el botón del primer sub-paso cierra el flujo en su lugar.
    if (isEditMode) {
      handleClose();
      return;
    }
    handleBackStep();
  };

  const fullSteps: Step[] = [
    {
      id: "step_1",
      header: simpleHeader,
      body: <StepBodyOwnerType cards={cardsDataProperty} />,
      footer: (
        <StepFooter
          onBack={handleClose}
          onNext={handleNextStep}
          disabledNext={!prospectType}
        />
      ),
    },
    {
      id: "step_2",
      header: simpleHeader,
      body: <StepBodyClient onFileSelect={handleFileSelect} mode={mode} />,
      footer: (
        <StepFooter
          onBack={handleBackInner}
          onNext={handleNextInner}
          backTitle={
            innerStep === 0
              ? isEditMode
                ? "Cancelar"
                : "Guardar y completar luego"
              : undefined
          }
          loading={isLoading}
          nextTitle={
            innerStep === 2
              ? isEditMode
                ? "Editar Prospecto"
                : "Crear Prospecto"
              : "Siguiente"
          }
        />
      ),
    },
  ];

  if (!open) return null;

  return (
    <div className="w-full h-full">
      <CloseModal
        isOpen={isOpenModalSaveProspect}
        onCancel={onCloseModalSaveProspect}
        onClose={onCloseModalSaveProspect}
        onConfirm={onCloseCreateProspect}
      />
      <ModalCustom
        isOpen={open}
        onClose={handleClose}
        fullSteps={fullSteps}
        stepControl={stepControl}
      />
    </div>
  );
};

export default ProspectFlow;
