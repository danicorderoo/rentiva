import { useEffect, useState } from "react";
import { Icon } from "@iconify/react";
import { Divider } from "@heroui/divider";
import { AtButton, AtChip, AtTypographic } from "~/lib/atomic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ProspectData,
  FisicProspect,
  MoralProspect,
} from "~/api/prospect/types";
import { FisicGuarantor } from "~/api/guarantor/types";
import { isPartyComplete } from "~/utils/prospectCompletion";
import { useProspect } from "~/hooks/useProspect";
import { useParams } from "@remix-run/react";
import { PaymentData } from "~/api/transactions/types";

interface AsertaCotizacion {
  primaNeta?: number | null;
  meses?: number | null;
  monto?: number | null;
  iva?: number | null;
  primaTotal?: number | null;
  sumaAsegurada?: number | null;
}

interface ProspectInfoPanelProps {
  isOpen: boolean;
  onClose: () => void;
  prospect: ProspectData;
  asertaCotizacion?: AsertaCotizacion | null;
  totalPolicy?: number;
  payments?: PaymentData[];
  /** Editar el inquilino (abre el ProspectFlow en modo edición). */
  onEdit?: () => void;
  /** Enviar/compartir el formulario público con el inquilino. */
  onSend?: () => void;
  /** Editar el fiador (abre el GuarantorFlow en modo edición). */
  onEditGuarantor?: () => void;
  /** Enviar/compartir el formulario público con el fiador. */
  onSendGuarantor?: () => void;
  /** Editar un obligado solidario por índice (abre el JointObligorFlow). */
  onEditObligor?: (index: number) => void;
  /** Enviar/compartir el formulario público con un obligado solidario. */
  onSendObligor?: (index: number) => void;
  /**
   * Parte a enfocar al abrir (se hace scroll a su sección y se abre su acordeón
   * de documentos para ver lo que falta). Se usa al entrar desde el botón
   * "Faltan datos" de cada parte.
   */
  focusParty?: {
    kind: "tenant" | "guarantor" | "obligor";
    index?: number;
  } | null;
}

function fmt(v?: number | null) {
  if (v == null) return "—";
  return `$ ${v.toLocaleString("es-MX")}`;
}

function InfoRow({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <div className="flex justify-between items-start gap-2 py-1">
      <AtTypographic level="span" color="neutral3">{label}</AtTypographic>
      <AtTypographic level="span" color="neutral1" className="text-right">
        {value}
      </AtTypographic>
    </div>
  );
}

function Accordion({
  label,
  status,
  children,
  defaultOpen = false,
}: {
  label: string;
  status: "completed" | "pending" | "missing";
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  const iconMap = {
    completed: {
      icon: "material-symbols:check-circle-outline-rounded",
      cls: "text-light-green2",
    },
    pending: {
      icon: "material-symbols:error-outline-rounded",
      cls: "text-light-fbRed2",
    },
    missing: {
      icon: "material-symbols:warning-outline-rounded",
      cls: "text-light-fbOrage2",
    },
  };
  const { icon, cls } = iconMap[status];

  return (
    <div className="border border-light-neutral7 rounded-lg overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex justify-between items-center bg-light-neutral9 hover:bg-light-neutral8 px-4 py-3 w-full transition-colors"
      >
        <div className="flex items-center gap-2">
          <Icon icon={icon} className={`text-base ${cls}`} />
          <AtTypographic level="span" color="neutral1">{label}</AtTypographic>
        </div>
        <Icon
          icon="material-symbols:keyboard-arrow-down-rounded"
          className={`text-light-neutral2 text-lg transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-1 bg-white px-4 py-3 border-light-neutral7 border-t">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PersonAccordions({
  person,
  missingFields,
  openDocs = false,
}: {
  person: FisicProspect;
  missingFields?: string[];
  openDocs?: boolean;
}) {
  const personalStatus =
    person.name && person.email && person.phone ? "completed" : "pending";

  const economicStatus = person.workData?.monthlyIncome
    ? "completed"
    : "pending";

  const refsStatus =
    person.references && person.references.length > 0 ? "completed" : "pending";

  const docsStatus =
    !missingFields || missingFields.length === 0 ? "completed" : "pending";

  return (
    <div className="flex flex-col gap-2">
      <Accordion label="Datos personales" status={personalStatus}>
        <InfoRow
          label="Nombre"
          value={`${person.name || ""} ${person.surename || ""}`.trim() || null}
        />
        <InfoRow label="Email" value={person.email} />
        <InfoRow label="Teléfono" value={person.phone} />
        <InfoRow label="RFC" value={(person as any).rfc} />
        <InfoRow label="Fecha de nacimiento" value={person.birthday} />
        <InfoRow label="Nacionalidad" value={(person as any).nationality} />
        <InfoRow label="Estado civil" value={person.maritalStatus} />
        <InfoRow
          label="Ocupantes"
          value={person.numberOfOccupants?.toString()}
        />
      </Accordion>

      <Accordion label="Datos económicos" status={economicStatus}>
        <InfoRow label="Ocupación" value={person.workData?.occupation} />
        <InfoRow label="Empresa" value={person.workData?.companyName} />
        <InfoRow label="Puesto" value={person.workData?.position} />
        <InfoRow label="Antigüedad" value={person.workData?.jobSeniority} />
        <InfoRow
          label="Ingreso mensual"
          value={
            person.workData?.monthlyIncome
              ? fmt(person.workData.monthlyIncome)
              : null
          }
        />
      </Accordion>

      <Accordion label="Referencias personales" status={refsStatus}>
        {person.references && person.references.length > 0 ? (
          person.references.map((ref, i) => (
            <div
              key={i}
              className="flex flex-col gap-0.5 pb-2 last:pb-0 border-light-neutral7 last:border-0 border-b"
            >
              <InfoRow label="Nombre" value={ref.name} />
              <InfoRow label="Teléfono" value={ref.phone} />
              <InfoRow label="Relación" value={ref.relation} />
              <InfoRow
                label="Años de conocerse"
                value={ref.yearsKnown?.toString()}
              />
            </div>
          ))
        ) : (
          <AtTypographic level="span" color="neutral3">Sin referencias</AtTypographic>
        )}
      </Accordion>

      <Accordion label="Documentos" status={docsStatus} defaultOpen={openDocs}>
        {missingFields && missingFields.length > 0 ? (
          missingFields.map((field, i) => (
            <div key={i} className="flex items-center gap-2">
              <Icon
                icon="material-symbols:error-outline-rounded"
                className="text-light-fbRed2 text-sm"
              />
              <AtTypographic level="span" color="neutral2">{field}</AtTypographic>
            </div>
          ))
        ) : (
          <div className="flex items-center gap-2">
            <Icon
              icon="material-symbols:check-circle-outline-rounded"
              className="text-light-green2 text-sm"
            />
            <AtTypographic level="span" color="neutral2">
              Documentos completos
            </AtTypographic>
          </div>
        )}
      </Accordion>
    </div>
  );
}

function PartySection({
  title,
  person,
  missingFields,
  isCompleted,
  chipColor,
  actions,
}: {
  title: string;
  person: FisicProspect | null;
  missingFields?: string[];
  isCompleted: boolean;
  chipColor: "blue4" | "green3" | "fbYellow1";
  actions?: React.ReactNode;
}) {
  if (!person) return null;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <AtTypographic level="span" color="neutral1">
            {title}
          </AtTypographic>
          <AtChip color={chipColor} radius="sm" size="sm" variant="solid">
            {isCompleted ? "Completo" : "Faltan datos"}
          </AtChip>
        </div>
        {actions}
      </div>
      <PersonAccordions person={person} missingFields={missingFields} />
    </div>
  );
}

export default function ProspectInfoPanel({
  isOpen,
  onClose,
  prospect,
  asertaCotizacion,
  totalPolicy = 10000,
  payments = [],
  onEdit,
  onSend,
  onEditGuarantor,
  onSendGuarantor,
  onEditObligor,
  onSendObligor,
  focusParty,
}: ProspectInfoPanelProps) {
  if (!isOpen) return null;

  const { operationId } = useParams();
  const { getProspect } = useProspect();
  const { data: prospectData, refetch } = getProspect;

  // Al entrar desde "Faltan datos" se hace scroll a la sección de esa parte.
  useEffect(() => {
    if (!focusParty) return;
    const id =
      focusParty.kind === "tenant"
        ? "party-tenant"
        : focusParty.kind === "guarantor"
        ? "party-guarantor"
        : `party-obligor-${focusParty.index ?? 0}`;
    const timer = setTimeout(() => {
      document
        .getElementById(id)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    return () => clearTimeout(timer);
  }, [focusParty]);

  // Use fresh data from query if available, fall back to prop
  const prospects: ProspectData[] = (prospectData as any)?.getProspects ?? [];
  const liveProspect =
    prospects.find((p) => p._id === prospect._id) ?? prospect;

  const fisicProspect =
    liveProspect.prospectType === "Client"
      ? (liveProspect.prospect as FisicProspect)
      : null;

  const moralProspect =
    liveProspect.prospectType === "Company"
      ? (liveProspect.prospect as MoralProspect)
      : null;

  const prospectName = fisicProspect
    ? `${fisicProspect.name || ""} ${fisicProspect.surename || ""}`.trim()
    : moralProspect?.legalName || "";

  const hasGuarantor = !!liveProspect.guarantor;
  const hasObligados =
    liveProspect.obligadosSolidarios &&
    liveProspect.obligadosSolidarios.length > 0;

  // Obtener el pago del anticipo (payments[0])
  const anticipoPayment = payments.length > 0 ? payments[0] : null;
  const anticipoAmount = 1500;
  const anticipoStatus = anticipoPayment?.status || "PENDING";

  // Calcular montos
  const total = totalPolicy; // Total de la póliza desde getTransactionById
  const anticipo = anticipoAmount; // Anticipo desde payments[0]
  const pagoPoliza = total - anticipo; // Restante

  // Obtener el pago de la póliza (payments[1] si existe)
  const polizaPayment = payments.length > 1 ? payments[1] : null;
  const polizaStatus = polizaPayment?.status || "PENDING";

  // Calcular saldo pendiente
  const anticipoPagado =
    anticipoStatus === "COMPLETED" || anticipoStatus === "PAID" ? anticipo : 0;
  const polizaPagada =
    polizaStatus === "COMPLETED" || polizaStatus === "PAID" ? pagoPoliza : 0;
  const saldoPendiente = total - anticipoPagado - polizaPagada;

  // Función para obtener el estado visual
  const getPaymentStatusDisplay = (status: string) => {
    switch (status) {
      case "COMPLETED":
      case "PAID":
        return {
          icon: "material-symbols:check-circle-outline-rounded",
          color: "text-light-green2",
          text: "Pagado",
        };
      case "LINK_SENT":
        return {
          icon: "material-symbols:schedule-outline-rounded",
          color: "text-light-fbOrage2",
          text: "Link enviado",
        };
      case "PENDING":
      default:
        return {
          icon: "material-symbols:error-outline-rounded",
          color: "text-light-fbRed2",
          text: "Pendiente",
        };
    }
  };

  const anticipoDisplay = getPaymentStatusDisplay(anticipoStatus);
  const polizaDisplay = getPaymentStatusDisplay(polizaStatus);

  return (
    <div className="flex flex-col gap-4 bg-light-neutral9 p-5 rounded-lg w-full">
      {/* Header */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-1 text-light-neutral2 hover:text-light-neutral1 transition-colors"
        >
          <Icon
            icon="material-symbols:arrow-back-ios-rounded"
            className="text-sm"
          />
          <AtTypographic level="span">Volver</AtTypographic>
        </button>
      </div>

      {/* Nombre + chip */}
      <div className="flex flex-wrap items-center gap-2">
        <AtTypographic level="span" color="neutral1">
          {prospectName}
        </AtTypographic>
        <AtChip
          color={liveProspect.prospectType === "Client" ? "green3" : "fbRed3"}
          radius="sm"
          size="sm"
        >
          {liveProspect.prospectType === "Client"
            ? "Persona física"
            : "Persona moral"}
        </AtChip>
        {!isPartyComplete(liveProspect) && (
          <AtChip color="purple2" radius="sm" size="sm">
            Faltan datos
          </AtChip>
        )}
      </div>

      {/* Pago de la póliza */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <AtTypographic level="span" color="neutral1">
            Pago de la póliza
          </AtTypographic>
          <AtButton
            size="sm"
            variant="light"
            color="blue1"
            className="p-0 text-xs"
          >
            Solicitar factura
          </AtButton>
        </div>
        <div className="flex flex-col gap-2 bg-white p-4 border border-light-neutral7 rounded-lg">
          <div className="flex justify-between items-center">
            <AtTypographic level="span" color="neutral1">Cobertura total</AtTypographic>
            <AtTypographic level="span" color="neutral1">
              {fmt(total)}
            </AtTypographic>
          </div>
          <Divider />
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1">
              <AtTypographic level="span" color="neutral2">Anticipo</AtTypographic>
              <Icon
                icon={anticipoDisplay.icon}
                className={`${anticipoDisplay.color} text-sm`}
              />
              <AtTypographic level="span" className={`${anticipoDisplay.color}`}>
                {anticipoDisplay.text}
              </AtTypographic>
            </div>
            <AtTypographic level="span" className={`${anticipoDisplay.color}`}>
              {fmt(anticipo)}
            </AtTypographic>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1">
              <AtTypographic level="span" color="neutral2">Pago póliza</AtTypographic>
              <Icon
                icon={polizaDisplay.icon}
                className={`${polizaDisplay.color} text-sm`}
              />
              <AtTypographic level="span" className={`${polizaDisplay.color}`}>
                {polizaDisplay.text}
              </AtTypographic>
            </div>
            <AtTypographic level="span" className={`${polizaDisplay.color}`}>
              {fmt(pagoPoliza)}
            </AtTypographic>
          </div>
          <Divider />
          <div className="flex justify-between items-center">
            <AtTypographic level="span" color="neutral1">Saldo pendiente</AtTypographic>
            <AtTypographic
              level="span"
              className={`${
                saldoPendiente > 0 ? "text-light-fbRed2" : "text-light-green2"
              }`}
            >
              {fmt(saldoPendiente)}
            </AtTypographic>
          </div>
        </div>
      </div>

      {/* Datos del inquilino */}
      <div id="party-tenant" className="flex flex-col gap-3 scroll-mt-4">
        <div className="flex justify-between items-center">
          <AtTypographic level="span" color="neutral1">
            Datos del inquilino
          </AtTypographic>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSend}
              disabled={!onSend}
              className="disabled:opacity-40 disabled:cursor-not-allowed p-1 border border-light-blue4 rounded"
            >
              <Icon
                icon="material-symbols:send-outline-rounded"
                className="text-light-blue4 text-base"
              />
            </button>
            <button
              type="button"
              onClick={onEdit}
              className="p-1 border border-light-blue4 rounded"
            >
              <Icon
                icon="material-symbols:edit-square-outline-rounded"
                className="text-light-blue4 text-base"
              />
            </button>
          </div>
        </div>
        {fisicProspect && (
          <PersonAccordions
            person={fisicProspect}
            missingFields={liveProspect.missingFields}
            openDocs={focusParty?.kind === "tenant"}
          />
        )}
      </div>

      {/* Fiador */}
      {hasGuarantor && liveProspect.guarantor && (
        <>
          <Divider />
          <div id="party-guarantor" className="flex flex-col gap-3 scroll-mt-4">
            <div className="flex justify-between items-center">
              <AtTypographic level="span" color="neutral1">
                Datos del fiador
              </AtTypographic>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onSendGuarantor}
                  disabled={!onSendGuarantor}
                  className="disabled:opacity-40 disabled:cursor-not-allowed p-1 border border-light-blue4 rounded"
                >
                  <Icon
                    icon="material-symbols:send-outline-rounded"
                    className="text-light-blue4 text-base"
                  />
                </button>
                <button
                  type="button"
                  onClick={onEditGuarantor}
                  disabled={!onEditGuarantor}
                  className="disabled:opacity-40 disabled:cursor-not-allowed p-1 border border-light-blue4 rounded"
                >
                  <Icon
                    icon="material-symbols:edit-square-outline-rounded"
                    className="text-light-blue4 text-base"
                  />
                </button>
              </div>
            </div>
            {liveProspect.guarantor.prospectGuarantor && (
              <PersonAccordions
                person={
                  liveProspect.guarantor.prospectGuarantor as FisicProspect
                }
                missingFields={liveProspect.guarantor.missingFields}
                openDocs={focusParty?.kind === "guarantor"}
              />
            )}
          </div>
        </>
      )}

      {/* Obligados solidarios */}
      {hasObligados &&
        liveProspect.obligadosSolidarios!.map((obligado, i) => (
          <div
            key={obligado._id ?? i}
            id={`party-obligor-${i}`}
            className="flex flex-col gap-3 scroll-mt-4"
          >
            <Divider />
            <div className="flex justify-between items-center">
              <AtTypographic level="span" color="neutral1">
                Datos del obligado solidario {i + 1}
              </AtTypographic>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSendObligor?.(i)}
                  disabled={!onSendObligor}
                  className="disabled:opacity-40 disabled:cursor-not-allowed p-1 border border-light-blue4 rounded"
                >
                  <Icon
                    icon="material-symbols:send-outline-rounded"
                    className="text-light-blue4 text-base"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onEditObligor?.(i)}
                  disabled={!onEditObligor}
                  className="disabled:opacity-40 disabled:cursor-not-allowed p-1 border border-light-blue4 rounded"
                >
                  <Icon
                    icon="material-symbols:edit-square-outline-rounded"
                    className="text-light-blue4 text-base"
                  />
                </button>
              </div>
            </div>
            {obligado.obligadoSolidario && (
              <PersonAccordions
                person={obligado.obligadoSolidario as FisicProspect}
                missingFields={obligado.missingFields}
                openDocs={
                  focusParty?.kind === "obligor" && focusParty.index === i
                }
              />
            )}
          </div>
        ))}
    </div>
  );
}
