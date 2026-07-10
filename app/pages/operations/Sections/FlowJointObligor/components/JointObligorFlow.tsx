import { useMutation } from "@apollo/client/index";
import React, { useEffect } from "react";
import {
  CREATE_FISIC_OBLIGADO_SOLIDARIO,
  CREATE_MORAL_OBLIGADO_SOLIDARIO,
  UPDATE_FISIC_OBLIGADO_SOLIDARIO,
  UPDATE_MORAL_OBLIGADO_SOLIDARIO,
} from "~/api/obligadoSolidario/mutations";
import { GET_TRANSACTION_BY_ID } from "~/api/transactions/queries";
import { GET_PROSPECT } from "~/api/prospect/mutations";
import { useToast } from "~/hooks";
import useUploadFile from "~/hooks/useUploadFile";
import {
  enumJointObligorType,
  useJointObligorStore,
} from "~/store/JointObligorStore";
import {
  breadcrumbItemsJointObligor,
  cardsDataJointObligor,
  Step,
} from "../@types";
import { useJointObligorPage } from "../hooks/useJointObligorPage";
import CloseModal from "./CloseModal";
import { StepFooter } from "./StepFooter";
import { StepHeader } from "./StepHeader";
import { StepBodyClient, StepBodyJointObligorType } from "./bodys";
import ModalCustom from "../../FlowProspect/components/ModalCustom";
import { log } from "node:console";

interface JointObligorFlowProps {
  open: boolean;
  onClose: () => void;
  transactionId?: string;
  prospectId?: string;
  onJointObligorCreated?: () => void;
  mode?: "create" | "update"; // Nuevo prop para indicar explícitamente el modo
}

const JointObligorFlow: React.FC<JointObligorFlowProps> = ({
  open,
  onClose,
  transactionId,
  prospectId,
  onJointObligorCreated,
  mode = "create",
}) => {
  const {
    stepControl,
    setStepControl,
    handleBackStep,
    handleNextStep,
    onCloseCreateJointObligor,
    isOpenModalSaveJointObligor,
    onCloseModalSaveJointObligor,
  } = useJointObligorPage();

  const {
    data,
    setFisicTransactionId,
    setFisicProspectId,
    setMoralTransactionId,
    setMoralProspectId,
    resetForm,
    getFisicJointObligorData,
    getMoralJointObligorData,
    setCurrentStep,
  } = useJointObligorStore();

  const { showToast } = useToast();

  const { upload, loadingUpload } = useUploadFile();

  // Usar el prop mode en lugar de derivarlo del clientId
  const isEditMode = mode === "update";

  console.log("[JointObligorFlow] Mode:", mode, "isEditMode:", isEditMode);
  console.log("[JointObligorFlow] Data:", {
    jointObligorType: data.jointObligorType,
    fisicClientId: data.fisicJointObligor.obligadoSolidarioData?.[0]?.clientId,
    moralClientId: data.moralJointObligor.obligadoSolidarioData?.[0]?.clientId,
  });

  const [createFisicJointObligor, { loading: isFisicCreateLoading }] =
    useMutation(CREATE_FISIC_OBLIGADO_SOLIDARIO, {
      refetchQueries: [
        {
          query: GET_TRANSACTION_BY_ID,
          variables: { getTransactionByIdId: transactionId },
        },
        {
          query: GET_PROSPECT,
          variables: { transactionId: transactionId },
        },
      ],
    });
  const [createMoralJointObligor, { loading: isMoralCreateLoading }] =
    useMutation(CREATE_MORAL_OBLIGADO_SOLIDARIO, {
      refetchQueries: [
        {
          query: GET_TRANSACTION_BY_ID,
          variables: { getTransactionByIdId: transactionId },
        },
        {
          query: GET_PROSPECT,
          variables: { transactionId: transactionId },
        },
      ],
    });
  const [updateFisicJointObligor, { loading: isFisicUpdateLoading }] =
    useMutation(UPDATE_FISIC_OBLIGADO_SOLIDARIO, {
      refetchQueries: [
        {
          query: GET_TRANSACTION_BY_ID,
          variables: { getTransactionByIdId: transactionId },
        },
        {
          query: GET_PROSPECT,
          variables: { transactionId: transactionId },
        },
      ],
    });
  const [updateMoralJointObligor, { loading: isMoralUpdateLoading }] =
    useMutation(UPDATE_MORAL_OBLIGADO_SOLIDARIO, {
      refetchQueries: [
        {
          query: GET_TRANSACTION_BY_ID,
          variables: { getTransactionByIdId: transactionId },
        },
        {
          query: GET_PROSPECT,
          variables: { transactionId: transactionId },
        },
      ],
    });

  const isLoading =
    isFisicCreateLoading ||
    isMoralCreateLoading ||
    isFisicUpdateLoading ||
    isMoralUpdateLoading ||
    loadingUpload;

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
      // En modo edición, saltar directo al paso de datos del obligado solidario (step 2)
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
    if (open && transactionId && prospectId) {
      if (data.jointObligorType === enumJointObligorType.FISIC) {
        setFisicTransactionId(transactionId);
        setFisicProspectId(prospectId);
      } else if (data.jointObligorType === enumJointObligorType.MORAL) {
        setMoralTransactionId(transactionId);
        setMoralProspectId(prospectId);
      }
    }
  }, [
    open,
    transactionId,
    prospectId,
    data.jointObligorType,
    setFisicTransactionId,
    setFisicProspectId,
    setMoralTransactionId,
    setMoralProspectId,
  ]);

  const handleClose = () => {
    onClose();
    onCloseCreateJointObligor();
    // Resetear el formulario al cerrar
    resetForm();
  };

  const handleSubmitJointObligor = async () => {
    try {
      const isFisicJointObligor =
        data.jointObligorType === enumJointObligorType.FISIC;
      let response;

      // Subir archivos pendientes antes de crear/actualizar
      console.log("[handleSubmitJointObligor] Uploading pending files...");
      const uploadResults = await upload();
      console.log("[handleSubmitJointObligor] Upload results:", uploadResults);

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
      console.log(
        "[handleSubmitJointObligor] Uploaded files URLs:",
        uploadedFiles,
      );

      if (isFisicJointObligor) {
        if (isEditMode) {
          // Modo UPDATE para físico
          const firstItem =
            getFisicJointObligorData().obligadoSolidarioData?.[0];

          if (!firstItem?.clientId) {
            throw new Error("No se encontró el ID del obligado solidario");
          }

          console.log(firstItem, "firstItem");

          const updateData = {
            id: firstItem.clientId,
            basicData: {
              name: firstItem.basicData?.name || undefined,
              surename: firstItem.basicData?.surename || undefined,
              email: firstItem.basicData?.email || undefined,
              nationality: firstItem.basicData?.nationality || undefined,
              localPhone: firstItem.basicData?.localPhone || undefined,
              phone: firstItem.basicData?.phone || undefined,
              rfc: firstItem.basicData?.rfc || undefined,
              typeOfId: firstItem.basicData?.typeOfId || undefined,
              readerCredential:
                firstItem.basicData?.readerCredential || undefined,
              proofAddress: firstItem.basicData?.proofAddress || undefined,
              immigrationDocument:
                firstItem.basicData?.immigrationDocument || undefined,
            },
            maritalStatus: firstItem.maritalStatus || undefined,
            numberOfOccupants: firstItem.numberOfOccupants || undefined,
            numberOfAdults: firstItem.numberOfAdults || undefined,
            spouse:
              firstItem.spouse &&
              (firstItem.spouse.name ||
                firstItem.spouse.surename ||
                firstItem.spouse.email ||
                firstItem.spouse.cellPhone ||
                firstItem.spouse.rfc ||
                firstItem.spouse.workData?.occupancy ||
                firstItem.spouse.workData?.companyPhone)
                ? {
                    name: firstItem.spouse.name || undefined,
                    surename: firstItem.spouse.surename || undefined,
                    email: firstItem.spouse.email || undefined,
                    marriageCertificate:
                      firstItem.spouse.marriageCertificate || undefined,
                    workData:
                      firstItem.spouse.workData &&
                      (firstItem.spouse.workData.occupancy ||
                        firstItem.spouse.workData.companyPhone)
                        ? {
                            occupancy:
                              firstItem.spouse.workData.occupancy || undefined,
                            companyPhone:
                              firstItem.spouse.workData.companyPhone ||
                              undefined,
                          }
                        : undefined,
                    rfc: firstItem.spouse.rfc || undefined,
                    cellPhone: firstItem.spouse.cellPhone || undefined,
                  }
                : undefined,
            rfcWithKey: firstItem.rfcWithKey || undefined,
            workData: firstItem.workData
              ? {
                  occupation: firstItem.workData.occupation || undefined,
                  position: firstItem.workData.position || undefined,
                  companyName: firstItem.workData.companyName || undefined,
                  companyPhone: firstItem.workData.companyPhone || undefined,
                  jobSeniority: firstItem.workData.jobSeniority || undefined,
                  monthlyIncome: firstItem.workData.monthlyIncome
                    ? Number(firstItem.workData.monthlyIncome)
                    : undefined,
                  antiquity: firstItem.workData.antiquity || undefined,
                  incomeStatements: (() => {
                    const statements: { title?: string; url: string }[] = [];

                    // Primero, agregar los archivos recién subidos
                    for (let i = 0; i < 3; i++) {
                      const key = `incomeStatements_${i}`;
                      if (uploadedFiles?.[key]?.[0]) {
                        statements.push({
                          title: `Comprobante ${i + 1}`,
                          url: uploadedFiles[key][0],
                        });
                      } else {
                        // Si no hay archivo nuevo, mantener el existente
                        const existing =
                          firstItem.workData.incomeStatements?.[i];
                        if (existing?.url) {
                          statements.push({
                            title: existing.title || `Comprobante ${i + 1}`,
                            url: existing.url,
                          });
                        }
                      }
                    }

                    return statements.length > 0 ? statements : undefined;
                  })(),
                }
              : undefined,
            references: (() => {
              const refs = [];
              for (let i = 0; i < 3; i++) {
                const existing = firstItem.references?.[i];
                // Solo agregar la referencia si tiene al menos nombre y teléfono
                if (existing?.name && existing?.phone) {
                  refs.push({
                    name: existing.name,
                    yearsKnown: existing.yearsKnown
                      ? Number(existing.yearsKnown)
                      : undefined,
                    phone: existing.phone,
                    relation: existing.relation || undefined,
                  });
                }
              }
              return refs.length > 0 ? refs : undefined;
            })(),
            // lastOwner se omite: el backend (ObligadoSolidarioDataInput /
            // UpdateFisicObligadoSolidarioInput) no define ese campo.
          };

          console.log(updateData, "updateData");

          // Aplicar URLs de archivos subidos
          if (updateData.basicData) {
            updateData.basicData.readerCredential =
              uploadedFiles?.readerCredential?.[0] ||
              ensureStringValue(updateData.basicData.readerCredential);
            updateData.basicData.proofAddress =
              uploadedFiles?.proofAddress?.[0] ||
              ensureStringValue(updateData.basicData.proofAddress);
            updateData.basicData.immigrationDocument =
              uploadedFiles?.immigrationDocument?.[0] ||
              ensureStringValue(updateData.basicData.immigrationDocument);
          }

          // Actualizar certificado de matrimonio del cónyuge
          if (updateData.spouse && uploadedFiles?.marriageCertificate) {
            updateData.spouse.marriageCertificate =
              uploadedFiles.marriageCertificate[0] ||
              ensureStringValue(updateData.spouse.marriageCertificate);
          }

          response = await updateFisicJointObligor({
            variables: { data: updateData },
          });

          showToast({
            type: "success",
            title: "Obligado solidario físico actualizado",
            description:
              response.data?.updateFisicObligadoSolidario ||
              "El obligado solidario físico se ha actualizado exitosamente",
          });
        } else {
          // Modo CREATE para físico
          const transformedData = getFisicJointObligorData();

          // Aplicar URLs de archivos subidos para físico
          if (
            transformedData.obligadoSolidarioData &&
            transformedData.obligadoSolidarioData[0]
          ) {
            const firstItem = transformedData.obligadoSolidarioData[0];

            // Actualizar documentos básicos
            if (firstItem.basicData) {
              firstItem.basicData.readerCredential =
                uploadedFiles?.readerCredential?.[0] ||
                ensureStringValue(firstItem.basicData.readerCredential);
              firstItem.basicData.proofAddress =
                uploadedFiles?.proofAddress?.[0] ||
                ensureStringValue(firstItem.basicData.proofAddress);
              firstItem.basicData.immigrationDocument =
                uploadedFiles?.immigrationDocument?.[0] ||
                ensureStringValue(firstItem.basicData.immigrationDocument);
            }

            // Actualizar comprobantes de ingresos (3 archivos separados)
            if (firstItem.workData) {
              const incomeStatements: { title?: string; url: string }[] = [];

              // Recopilar los 3 comprobantes
              for (let i = 0; i < 3; i++) {
                const key = `incomeStatements_${i}`;
                if (uploadedFiles?.[key]?.[0]) {
                  incomeStatements.push({
                    title: `Comprobante ${i + 1}`,
                    url: uploadedFiles[key][0],
                  });
                } else if (firstItem.workData.incomeStatements?.[i]) {
                  // Mantener el existente si no hay uno nuevo
                  const existing = firstItem.workData.incomeStatements[i];
                  if (typeof existing === "string") {
                    incomeStatements.push({
                      title: `Comprobante ${i + 1}`,
                      url: existing,
                    });
                  } else if (
                    existing &&
                    typeof existing === "object" &&
                    existing.url
                  ) {
                    incomeStatements.push({
                      title: existing.title || `Comprobante ${i + 1}`,
                      url: existing.url,
                    });
                  }
                }
              }

              firstItem.workData.incomeStatements =
                incomeStatements.length > 0 ? incomeStatements : undefined;
            }
          }

          response = await createFisicJointObligor({
            variables: {
              data: {
                ...transformedData,
                // lastOwner no es aceptado por ObligadoSolidarioDataInput.
                obligadoSolidarioData:
                  transformedData.obligadoSolidarioData?.map(
                    ({ lastOwner, ...item }) => item,
                  ),
              },
            },
          });

          showToast({
            type: "success",
            title: "Obligado solidario físico creado",
            description:
              response.data?.addFisicObligadoSolidario ||
              "El obligado solidario físico se ha creado exitosamente",
          });
        }
      } else {
        if (isEditMode) {
          // Modo UPDATE para moral
          const firstItem =
            getMoralJointObligorData().obligadoSolidarioData?.[0];

          if (!firstItem?.clientId) {
            throw new Error("No se encontró el ID del obligado solidario");
          }

          const updateData = {
            id: firstItem.clientId,
            basicData: firstItem.basicData,
            primaryContact: firstItem.primaryContact,
            address: firstItem.address,
            representatives: firstItem.representatives,
            documents: firstItem.documents,
            references: firstItem.references,
          };

          // Aplicar URLs de archivos subidos
          if (updateData.documents) {
            updateData.documents.representativeIdDocument =
              uploadedFiles?.representativeIdDocument?.[0] ||
              ensureStringValue(updateData.documents.representativeIdDocument);
            updateData.documents.articlesOfIncorporation =
              uploadedFiles?.articlesOfIncorporation?.[0] ||
              ensureStringValue(updateData.documents.articlesOfIncorporation);
            updateData.documents.rfcDocument =
              uploadedFiles?.rfcDocument?.[0] ||
              ensureStringValue(updateData.documents.rfcDocument);
            updateData.documents.proofAddress =
              uploadedFiles?.proofAddress?.[0] ||
              ensureStringValue(updateData.documents.proofAddress);
          }

          response = await updateMoralJointObligor({
            variables: { data: updateData },
          });

          showToast({
            type: "success",
            title: "Obligado solidario moral actualizado",
            description:
              response.data?.updateMoralObligadoSolidario ||
              "El obligado solidario moral se ha actualizado exitosamente",
          });
        } else {
          // Modo CREATE para moral
          const transformedData = getMoralJointObligorData();

          // Aplicar URLs de archivos subidos para moral
          if (
            transformedData.obligadoSolidarioData &&
            transformedData.obligadoSolidarioData[0]
          ) {
            const firstItem = transformedData.obligadoSolidarioData[0];

            if (firstItem.documents) {
              firstItem.documents.representativeIdDocument =
                uploadedFiles?.representativeIdDocument?.[0] ||
                ensureStringValue(firstItem.documents.representativeIdDocument);
              firstItem.documents.articlesOfIncorporation =
                uploadedFiles?.articlesOfIncorporation?.[0] ||
                ensureStringValue(firstItem.documents.articlesOfIncorporation);
              firstItem.documents.rfcDocument =
                uploadedFiles?.rfcDocument?.[0] ||
                ensureStringValue(firstItem.documents.rfcDocument);
              firstItem.documents.proofAddress =
                uploadedFiles?.proofAddress?.[0] ||
                ensureStringValue(firstItem.documents.proofAddress);
            }
          }

          response = await createMoralJointObligor({
            variables: { data: transformedData },
          });

          showToast({
            type: "success",
            title: "Obligado solidario moral creado",
            description:
              response.data?.addMoralObligadoSolidario ||
              "El obligado solidario moral se ha creado exitosamente",
          });
        }
      }

      if (onJointObligorCreated) {
        onJointObligorCreated();
      }

      resetForm();
      handleClose();
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error",
        description:
          error.message ||
          (isEditMode
            ? "No se pudo actualizar el obligado solidario"
            : "No se pudo crear el obligado solidario"),
      });
    }
  };

  const { jointObligorType } = data;
  const innerStep = data.currentStep;

  const simpleHeader = (
    <StepHeader
      breadcrumbItems={breadcrumbItemsJointObligor}
      onClose={handleClose}
    />
  );

  const handleNextInner = () => {
    if (innerStep < 2) {
      setCurrentStep(innerStep + 1);
    } else {
      handleSubmitJointObligor();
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
      body: <StepBodyJointObligorType cards={cardsDataJointObligor} />,
      footer: (
        <StepFooter
          onBack={handleClose}
          onNext={handleNextStep}
          disabledNext={!jointObligorType}
        />
      ),
    },
    {
      id: "step_2",
      header: simpleHeader,
      body: (
        <StepBodyClient
          onClose={handleClose}
          onFileSelect={handleFileSelect}
          mode={mode}
        />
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
                ? "Editar Obligado Solidario"
                : "Crear Obligado Solidario"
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
        isOpen={isOpenModalSaveJointObligor}
        onCancel={onCloseModalSaveJointObligor}
        onClose={onCloseModalSaveJointObligor}
        onConfirm={onCloseCreateJointObligor}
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

export default JointObligorFlow;
