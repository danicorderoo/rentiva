import { useParams } from "@remix-run/react";
import { Icon } from "@iconify/react";
import { Divider } from "@heroui/divider";
import { AtButton, AtChip, AtTypographic } from "~/lib/atomic";
import { useDisclosure } from "@heroui/modal";
import { useState } from "react";
import {
  ProspectData,
  FisicProspect,
  MoralProspect,
} from "~/api/prospect/types";
import { ObligadoSolidarioData } from "~/api/obligadoSolidario/types";
import { GuarantorFlow } from "~/pages/operations/Sections/FlowGuarantor";
import { JointObligorFlow } from "~/pages/operations/Sections/FlowJointObligor";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useJointObligorStore } from "~/store/JointObligorStore";
import { useAserta } from "~/hooks/useAserta";
import { useToast } from "~/hooks";
import {
  asertaChipColor,
  asertaStatusLabel,
  isGrantedStatus,
} from "~/utils/asertaStatus";
import StatusChip from "./StatusChip";
import AsertaRatingModal from "./AsertaRatingModal";
import ProspectInfoPanel from "./ProspectInfoPanel";
//test
interface AsertaCase {
  _id?: string | null;
  status?: string | null;
  rent?: number | null;
  prospectData?: { statusForm?: string | null } | null;
  obligadoSolidarioData?: { statusForm?: string | null } | null;
}

interface AsertaProspectCardProps {
  prospect: ProspectData;
  index: number;
  asertaCase?: AsertaCase | null;
  onEditProspect?: (prospect: ProspectData) => void;
  onGuarantorCreated?: () => void;
  onJointObligorCreated?: () => void;
  hasOwner?: boolean;
  asertaCotizacion?: {
    primaNeta?: number | null;
    meses?: number | null;
    monto?: number | null;
    iva?: number | null;
    primaTotal?: number | null;
    sumaAsegurada?: number | null;
  } | null;
}

export default function AsertaProspectCard({
  prospect,
  index,
  asertaCase,
  onEditProspect,
  onGuarantorCreated,
  onJointObligorCreated,
  hasOwner = false,
  asertaCotizacion,
}: AsertaProspectCardProps) {
  const { operationId: transactionId } = useParams();
  const { resetForm } = useGuarantorStore();
  const {
    resetForm: resetJointObligorForm,
    loadFisicJointObligorForEdit,
    loadMoralJointObligorForEdit,
  } = useJointObligorStore();
  const { requestRating } = useAserta();
  const { showToast } = useToast();
  const [ratingStatus, setRatingStatus] = useState<string | null>(null);
  const [ratingLoading, setRatingLoading] = useState(false);
  const [ratingResult, setRatingResult] = useState<any>(null);
  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);
  const [isEditingJointObligor, setIsEditingJointObligor] = useState(false);

  const handleRequestRating = async (amount?: number) => {
    if (!asertaCase?._id) return;
    try {
      setRatingLoading(true);
      const [mutate] = requestRating;
      const result = await mutate({
        variables: { data: { idAsertaCase: asertaCase._id } },
      });
      const status = result.data?.requestRating?.status;
      if (status) {
        setRatingStatus(status);
        setRatingResult({
          status,
          message: result.data?.requestRating?.message,
        });
      }
    } catch {
      showToast({
        type: "danger",
        title: "Error",
        description: "No se pudo obtener el rating de Fidenza",
      });
    } finally {
      setRatingLoading(false);
    }
  };

  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenObligado,
    onOpen: onOpenObligado,
    onClose: onCloseObligado,
  } = useDisclosure();

  const handleOpenGuarantorFlow = () => {
    resetForm();
    onOpen();
  };

  const handleOpenObligadoFlow = () => {
    resetJointObligorForm();
    setIsEditingJointObligor(false);
    onOpenObligado();
  };

  const handleEditJointObligor = (jointObligor: ObligadoSolidarioData) => {
    console.log("[AsertaProspectCard] Editing joint obligor:", jointObligor);
    setIsEditingJointObligor(true);

    // Cargar los datos del obligado solidario en el store según su tipo
    if (jointObligor.obligadoSolidarioType === "Client") {
      loadFisicJointObligorForEdit(jointObligor);
    } else {
      loadMoralJointObligorForEdit(jointObligor);
    }

    // Abrir el modal de JointObligorFlow
    onOpenObligado();
  };

  const handleCloseObligadoFlow = () => {
    setIsEditingJointObligor(false);
    onCloseObligado();
  };

  const inquilinoComplete = !!prospect.isCompletedInformation;

  // Derive inquilino status from asertaCase.prospectData if available
  const prospectStatusForm = asertaCase?.prospectData?.statusForm;
  const inquilinoStatus: "completed" | "pending" | "missing" =
    prospectStatusForm === "COMPLETED"
      ? "completed"
      : prospectStatusForm === "PENDING"
      ? "pending"
      : inquilinoComplete
      ? "completed"
      : "missing";

  const prospectName =
    prospect.prospectType === "Client"
      ? `${(prospect.prospect as FisicProspect).name || ""} ${
          (prospect.prospect as FisicProspect).surename || ""
        }`.trim()
      : (prospect.prospect as MoralProspect).legalName || "";

  const prospectEmail =
    prospect.prospectType === "Client"
      ? (prospect.prospect as FisicProspect).email || ""
      : "";

  const isPending = inquilinoStatus === "pending";
  const displayName = isPending || !prospectName ? "--" : prospectName;
  const displayEmail = isPending || !prospectEmail ? "--" : prospectEmail;

  const effectiveStatus = ratingStatus ?? asertaCase?.status;

  const hasGuarantor = !!prospect.guarantor;
  const hasObligado =
    prospect.obligadosSolidarios && prospect.obligadosSolidarios.length > 0;

  const fiadorComplete =
    !hasGuarantor || !!prospect.guarantor?.isCompletedInformation;
  const obligadoComplete =
    !hasObligado ||
    prospect.obligadosSolidarios!.every(
      (item) => !!item?.isCompletedInformation,
    );

  if (isInfoPanelOpen) {
    return (
      <ProspectInfoPanel
        isOpen
        onClose={() => setIsInfoPanelOpen(false)}
        prospect={prospect}
        asertaCotizacion={asertaCotizacion}
      />
    );
  }

  return (
    <>
      <div className="flex flex-col gap-4 bg-light-neutral9 px-5 py-4 border border-light-neutral7 rounded-lg w-full">
        {/* ── Header: prospecto ── */}
        <div className="flex flex-col gap-1">
          <div className="flex justify-between items-center">
            <AtTypographic level="span" color="neutral2">
              Prospecto #{index}
            </AtTypographic>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setIsInfoPanelOpen(true)}
                className="font-semibold text-light-blue1 text-sm hover:underline"
              >
                Ver info
              </button>
              <Icon
                icon="material-symbols:more-horiz"
                className="text-light-neutral1 text-base cursor-pointer"
              />
            </div>
          </div>
          <AtTypographic level="span" color="neutral1">
            {displayName} | {displayEmail}
          </AtTypographic>
          <div className="flex gap-2 mt-1">
            <AtChip
              color={prospect.prospectType === "Client" ? "green3" : "fbRed3"}
              radius="sm"
              size="sm"
            >
              {prospect.prospectType === "Client"
                ? "Persona física"
                : "Persona moral"}
            </AtChip>
            {!prospect.isCompletedInformation && (
              <AtChip color="purple2" radius="sm" size="sm">
                Faltan datos
              </AtChip>
            )}
          </div>
        </div>

        <Divider className="text-light-blue7" />

        {/* ── Card aseguradora ── */}
        <div className="flex flex-col gap-2 bg-light-neutral8 p-4 border border-light-neutral6 rounded-xl">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <AtTypographic level="span" color="neutral1">
                Aseguradora
              </AtTypographic>
              <img
                src="/images/logo-fidenza.svg"
                alt="Fidenza Fianzas"
                className="h-10"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
            </div>
            <AtButton
              size="sm"
              variant="light"
              color="blue4"
              onClick={() => setIsRatingModalOpen(true)}
              disabled={!asertaCase?._id}
            >
              Ver informe de la aseguradora
            </AtButton>
          </div>
          <div>
            <AtTypographic level="p" color="neutral3" className="mb-1">
              Estado de la aseguradora
            </AtTypographic>
            <AtChip
              variant="solid"
              color={asertaChipColor(effectiveStatus)}
              radius="sm"
              className="text-xs"
            >
              {asertaStatusLabel(effectiveStatus)}
            </AtChip>
          </div>
        </div>

        {/* ── Pago de la póliza ── */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <AtTypographic level="span" color="neutral1">
              Pago de la póliza
            </AtTypographic>
          </div>
          <StatusChip
            label="Pago de la póliza"
            labelColor="fbOrage1"
            status="pending"
          />
        </div>

        {/* ── Datos de las partes ── */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <AtTypographic level="span" color="neutral1">
              Datos de las partes
            </AtTypographic>
            {hasOwner && isGrantedStatus(effectiveStatus) && (
              <div className="flex items-center gap-4">
                {!hasGuarantor && (
                  <AtButton
                    size="sm"
                    variant="light"
                    color="blue1"
                    className="p-0 text-sm"
                    onClick={handleOpenGuarantorFlow}
                  >
                    Agregar fiador
                  </AtButton>
                )}
                <AtButton
                  size="sm"
                  variant="light"
                  color="blue1"
                  className="p-0 text-sm"
                  onClick={handleOpenObligadoFlow}
                >
                  Agregar obligado solidario
                </AtButton>
              </div>
            )}
          </div>

          {/* Inquilino */}
          <StatusChip
            label="Inquilino"
            labelColor="blue4"
            labelVariant="solid"
            status={inquilinoStatus}
            missingFields={prospect.missingFields}
            actions={[
              ...(inquilinoStatus !== "completed"
                ? [
                    {
                      iconName: "material-symbols:send-outline-rounded",
                      iconColor: "blue4" as const,
                      onClick: () => {},
                    },
                    {
                      iconName: "material-symbols:edit-square-outline-rounded",
                      iconColor: "blue4" as const,
                      onClick: () => onEditProspect?.(prospect),
                    },
                  ]
                : []),
            ]}
          />

          {/* Obligados solidarios */}
          {hasObligado &&
            prospect.obligadosSolidarios!.map((item, i) => (
              <StatusChip
                key={i}
                label="Obligado solidario"
                labelColor="fbYellow1"
                labelVariant="solid"
                status={item?.isCompletedInformation ? "completed" : "missing"}
                missingFields={item?.missingFields}
                actions={[
                  ...(!item?.isCompletedInformation
                    ? [
                        {
                          iconName: "material-symbols:send-outline-rounded",
                          iconColor: "blue4" as const,
                          onClick: () => {},
                        },
                        {
                          iconName:
                            "material-symbols:edit-square-outline-rounded",
                          iconColor: "blue4" as const,
                          onClick: () => handleEditJointObligor(item),
                        },
                      ]
                    : []),
                  {
                    iconName: "material-symbols:delete-outline-rounded",
                    iconColor: "fbRed2" as const,
                    borderColor: "light-fbRed2",
                    onClick: () => {},
                  },
                ]}
              />
            ))}

          {/* Fiador */}
          {hasGuarantor && (
            <StatusChip
              label="Fiador"
              labelColor="green3"
              labelVariant="solid"
              status={
                prospect.guarantor?.isCompletedInformation
                  ? "completed"
                  : "missing"
              }
              missingFields={prospect.guarantor?.missingFields}
              actions={[
                ...(!prospect.guarantor?.isCompletedInformation
                  ? [
                      {
                        iconName: "material-symbols:send-outline-rounded",
                        iconColor: "blue4" as const,
                        onClick: () => {},
                      },
                      {
                        iconName:
                          "material-symbols:edit-square-outline-rounded",
                        iconColor: "blue4" as const,
                        onClick: () => onEditProspect?.(prospect),
                      },
                    ]
                  : []),
                {
                  iconName: "material-symbols:delete-outline-rounded",
                  iconColor: "fbRed2" as const,
                  borderColor: "light-fbRed2",
                  onClick: () => {},
                },
              ]}
            />
          )}
        </div>
      </div>

      <GuarantorFlow
        open={isOpen}
        onClose={onClose}
        transactionId={transactionId}
        prospectId={prospect._id}
        onGuarantorCreated={() => onGuarantorCreated?.()}
      />
      <JointObligorFlow
        open={isOpenObligado}
        onClose={handleCloseObligadoFlow}
        transactionId={transactionId}
        prospectId={prospect._id}
        onJointObligorCreated={onJointObligorCreated}
        mode={isEditingJointObligor ? "update" : "create"}
      />
      <AsertaRatingModal
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        asertaCase={asertaCase}
        rent={asertaCase?.rent}
      />
    </>
  );
}
