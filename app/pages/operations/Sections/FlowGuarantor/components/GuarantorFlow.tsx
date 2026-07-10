import CloseModal from "./CloseModal";

import { useGuarantorPage } from "../hooks";

import StepBodyGuarantorType from "./bodys/StepBodyGuarantorType";
import StepBodyGuarantorInner from "./bodys/StepBodyGuarantorInner";
import {
  breadcrumbItemsGuarantor,
  cardsDataGuarantorType,
  Step,
} from "../@types";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useToast, useGuarantor } from "~/hooks";
import { useEffect } from "react";
import { useMutation } from "@apollo/client/index";
import {
  CREATE_FISIC_GUARANTOR,
  CREATE_MORAL_GUARANTOR,
} from "~/api/guarantor/mutations";
import {
  FiadorInput,
  MoralProspectGuarantorInput,
  UpdateGuarantorInput,
} from "~/api/guarantor/types";
import { StepFooter } from "./StepFooter";
import { StepHeader } from "./StepHeader";
import useUploadFile from "~/hooks/useUploadFile";
import ModalCustom from "../../FlowProspect/components/ModalCustom";

const GuarantorFlow = ({
  open,
  onClose,
  transactionId,
  prospectId,
  onGuarantorCreated,
  mode = "create", // Nuevo prop para indicar explícitamente el modo
}: {
  open: boolean;
  onClose: () => void;
  transactionId?: string;
  prospectId?: string;
  onGuarantorCreated?: () => void;
  mode?: "create" | "update"; // Nuevo prop
}) => {
  const {
    stepControl,
    setStepControl,
    handleBackStep,
    handleNextStep,
    onCloseCreateGuarantor,
    isOpenModalSaveGuarantor,
    onCloseModalSaveGuarantor,
  } = useGuarantorPage();
  const {
    data,
    setFisicTransactionId,
    setFisicIdProspect,
    setMoralTransactionId,
    setMoralIdProspect,
    resetForm,
    setCurrentStep,
  } = useGuarantorStore();
  const { showToast } = useToast();
  const { updateGuarantor } = useGuarantor();

  // Usar el prop mode en lugar de derivarlo del guarantorId
  const isEditMode = mode === "update";

  // Data transformation function for Fisic Guarantors
  const transformStoreToFisicInput = (
    storeData: typeof data,
    transactionId?: string,
    prospectId?: string,
  ): FiadorInput => {
    const { fisicGuarantor } = storeData;

    const transformedData: FiadorInput = {
      guarantorId: fisicGuarantor.guarantorId,
      idTransaction: transactionId || fisicGuarantor.idTransaction || "",
      idProspect: prospectId || fisicGuarantor.idProspect,
      basicData: {
        name: fisicGuarantor.basicData?.name || undefined,
        surename: fisicGuarantor.basicData?.surename || undefined,
        email: fisicGuarantor.basicData?.email || undefined,
        nationality: fisicGuarantor.basicData?.nationality || undefined,
        localPhone: fisicGuarantor.basicData?.localPhone || undefined,
        phone: fisicGuarantor.basicData?.phone || undefined,
        cellPhone: fisicGuarantor.basicData?.cellPhone || undefined,
        rfc: fisicGuarantor.basicData?.rfc || undefined,
        typeOfId: fisicGuarantor.basicData?.typeOfId || undefined,
        immigrationDocument:
          fisicGuarantor.basicData?.immigrationDocument || undefined,
      },
      maritalStatus: fisicGuarantor.maritalStatus || undefined,
      spouse:
        fisicGuarantor.spouse &&
        Object.keys(fisicGuarantor.spouse).length > 1 &&
        (fisicGuarantor.spouse.name ||
          fisicGuarantor.spouse.surename ||
          fisicGuarantor.spouse.email ||
          fisicGuarantor.spouse.cellPhone ||
          fisicGuarantor.spouse.rfc)
          ? {
              name: fisicGuarantor.spouse.name || undefined,
              surename: fisicGuarantor.spouse.surename || undefined,
              email: fisicGuarantor.spouse.email || undefined,
              cellPhone: fisicGuarantor.spouse.cellPhone || undefined,
              rfc: fisicGuarantor.spouse.rfc || undefined,
              marriageCertificate:
                fisicGuarantor.spouse.marriageCertificate || undefined,
              workData:
                fisicGuarantor.spouse.workData &&
                (fisicGuarantor.spouse.workData.occupancy ||
                  fisicGuarantor.spouse.workData.companyPhone)
                  ? {
                      occupancy:
                        fisicGuarantor.spouse.workData.occupancy || undefined,
                      companyPhone:
                        fisicGuarantor.spouse.workData.companyPhone ||
                        undefined,
                    }
                  : undefined,
            }
          : undefined,
      workData:
        fisicGuarantor.workData &&
        (fisicGuarantor.workData.occupation ||
          fisicGuarantor.workData.position ||
          fisicGuarantor.workData.companyName ||
          fisicGuarantor.workData.companyPhone ||
          fisicGuarantor.workData.department ||
          fisicGuarantor.workData.antiquity)
          ? {
              companyName: fisicGuarantor.workData?.companyName || undefined,
              occupation: fisicGuarantor.workData?.occupation || undefined,
              position: fisicGuarantor.workData?.position || undefined,
              companyPhone: fisicGuarantor.workData?.companyPhone || undefined,
              department: fisicGuarantor.workData?.department || undefined,
              antiquity: fisicGuarantor.workData?.antiquity || undefined,
            }
          : undefined,
      address: fisicGuarantor.address
        ? {
            ...fisicGuarantor.address,
            city: fisicGuarantor.address.city || "testing",
            country: fisicGuarantor.address.country || "Mexico",
          }
        : undefined,
      guaranteeProperty: fisicGuarantor.guaranteeProperty || undefined,
      references:
        fisicGuarantor.references && fisicGuarantor.references.length > 0
          ? fisicGuarantor.references
          : undefined,
      relationshipToApplicant:
        fisicGuarantor.relationshipToApplicant || undefined,
    };

    return transformedData;
  };

  // Data transformation function for Update Guarantor
  const transformStoreToUpdateInput = (
    storeData: typeof data,
  ): UpdateGuarantorInput => {
    const { fisicGuarantor } = storeData;

    const transformedData: UpdateGuarantorInput = {
      id: fisicGuarantor.guarantorId!,
      basicData: {
        name: fisicGuarantor.basicData?.name || undefined,
        surename: fisicGuarantor.basicData?.surename || undefined,
        email: fisicGuarantor.basicData?.email || undefined,
        nationality: fisicGuarantor.basicData?.nationality || undefined,
        localPhone: fisicGuarantor.basicData?.localPhone || undefined,
        phone: fisicGuarantor.basicData?.phone || undefined,
        cellPhone: fisicGuarantor.basicData?.cellPhone || undefined,
        rfc: fisicGuarantor.basicData?.rfc || undefined,
        typeOfId: fisicGuarantor.basicData?.typeOfId || undefined,
        immigrationDocument:
          fisicGuarantor.basicData?.immigrationDocument || undefined,
      },
      numberOfOccupants: fisicGuarantor.numberOfOccupants || undefined,
      numberOfAdults: fisicGuarantor.numberOfAdults || undefined,
      spouse:
        fisicGuarantor.spouse &&
        Object.keys(fisicGuarantor.spouse).length > 1 &&
        (fisicGuarantor.spouse.name ||
          fisicGuarantor.spouse.surename ||
          fisicGuarantor.spouse.email ||
          fisicGuarantor.spouse.cellPhone ||
          fisicGuarantor.spouse.rfc)
          ? {
              name: fisicGuarantor.spouse.name || undefined,
              surename: fisicGuarantor.spouse.surename || undefined,
              email: fisicGuarantor.spouse.email || undefined,
              cellPhone: fisicGuarantor.spouse.cellPhone || undefined,
              rfc: fisicGuarantor.spouse.rfc || undefined,
              marriageCertificate:
                fisicGuarantor.spouse.marriageCertificate || undefined,
              workData:
                fisicGuarantor.spouse.workData &&
                (fisicGuarantor.spouse.workData.occupancy ||
                  fisicGuarantor.spouse.workData.companyPhone)
                  ? {
                      occupancy:
                        fisicGuarantor.spouse.workData.occupancy || undefined,
                      companyPhone:
                        fisicGuarantor.spouse.workData.companyPhone ||
                        undefined,
                    }
                  : undefined,
            }
          : undefined,
      workData:
        fisicGuarantor.workData &&
        (fisicGuarantor.workData.occupation ||
          fisicGuarantor.workData.position ||
          fisicGuarantor.workData.companyName ||
          fisicGuarantor.workData.companyPhone ||
          fisicGuarantor.workData.department ||
          fisicGuarantor.workData.antiquity)
          ? {
              companyName: fisicGuarantor.workData?.companyName || undefined,
              occupation: fisicGuarantor.workData?.occupation || undefined,
              position: fisicGuarantor.workData?.position || undefined,
              companyPhone: fisicGuarantor.workData?.companyPhone || undefined,
              department: fisicGuarantor.workData?.department || undefined,
              antiquity: fisicGuarantor.workData?.antiquity || undefined,
            }
          : undefined,
      rfcWithKey: fisicGuarantor.rfcWithKey || undefined,
      address: fisicGuarantor.address || undefined,
      references:
        fisicGuarantor.references && fisicGuarantor.references.length > 0
          ? fisicGuarantor.references
          : undefined,
      relationshipToApplicant:
        fisicGuarantor.relationshipToApplicant || undefined,
    };

    return transformedData;
  };

  // Data transformation function for Moral Guarantors
  const transformStoreToMoralInput = (
    storeData: typeof data,
    transactionId?: string,
    prospectId?: string,
  ): MoralProspectGuarantorInput => {
    const { moralGuarantor } = storeData;

    const transformedData: MoralProspectGuarantorInput = {
      idGuarantor: moralGuarantor.idGuarantor,
      idProspect: prospectId || moralGuarantor.idProspect,
      transactionId: transactionId || moralGuarantor.transactionId,
      basicData: {
        legalName: moralGuarantor.basicData?.legalName || undefined,
        commercialName: moralGuarantor.basicData?.commercialName || undefined,
        rfc: moralGuarantor.basicData?.rfc || undefined,
        constitutionDate:
          moralGuarantor.basicData?.constitutionDate || undefined,
        giro: moralGuarantor.basicData?.giro || undefined,
      },
      primaryContact: {
        name: moralGuarantor.primaryContact?.name || undefined,
        surename: moralGuarantor.primaryContact?.surename || undefined,
        email: moralGuarantor.primaryContact?.email || undefined,
        phone: moralGuarantor.primaryContact?.phone || undefined,
        position: moralGuarantor.primaryContact?.position || undefined,
      },
      address: moralGuarantor.address || undefined,
      representatives: moralGuarantor.representatives || undefined,
      references:
        moralGuarantor.references && moralGuarantor.references.length > 0
          ? moralGuarantor.references
          : undefined,
      guaranteeProperty: moralGuarantor.guaranteeProperty || undefined,
      documents: moralGuarantor.documents || undefined,
    };

    return transformedData;
  };

  // Apollo mutation hooks
  const [createFisicGuarantor, { loading: isFisicLoading }] = useMutation(
    CREATE_FISIC_GUARANTOR,
  );
  const [createMoralGuarantor, { loading: isMoralLoading }] = useMutation(
    CREATE_MORAL_GUARANTOR,
  );

  const { upload, loadingUpload } = useUploadFile();

  const isLoading = isFisicLoading || isMoralLoading || loadingUpload;

  // Helper function to ensure we only send string URLs, not File objects
  const ensureStringValue = (value: any): string | undefined => {
    if (!value) return undefined;
    if (typeof value === "string") return value;
    if (value instanceof File) {
      console.warn(
        "[ensureStringValue] Found File object, should have been uploaded:",
        value.name,
      );
      return undefined;
    }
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
      // En modo edición, saltar directo al paso de datos del garante (step 2)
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
      if (data.guarantorType === "FISIC") {
        setFisicTransactionId(transactionId);
        if (prospectId) setFisicIdProspect(prospectId);
      } else if (data.guarantorType === "MORAL") {
        setMoralTransactionId(transactionId);
        if (prospectId) setMoralIdProspect(prospectId);
      }
    }
  }, [
    open,
    transactionId,
    prospectId,
    data.guarantorType,
    setFisicTransactionId,
    setFisicIdProspect,
    setMoralTransactionId,
    setMoralIdProspect,
  ]);

  const handleClose = () => {
    onClose();
    onCloseCreateGuarantor();
    // Resetear el formulario al cerrar
    resetForm();
  };

  const handleSubmitGuarantor = async () => {
    try {
      const isFisicGuarantor = data.guarantorType === "FISIC";
      let response;

      // Subir archivos pendientes antes de crear/actualizar

      const uploadResults = await upload();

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

      if (isFisicGuarantor) {
        // Handle Fisic Guarantor
        if (isEditMode) {
          // UPDATE MODE
          const transformedData = transformStoreToUpdateInput(data);

          // Aplicar URLs de archivos subidos si existen
          if (transformedData.spouse && uploadedFiles?.marriageCertificate) {
            transformedData.spouse.marriageCertificate =
              uploadedFiles.marriageCertificate[0] ||
              ensureStringValue(transformedData.spouse.marriageCertificate);
          }

          // Documento migratorio (solo extranjeros)
          if (transformedData.basicData) {
            transformedData.basicData.immigrationDocument =
              uploadedFiles?.immigrationDocument?.[0] ||
              ensureStringValue(transformedData.basicData.immigrationDocument);
          }

          response = await updateGuarantor[0]({
            variables: {
              data: transformedData,
            },
          });

          showToast({
            type: "success",
            title: "Garante físico actualizado",
            description: "El garante físico se ha actualizado exitosamente",
          });
        } else {
          // CREATE MODE
          const transformedData = transformStoreToFisicInput(
            data,
            transactionId,
            prospectId,
          );

          // Aplicar URLs de archivos subidos si existen
          if (transformedData.spouse && uploadedFiles?.marriageCertificate) {
            transformedData.spouse.marriageCertificate =
              uploadedFiles.marriageCertificate[0] ||
              ensureStringValue(transformedData.spouse.marriageCertificate);
          }

          // Documento migratorio (solo extranjeros)
          if (transformedData.basicData) {
            transformedData.basicData.immigrationDocument =
              uploadedFiles?.immigrationDocument?.[0] ||
              ensureStringValue(transformedData.basicData.immigrationDocument);
          }

          response = await createFisicGuarantor({
            variables: {
              data: transformedData,
            },
          });

          showToast({
            type: "success",
            title: "Garante físico creado",
            description:
              response.data?.createFisicGuarantor?.message ||
              "El garante físico se ha creado exitosamente",
          });
        }
      } else {
        // Handle Moral Guarantor
        const transformedData = transformStoreToMoralInput(
          data,
          transactionId,
          prospectId,
        );

        response = await createMoralGuarantor({
          variables: {
            data: transformedData,
          },
        });

        showToast({
          type: "success",
          title: isEditMode
            ? "Garante moral actualizado"
            : "Garante moral creado",
          description:
            response.data?.createMoralGuarantor?.message ||
            (isEditMode
              ? "El garante moral se ha actualizado exitosamente"
              : "El garante moral se ha creado exitosamente"),
        });
      }

      // Llamar al callback si se proporciona
      if (onGuarantorCreated) {
        onGuarantorCreated();
      }

      // Reset store and close modal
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
            ? "No se pudo actualizar el garante"
            : "No se pudo crear el garante"),
      });
    }
  };

  const { guarantorType } = data;
  const innerStep = data.currentStep;

  const simpleHeader = (
    <StepHeader
      breadcrumbItems={breadcrumbItemsGuarantor}
      onClose={handleClose}
    />
  );

  // Valida el inmueble en garantía antes de salir del paso de propiedad
  // (innerStep 1). Requisito al crear un fiador: situación del inmueble,
  // domicilio, escrituras y copia del predial. Elegir una propiedad existente
  // (propertyId) satisface el requisito. En edición no se bloquea (el update no
  // envía guaranteeProperty).
  const validateGuaranteeProperty = (): boolean => {
    const isFisic = data.guarantorType === "FISIC";
    const gp = isFisic
      ? data.fisicGuarantor.guaranteeProperty
      : data.moralGuarantor.guaranteeProperty;

    if (gp?.propertyId) return true;

    const missing: string[] = [];
    if (!gp?.propertyGuaranteeStatus) missing.push("situación del inmueble");

    const addr = gp?.address;
    if (!addr?.street || !addr?.number || !addr?.zip || !addr?.state)
      missing.push("domicilio en garantía");

    if (isFisic) {
      if (!gp?.propertyDeed) missing.push("escrituras");
      if (!gp?.predialReceipt) missing.push("copia del predial");
    } else {
      const docs = data.moralGuarantor.documents;
      if (!docs?.propertyDeedDocument) missing.push("escrituras");
      if (!docs?.propertyTaxCertificate) missing.push("copia del predial");
    }

    if (missing.length > 0) {
      showToast({
        type: "danger",
        title: "Faltan datos del inmueble en garantía",
        description: `Completa: ${missing.join(", ")}.`,
      });
      return false;
    }
    return true;
  };

  const handleNextInner = () => {
    if (!isEditMode && innerStep === 1 && !validateGuaranteeProperty()) return;
    if (innerStep < 2) {
      setCurrentStep(innerStep + 1);
    } else {
      handleSubmitGuarantor();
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
      body: <StepBodyGuarantorType cards={cardsDataGuarantorType} />,
      footer: (
        <StepFooter
          onBack={handleClose}
          onNext={handleNextStep}
          disabledNext={!guarantorType}
        />
      ),
    },
    {
      id: "step_2",
      header: simpleHeader,
      body: (
        <StepBodyGuarantorInner onFileSelect={handleFileSelect} mode={mode} />
      ),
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
                ? "Editar Garante"
                : "Crear Garante"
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
        isOpen={isOpenModalSaveGuarantor}
        onCancel={onCloseModalSaveGuarantor}
        onClose={onCloseModalSaveGuarantor}
        onConfirm={onCloseCreateGuarantor}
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

export default GuarantorFlow;
