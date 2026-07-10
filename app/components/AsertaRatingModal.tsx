import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Divider } from "@heroui/divider";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { AtButton, AtChip, AtInput, AtLoader, AtTypographic } from "~/lib/atomic/atoms";
import { useAserta } from "~/hooks/useAserta";
import { useToast } from "~/hooks";
import {
  isGrantedStatus,
  isDeniedStatus,
  asertaStatusLabel,
} from "~/utils/asertaStatus";

// ── Types ──────────────────────────────────────────────────────────────────

interface AsertaCase {
  _id?: string | null;
  status?: string | null;
  prospectData?: {
    statusForm?: string | null;
    statusPermissions?: string | null;
  } | null;
  obligadoSolidarioData?: {
    statusForm?: string | null;
    statusPermissions?: string | null;
  } | null;
}

interface AsertaRatingModalProps {
  isOpen: boolean;
  onClose: () => void;
  asertaCase?: AsertaCase | null;
  rent?: number | null;
}

// ── Status maps ────────────────────────────────────────────────────────────

type ChipStatus = "accepted" | "pending" | "denied";

function resolveChipStatus(val?: string | null): ChipStatus {
  if (isGrantedStatus(val)) return "accepted";
  if (isDeniedStatus(val)) return "denied";
  return "pending";
}

const chipConfig: Record<
  ChipStatus,
  { color: "green1" | "fbRed2" | "fbOrage1"; label: string }
> = {
  accepted: { color: "green1", label: "Aceptado" },
  denied: { color: "fbRed2", label: "Rechazado" },
  pending: { color: "fbOrage1", label: "Pendiente" },
};

function StatusBadge({ value }: { value?: string | null }) {
  const s = resolveChipStatus(value);
  const cfg = chipConfig[s];
  return (
    <AtChip
      variant="solid"
      color={cfg.color}
      radius="sm"
      size="sm"
      className="font-semibold text-xs"
    >
      {cfg.label}
    </AtChip>
  );
}

function PartyRow({
  label,
  permisos,
  cuestionario,
}: {
  label: string;
  permisos?: string | null;
  cuestionario?: string | null;
}) {
  return (
    <div className="flex items-start gap-4 py-3">
      <AtTypographic level="p" color="neutral1" className="w-44 shrink-0">
        {label}
      </AtTypographic>
      <div className="flex flex-col flex-1 gap-2">
        <div className="flex justify-between items-center">
          <AtTypographic level="span" color="neutral3">Permisos</AtTypographic>
          <StatusBadge value={permisos} />
        </div>
        <div className="flex justify-between items-center">
          <AtTypographic level="span" color="neutral3">Cuestionario</AtTypographic>
          <StatusBadge value={cuestionario} />
        </div>
      </div>
    </div>
  );
}

function AlertBanner({
  icon,
  bg,
  title,
  desc,
  descBold,
  onDismiss,
  actionLabel,
  onAction,
}: {
  icon: string;
  bg: string;
  title: string;
  desc: string;
  descBold?: string;
  onDismiss?: () => void;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className={`${bg} rounded-lg p-4 flex flex-col gap-2`}>
      <div className="flex justify-between items-start gap-2">
        <div className="flex items-start gap-2">
          <Icon
            icon={icon}
            className="mt-0.5 text-light-fbOrage1 text-lg shrink-0"
          />
          <div>
            <AtTypographic level="p" color="neutral1">{title}</AtTypographic>
            <AtTypographic level="p" color="neutral2" className="mt-0.5">
              {desc}
              {descBold && <strong> {descBold}</strong>}
            </AtTypographic>
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="text-light-neutral3 hover:text-light-neutral1 shrink-0"
          >
            <Icon icon="material-symbols:close-rounded" className="text-base" />
          </button>
        )}
      </div>
      {actionLabel && onAction && (
        <AtButton
          size="sm"
          variant="solid"
          color="blue4"
          onClick={onAction}
          className="mt-1 w-fit"
        >
          {actionLabel}
        </AtButton>
      )}
    </div>
  );
}

// ── Main ───────────────────────────────────────────────────────────────────

export default function AsertaRatingModal({
  isOpen,
  onClose,
  asertaCase,
  rent: rentProp,
}: AsertaRatingModalProps) {
  const { requestRating, getAsertaCaseById } = useAserta();
  const { showToast } = useToast();

  const [calificandoLoading, setCalificandoLoading] = useState(false);
  const [ratingStatus, setRatingStatus] = useState<string | null>(
    asertaCase?.status ?? null,
  );
  const [showRgpBanner, setShowRgpBanner] = useState(true);
  const [showDeniedBanner, setShowDeniedBanner] = useState(true);
  const [showObligadoBanner, setShowObligadoBanner] = useState(true);

  // getAsertaCaseById is a useLazyQuery tuple: [fetchFn, { data, loading }]
  const [fetchCase, { data: caseData, loading: caseLoading }] =
    getAsertaCaseById;

  useEffect(() => {
    if (isOpen && asertaCase?._id) {
      fetchCase({ variables: { id: asertaCase._id } });
      setRatingStatus(asertaCase.status ?? null);
      setShowRgpBanner(true);
      setShowDeniedBanner(true);
      setShowObligadoBanner(true);
    }
  }, [isOpen, asertaCase?._id]);

  const caseDetail = caseData?.getAsertaCaseById;
  const rent = caseDetail?.rent ?? rentProp;

  const handleCalificar = async () => {
    if (!asertaCase?._id) return;
    try {
      setCalificandoLoading(true);
      const [mutate] = requestRating;
      const result = await mutate({
        variables: {
          data: { idAsertaCase: asertaCase._id, renewalStatus: "N" },
        },
      });
      const status = result.data?.requestRating?.status ?? null;
      setRatingStatus(status);
      // Refresh case data after rating
      fetchCase({ variables: { id: asertaCase._id } });
    } catch {
      showToast({
        type: "danger",
        title: "Error",
        description: "No se pudo calificar",
      });
    } finally {
      setCalificandoLoading(false);
    }
  };

  const effectiveStatus = ratingStatus ?? asertaCase?.status;
  const isGranted = isGrantedStatus(effectiveStatus);
  const isDenied = isDeniedStatus(effectiveStatus);
  const requiresObligado = !isGranted && !!asertaCase?.obligadoSolidarioData;
  const hasResult = !!effectiveStatus;

  const statusLabelMap: Record<string, string> = {
    PENDING: "Pendiente",
    APPROVED: "Aprobado",
    GRANTED: "Aprobado",
    CALIFIED_APPROVED: "Aprobado",
    DENIED: "Rechazado",
    REJECTED: "Rechazado",
    CALIFIED_REJECTED: "Rechazado",
    CALIFIED_NEEDS_REVIEW: "En revisión",
  };

  const approvalLabel = isGranted
    ? "Aprobado"
    : isDenied
    ? "Rechazado"
    : effectiveStatus
    ? statusLabelMap[effectiveStatus] ?? effectiveStatus
    : "—";

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg" scrollBehavior="inside">
      <ModalContent>
        {(close) => (
          <>
            <ModalHeader className="flex flex-col gap-0.5 pb-2">
              <AtTypographic level="span" color="neutral1">
                Preaprobación de renta
              </AtTypographic>
              <AtTypographic level="p" color="neutral3">
                El monto de la renta, datos sobre la operación y su
                preaprobación
              </AtTypographic>
            </ModalHeader>

            <ModalBody className="flex flex-col gap-5 py-4">
              {/* Monto + calificar */}
              <div className="flex flex-col gap-1">
                <AtTypographic level="p" color="neutral3">Monto de la renta</AtTypographic>
                <div className="flex items-center gap-2">
                  <AtInput
                    isReadOnly
                    value={rent ? `$ ${rent.toLocaleString("es-MX")}` : ""}
                    variant="bordered"
                    className="flex-1"
                    placeholder="Sin datos"
                  />
                  <AtButton
                    variant="solid"
                    color="neutral4"
                    onClick={handleCalificar}
                    isLoading={calificandoLoading}
                    className="bg-light-neutral5 text-light-neutral9 shrink-0"
                  >
                    Calificar
                  </AtButton>
                </div>
              </div>

              {/* Loading state */}
              {(caseLoading || calificandoLoading) && (
                <div className="flex justify-center py-2">
                  <AtLoader variant="plus-icon" size="xl" color="blue4" />
                </div>
              )}

              {/* Preaprobación section */}
              {hasResult && (
                <>
                  <div className="flex flex-col gap-3">
                    <AtTypographic level="p" color="neutral1">
                      Preaprobación
                    </AtTypographic>
                    <div className="gap-3 grid grid-cols-3">
                      <div className="flex flex-col gap-1">
                        <AtTypographic level="p" color="neutral3">
                          Aprobado o rechazado
                        </AtTypographic>
                        <AtInput
                          isReadOnly
                          value={approvalLabel}
                          variant="bordered"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <AtTypographic level="p" color="neutral3">
                          Obligado solidario
                        </AtTypographic>
                        <AtInput
                          isReadOnly
                          value={requiresObligado ? "Sí" : "No"}
                          variant="bordered"
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <AtTypographic level="p" color="neutral3">
                          Fecha de calificación
                        </AtTypographic>
                        <AtInput
                          isReadOnly
                          value={new Date().toLocaleDateString("es-MX")}
                          variant="bordered"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Inquilino */}
                  <div>
                    <PartyRow
                      label="Inquilino"
                      permisos={asertaCase?.prospectData?.statusPermissions}
                      cuestionario={asertaCase?.prospectData?.statusForm}
                    />
                    <Divider />
                  </div>

                  {/* Obligado solidario */}
                  {requiresObligado && (
                    <div className="flex flex-col gap-2">
                      <PartyRow
                        label="Obligado solidario"
                        permisos={
                          asertaCase?.obligadoSolidarioData?.statusPermissions
                        }
                        cuestionario={
                          asertaCase?.obligadoSolidarioData?.statusForm
                        }
                      />
                      {showObligadoBanner && (
                        <AlertBanner
                          icon="material-symbols:shield-outline-rounded"
                          bg="bg-amber-50 border border-amber-200"
                          title="Requiere información del obligado solidario"
                          desc="Se envió por correo al inquilino la captura del correo del obligado solidario"
                          onDismiss={() => setShowObligadoBanner(false)}
                          actionLabel="Reenviar correo al obligado"
                          onAction={() => {}}
                        />
                      )}
                    </div>
                  )}

                  {/* Banner aprobado */}
                  {isGranted && !requiresObligado && showRgpBanner && (
                    <AlertBanner
                      icon="material-symbols:info-outline-rounded"
                      bg="bg-light-blue7 border border-light-blue6"
                      title="Próximos pasos: Formulario Rentiva"
                      desc="Mas adelante se enviará un formulario para completar el perfil de inquilino. No te preocupes,"
                      descBold="los datos que ya ingresaste en este formulario Fidenza ya estarán integrados, por lo que no tendrás que escribirlos de nuevo"
                      onDismiss={() => setShowRgpBanner(false)}
                    />
                  )}

                  {/* Banner rechazado */}
                  {isDenied && showDeniedBanner && (
                    <AlertBanner
                      icon="material-symbols:shield-outline-rounded"
                      bg="bg-amber-50 border border-amber-200"
                      title="El seguro de rentas no fue aprobado"
                      desc="Aún así puede continuar con la póliza jurídica de Rentiva (Plan integral) sin el seguro de rentas."
                      onDismiss={() => setShowDeniedBanner(false)}
                    />
                  )}
                </>
              )}
            </ModalBody>

            <ModalFooter className="flex justify-between items-center pt-2">
              {isDenied ? (
                <>
                  <AtButton variant="bordered" color="blue4" onClick={close}>
                    Rechazar prospecto
                  </AtButton>
                  <AtButton variant="solid" color="blue4" onClick={close}>
                    Elegir otra póliza
                  </AtButton>
                </>
              ) : isGranted ? (
                <>
                  <AtButton variant="solid" color="blue4" onClick={close}>
                    Descargar comprobante
                  </AtButton>
                  <AtButton variant="solid" color="blue4" onClick={close}>
                    Enviar comprobante al inquilino
                  </AtButton>
                </>
              ) : (
                <AtButton
                  variant="light"
                  color="blue4"
                  onClick={close}
                  className="ml-auto"
                >
                  Cerrar
                </AtButton>
              )}
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
}
