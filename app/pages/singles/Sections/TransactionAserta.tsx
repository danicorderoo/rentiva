import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Icon } from "@iconify/react/dist/iconify.js";
import { ButtonBack, RequestDataModal } from "~/components";
import AsertaProspectCard from "~/components/AsertaProspectCard";
import { AtLoader } from "~/lib/atomic";
import { useDashboardStore } from "~/store/dashboardStore";
import { AtButton } from "~/lib/atomic";
import { Color } from "~/lib/@types";
import { MlStepper } from "~/lib/atomic/molecules";
import { PersonFilterEnum } from "~/pages/clients/@types";
import useClientsForms from "~/pages/clients/useClientsForms";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { Chip } from "@heroui/chip";
import { tagConfigMap } from "~/utils";
import { NewClientModal } from "./AddRolModal";
import { Transaction } from "~/api/transactions/types";
import { getInputsOperationsData } from "~/utils/forms/formsCreateClient";
import { useProspect } from "~/hooks/useProspect";
import { useParams } from "@remix-run/react";
import { ProspectFlow } from "~/pages/operations/Sections/FlowProspect";
import { useProspectPage } from "~/pages/operations/Sections/FlowProspect/hooks";
import { useProspectStore } from "~/store/ProspectStore";
import { ProspectData } from "~/api/prospect/types";
import { AtChip, AtIcon, AtTypographic } from "~/lib/atomic/atoms";
import {
  MaintenanceFeeIncludedType,
  PropertyUseType,
} from "~/api/transactions/types";
import { OperationsFlow } from "~/pages/operations/Sections/FlowNew";
import { TypeOfProspect } from "~/api/owner/types";
import { generateAsertaPDF } from "~/utils/pdf/generateAsertaPDF";
import { useTransactionStore } from "~/store/TransactionStore";
import { useTransitionsPage } from "~/pages/singles/useTransitionsPage";
import { useAserta } from "~/hooks/useAserta";
import StatusChip from "~/components/StatusChip";

interface TransactionAsertaProps {
  tags: string[];
  onBack: () => void;
  refetch: () => void;
  operation: Transaction;
  setIsCreate: (value: boolean) => void;
}

const ASERTA_STEPS = [
  { id: 1, label: "Datos renta" },
  { id: 2, label: "Datos inquilino" },
  { id: 3, label: "Investigación" },
  { id: 4, label: "Biometría" },
  { id: 5, label: "Facturación" },
  { id: 6, label: "Revisión contrato" },
  { id: 7, label: "Firma" },
  { id: 8, label: "Enviar póliza" },
  { id: 9, label: "Vigente" },
];

function getAsertaStep(status?: string | null): number {
  switch (status) {
    case "ASERTA_PENDING":
    case "PENDING":
      return 1;
    case "BIOMETRY_PENDING":
      return 2;
    case "FACTURACION_PENDING":
      return 3;
    case "CONTRACT_REVIEW":
      return 4;
    case "SIGNATURE":
      return 5;
    case "SEND_POLICY":
      return 6;
    case "ACTIVE":
    case "COMPLETED":
      return 7;
    default:
      return 0;
  }
}

const statusChipMap: Record<string, { label: string; color: string }> = {
  PENDING: { label: "Pendiente", color: "fbYellow1" },
  COMPLETED: { label: "Completado", color: "green1" },
  GRANTED: { label: "Otorgado", color: "green1" },
  DENIED: { label: "Denegado", color: "fbRed2" },
};

const TransactionAserta: React.FC<TransactionAsertaProps> = ({
  tags,
  onBack,
  refetch,
  operation,
  setIsCreate,
}) => {
  const { operationId } = useParams();
  const [tagsClient, setTagsClient] = useState<string[]>(tags);
  const [mode, setMode] = useState<"edit" | "view">("view");
  const [isRequestDataOpen, setIsRequestDataOpen] = useState(false);
  const asertaCase = operation.asertaCase;
  const hasOwner =
    !!(operation as any)?.owner?.owner?._id || !!(operation as any)?.owner?._id;

  const [stepControl, setStepControl] = useState(() => {
    if (!hasOwner) return 0;
    const step = getAsertaStep(asertaCase?.status);
    return step === 0 ? 1 : step;
  });
  const [isFlowOpen, setIsFlowOpen] = useState(false);

  const { setBreadcrumbs } = useDashboardStore();
  const { setTypeForm } = useClientsForms();
  const { setStep, setData } = useTransactionStore();
  const {
    showModal: isEditFlowOpen,
    setShowModal: setIsEditFlowOpen,
    takeTransaction,
  } = useTransitionsPage();
  const { getProspect } = useProspect();
  const { getAsertaCaseById } = useAserta();
  const [fetchAsertaCase, { data: asertaCaseData }] = getAsertaCaseById;
  const {
    onOpenChangeCreateProspect,
    isOpenCreateProspect,
    onCloseCreateProspect,
  } = useProspectPage();

  const [isEditingProspect, setIsEditingProspect] = useState(false);
  const { loadFisicProspectForEdit, loadMoralProspectForEdit } =
    useProspectStore();

  const {
    data: dataProspect,
    refetch: refetchProspect,
    loading: loadingProspect,
  } = getProspect;

  const fetchProspect = useCallback(() => {
    refetchProspect({ transactionId: operationId });
  }, [operationId]);

  const handleEditProspect = (prospect: ProspectData) => {
    console.log("[TransactionAserta] Editing prospect:", prospect);
    setIsEditingProspect(true);

    if (prospect.prospectType === "Client") {
      loadFisicProspectForEdit(prospect);
    } else {
      loadMoralProspectForEdit(prospect);
    }
    onOpenChangeCreateProspect();
  };

  const handleCloseProspectFlow = () => {
    setIsEditingProspect(false);
    onCloseCreateProspect();
  };

  useEffect(() => {
    console.log(
      "[TransactionAserta] isEditingProspect changed:",
      isEditingProspect,
    );
  }, [isEditingProspect]);

  const handleOpenOwnerFlow = () => {
    // Pre-cargar datos de la operación existente en el store
    setData((prev) => ({
      ...prev,
      id: operationId || "",
      type: operation.type,
      asertaCaseId: asertaCase?._id ?? null,
      rental: {
        ...prev.rental,
        policyProductId: operation.product?.id ?? prev.rental.policyProductId,
        amount: operation.leaseDetails?.amount ?? prev.rental.amount,
      },
    }));
    // Ir al step de elegir tipo de propietario (físico o legal) = step_4 → currentStep 3
    setStep(3);
    setIsFlowOpen(true);
  };

  // Only show the OWNER chip when there's no owner
  const visibleTags = hasOwner
    ? tagsClient
    : tagsClient.filter((t) => t === "OWNER");

  const typeForm = tags[0];
  const form = useForm<any>({
    mode: "all",
  });

  useEffect(() => {
    if (!hasOwner) {
      setStepControl(0);
    } else {
      const step = getAsertaStep(asertaCase?.status);
      setStepControl(step === 0 ? 1 : step);
    }
  }, [hasOwner, asertaCase?.status]);

  useEffect(() => {
    fetchProspect();
  }, [operationId]);

  useEffect(() => {
    if (asertaCase?._id) {
      fetchAsertaCase({ variables: { id: asertaCase._id } });
    }
  }, [asertaCase?._id]);
  useEffect(() => {
    setTagsClient(tags);
  }, [tags]);
  useEffect(() => {
    if (typeForm) setTypeForm(typeForm);
  }, [typeForm, setTypeForm]);

  useEffect(() => {
    if (!operation) return;
    const op = operation as any;
    const resetData =
      typeForm === PersonFilterEnum.LEGAL
        ? {
            data: {
              id: op.id,
              name: op.name || "",
              email: op.email || "",
              phone: op.phone || "",
              address: op.address || {},
              note: op.note || "",
              role: op.role || [],
              rfc: op.rfc || "",
              businessActivity: op.businessActivity || "",
              webPage: op.webPage || "",
              powerOfAttorney: op.powerOfAttorney || "",
              articlesOfIncorporation: op.articlesOfIncorporation || "",
              taxStatusCertificate: op.taxStatusCertificate || "",
              localPhone: op.localPhone || "",
            },
          }
        : {
            data: {
              id: op.id,
              owner: {
                name: op?.owner?.owner
                  ? `${op.owner.owner.name || ""} ${
                      op.owner.owner.surename || ""
                    }`.trim()
                  : "--",
                email: op?.owner?.owner?.email || "--",
                phone: op?.owner?.owner?.phone || "--",
                localPhone: op?.owner?.owner?.localPhone || "--",
              },
              rentalProperty: {
                address: {
                  street: op?.rentalProperty?.street || "--",
                  interior: op?.rentalProperty?.interiorNumber || "--",
                  zip: op?.rentalProperty?.postalCode || "--",
                  neighbor: op?.rentalProperty?.neighborhood || "--",
                  state: op?.rentalProperty?.state || "--",
                  district: op?.rentalProperty?.district || "--",
                },
                area: op?.rentalProperty?.area || "--",
                rooms: op?.rentalProperty?.rooms || "--",
                bathrooms: op?.rentalProperty?.bathrooms || "--",
                gasType: op?.rentalProperty?.gasType || "--",
                independentServiceRoom: op?.rentalProperty
                  ?.independentServiceRoom
                  ? true
                  : false,
                proofService: op?.rentalProperty?.proofService || "--",
              },
              leaseDetails: {
                amount:
                  op?.leaseDetails?.amount != null
                    ? `$ ${op.leaseDetails.amount}`
                    : "--",
                plan: "BLACK",
                startDate: op?.leaseDetails?.startDate?.split("T")[0] || "--",
                endDate: op?.leaseDetails?.endDate?.split("T")[0] || "--",
                monthlyRent: op?.leaseDetails?.monthlyRent || "--",
                durationInMonths: op?.leaseDetails?.durationInMonths || "--",
                securityDeposit: op?.leaseDetails?.securityDeposit?.isRequired
                  ? true
                  : false,
                securityDepositAmount:
                  op?.leaseDetails?.securityDeposit?.amount || "--",
                securityDepositAdditional:
                  op?.leaseDetails?.securityDeposit?.additional || "--",
                specificUse: op?.leaseDetails?.specificUse || "--",
                propertyUse:
                  (PropertyUseType as any)[op?.leaseDetails?.propertyUse] ||
                  "--",
                customClauses: {
                  lateFees: op?.leaseDetails?.customClauses?.lateFees ?? "--",
                  monthlyPercentage:
                    op?.leaseDetails?.customClauses?.monthlyPercentage || "--",
                  maintenanceFeeIncluded:
                    op?.leaseDetails?.customClauses?.maintenanceFeeIncluded ===
                    MaintenanceFeeIncludedType.INCLUDED
                      ? "Incluida"
                      : op?.leaseDetails?.customClauses
                          ?.maintenanceFeeIncluded == null
                      ? "--"
                      : "No incluida",
                  maintenanceAmount:
                    op?.leaseDetails?.customClauses?.maintenanceAmount || "--",
                  parking: op?.leaseDetails?.customClauses?.parking ?? "--",
                  parkingSpaceNumber:
                    op?.leaseDetails?.customClauses?.parkingSpaceNumber || "--",
                  petsAllowed:
                    op?.leaseDetails?.customClauses?.petsAllowed ?? "--",
                  useOfCommonAreas:
                    op?.leaseDetails?.customClauses?.useOfCommonAreas ?? "--",
                  attachInventory:
                    op?.leaseDetails?.customClauses?.attachInventory ?? "--",
                  noParkingNumber:
                    op?.leaseDetails?.customClauses?.noParkingNumber ?? "--",
                  otherSpecifications:
                    op?.leaseDetails?.customClauses?.otherSpecifications || "",
                },
              },
              role: op.role || [],
            },
          };
    form.reset(resetData);
  }, [operation, typeForm, form]);

  const { internalId } = useMemo(
    () => ({ internalId: operation.internalId }),
    [operation],
  );

  useEffect(() => {
    setBreadcrumbs([
      { label: "Operaciones", href: "/transactions" },
      { label: internalId, href: "", isCurrent: true },
    ]);
  }, [setBreadcrumbs, internalId]);

  const toggleEditMode = () =>
    setMode((prev) => (prev === "view" ? "edit" : "view"));

  // TransactionAserta siempre usa el plan R_BLACK
  const inputsOperationsData = useMemo(
    () => getInputsOperationsData("R_BLACK"),
    [],
  );

  const canShowAnticipo = useMemo(() => {
    const prospects = dataProspect?.getProspects ?? [];
    if (!hasOwner || prospects.length === 0) return false;
    return prospects.every((p) => {
      const inquilinoComplete = !!p.isCompletedInformation;
      const hasGuarantor = !!p.guarantor;
      const hasObligado = !!p.obligadosSolidarios?.length;
      const fiadorComplete =
        !hasGuarantor || !!p.guarantor?.isCompletedInformation;
      const obligadoComplete =
        !hasObligado ||
        p.obligadosSolidarios!.every((o) => !!o?.isCompletedInformation);
      return inquilinoComplete && fiadorComplete && obligadoComplete;
    });
  }, [dataProspect, hasOwner]);

  const handleSave = async () => {
    // same save logic as Transaction.tsx — omitted for brevity, handled by parent refetch
  };

  const prospectStatusChip = (statusForm?: string | null) => {
    const cfg = statusChipMap[statusForm ?? ""] ?? {
      label: statusForm ?? "Faltan datos",
      color: "fbRed2",
    };
    return (
      <AtChip
        variant="solid"
        color={cfg.color as any}
        radius="sm"
        className="text-xs"
      >
        {cfg.label}
      </AtChip>
    );
  };

  return (
    <div
      className="flex flex-col justify-start items-start gap-3 mt-4 ml-4 pr-8 w-full overflow-hidden"
      style={{ height: "calc(100vh - 50px)" }}
    >
      <ButtonBack onClick={onBack} />
      <div className="flex justify-center w-full shrink-0">
        <MlStepper
          setStepControl={setStepControl}
          activeStep={stepControl}
          steps={ASERTA_STEPS}
        />
      </div>

      <div
        className="flex items-stretch gap-4 pb-4 w-full overflow-hidden"
        style={{ height: "calc(100vh - 260px)" }}
      >
        {/* ── Panel izquierdo ── */}
        <div
          className="flex flex-col bg-light-neutral9 p-5 rounded-lg w-full max-w-5xl overflow-hidden"
          style={{ minHeight: "100%", maxHeight: "100%" }}
        >
          <div
            className={`mb-4 flex shrink-0 items-center gap-2 px-4 ${
              mode === "edit" ? "justify-between" : "justify-start"
            }`}
          >
            {mode === "edit" && (
              <NewClientModal
                roles={tagsClient}
                onConfirm={(selected, roles) => {
                  const all = [tagsClient[0], ...roles].filter(Boolean);
                  setTagsClient(Array.from(new Set(all)));
                }}
              />
            )}
          </div>

          <div className="flex flex-col flex-1 justify-between min-h-0 overflow-hidden">
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
              <div className="p-4">
                <div className="flex items-center gap-2">
                  <AtTypographic level="h1" color="neutral1">
                    Datos básicos
                  </AtTypographic>
                  {visibleTags.map((tag) => {
                    const tagConfig = tagConfigMap[
                      tag as keyof typeof tagConfigMap
                    ] || {
                      label: tag,
                      color: "gray" as Color,
                      tailwindClass: "",
                    };
                    return (
                      <Chip
                        key={tag}
                        variant="solid"
                        className={`${tagConfig.tailwindClass} flex items-center justify-center rounded-[4px] border-none text-xs font-semibold text-light-neutral9 shadow-none`}
                      >
                        {tagConfig.label}
                      </Chip>
                    );
                  })}
                </div>
                {hasOwner ? (
                  <OrForm
                    form={form}
                    inputs={inputsOperationsData}
                    readOnly={mode === "view"}
                  />
                ) : (
                  <>
                    <OrForm
                      form={form}
                      inputs={inputsOperationsData}
                      readOnly={true}
                    />
                  </>
                )}
              </div>
            </div>

            {hasOwner && (
              <div className="flex gap-2 bg-default-50 p-3 border-default-100 border-t shrink-0">
                {mode === "view" ? (
                  <>
                    <AtButton
                      onClick={() => takeTransaction(operationId!)}
                      className="flex-1 bg-light-blue4 text-white"
                    >
                      Editar datos
                    </AtButton>
                    <AtButton
                      variant="flat"
                      className="flex-1 bg-light-blue1 text-white"
                      onClick={() => setIsRequestDataOpen(true)}
                    >
                      Solicitar al cliente sus datos
                    </AtButton>
                    <AtButton
                      isIconOnly
                      variant="flat"
                      className="bg-light-blue1 text-white"
                      onClick={() =>
                        generateAsertaPDF(
                          operation,
                          asertaCaseData,
                          dataProspect?.getProspects,
                        )
                      }
                    >
                      <AtIcon
                        library="iconify"
                        name="lucide:download"
                        size={14}
                      />
                    </AtButton>
                  </>
                ) : (
                  <AtButton
                    onClick={handleSave}
                    className="flex-1 bg-light-blue4 text-white"
                    fullWidth
                  >
                    Guardar datos
                  </AtButton>
                )}
              </div>
            )}
          </div>
          {!hasOwner && (
            <div className="flex mt-4 w-full">
              <AtButton
                variant="solid"
                color="blue4"
                onClick={handleOpenOwnerFlow}
                fullWidth
              >
                <AtIcon
                  name="material-symbols:add-circle-outline-rounded"
                  size={20}
                  variant="solid"
                  color="neutral9"
                />
                Agregar propietario
              </AtButton>
            </div>
          )}
        </div>

        {/* ── Panel derecho: vista Aserta ── */}
        <div
          className="flex flex-col gap-4 bg-light-neutral9 p-5 rounded-lg w-full max-w-5xl overflow-y-auto custom-scrollbar"
          style={{ minHeight: "100%", maxHeight: "100%" }}
        >
          {/* Header */}
          <div className="flex justify-between items-center">
            <AtTypographic level="span" color="neutral1">
              Datos del inquilino
            </AtTypographic>
            <AtButton
              size="md"
              color="blue4"
              variant="solid"
              onClick={onOpenChangeCreateProspect}
              isDisabled={(dataProspect as any)?.getProspects?.length === 0}
            >
              <AtIcon
                name="material-symbols:add-circle-outline-rounded"
                size={24}
                color="neutral9"
              />
              Nuevo prospecto
            </AtButton>
          </div>

          {/* Prospecto card */}
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {loadingProspect ? (
              <div className="flex justify-center items-center py-8">
                <AtLoader variant="plus-icon" size="3xl" color="blue4" />
              </div>
            ) : (dataProspect as any)?.getProspects?.length > 0 ? (
              <div className="flex flex-col gap-3">
                {(dataProspect as any).getProspects.map(
                  (item: any, index: number) => (
                    <AsertaProspectCard
                      key={item._id ?? index}
                      prospect={item}
                      index={index + 1}
                      asertaCase={asertaCase}
                      hasOwner={hasOwner}
                      asertaCotizacion={
                        asertaCaseData?.getAsertaCaseById?.asertaCotizacion
                      }
                      onEditProspect={handleEditProspect}
                      onGuarantorCreated={() => {
                        refetchProspect({ transactionId: operationId });
                        refetch();
                      }}
                      onJointObligorCreated={() => {
                        refetchProspect({ transactionId: operationId });
                        refetch();
                      }}
                    />
                  ),
                )}
              </div>
            ) : asertaCase ? (
              <AsertaProspectCard
                prospect={
                  {
                    _id: asertaCase._id ?? "",
                    prospectType: "Client",
                    prospect: {
                      name: asertaCase.prospectEmail ?? "Pendiente",
                      surename: "",
                      email: asertaCase.prospectEmail ?? "",
                    },
                    isCompletedInformation:
                      asertaCase.prospectData?.statusForm === "COMPLETED",
                    missingFields: [],
                  } as any
                }
                index={1}
                asertaCase={asertaCase}
                hasOwner={hasOwner}
                asertaCotizacion={
                  asertaCaseData?.getAsertaCaseById?.asertaCotizacion
                }
                onEditProspect={handleEditProspect}
                onGuarantorCreated={() => {
                  refetchProspect({ transactionId: operationId });
                  refetch();
                }}
              />
            ) : null}
          </div>
          {/* Pago del anticipo */}
          {canShowAnticipo && (
            <AtButton size="md" variant="solid" color="blue4">
              Pago de anticipo
            </AtButton>
          )}
        </div>
      </div>

      <ProspectFlow
        open={isOpenCreateProspect}
        onClose={handleCloseProspectFlow}
        transactionId={operationId}
        onProspectCreated={() =>
          refetchProspect({ transactionId: operationId })
        }
        mode={isEditingProspect ? "update" : "create"}
      />

      <OperationsFlow
        open={isFlowOpen || isEditFlowOpen}
        onClose={() => {
          setIsFlowOpen(false);
          setIsEditFlowOpen(false);
        }}
        transactionId={operationId}
      />
      <RequestDataModal
        open={isRequestDataOpen}
        onClose={() => setIsRequestDataOpen(false)}
        defaultEmail={asertaCase?.prospectEmail}
        typeOfProspect={TypeOfProspect.GUARANTOR}
      />
    </div>
  );
};

export default TransactionAserta;
