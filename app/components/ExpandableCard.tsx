import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import { useParams } from "@remix-run/react";
import {
  ProspectData,
  FisicProspect,
  MoralProspect,
} from "~/api/prospect/types";
import { GuarantorData } from "~/api/guarantor/types";
import { ObligadoSolidarioData } from "~/api/obligadoSolidario/types";
import { AtButton, AtChip, AtTypographic } from "~/lib/atomic";
import { Divider } from "@heroui/divider";
import { useDisclosure } from "@heroui/modal";
import { useToast } from "~/hooks";
import { useProspect } from "~/hooks/useProspect";
import { useGuarantor } from "~/hooks/useGuarantor";
import { PaymentData } from "~/api/transactions/types";
import { useGuarantorStore } from "~/store/GuarantorStore";
import { useJointObligorStore } from "~/store/JointObligorStore";
import { GuarantorFlow } from "~/pages/operations/Sections/FlowGuarantor";
import { JointObligorFlow } from "~/pages/operations/Sections/FlowJointObligor";
import ShareModal from "~/pages/operations/Sections/FlowNew/components/ShareModal";
import { TypeOfProspect } from "~/api/owner/types";
import { isPartyComplete } from "~/utils/prospectCompletion";
import StatusChip from "./StatusChip";
import ProspectInfoPanel from "./ProspectInfoPanel";
import DeleteConfirmModal from "./DeleteConfirmModal";

interface ExpandableCardProps {
  index: number;
  defaultOpen?: boolean;
  prospect: ProspectData;
  onProspectDeleted?: () => void;
  onEditProspect?: (prospect: ProspectData) => void;
  onGuarantorCreated?: () => void;
  onJointObligorCreated?: () => void;
  hasOwnerData?: boolean;
  paymentStatus?: "pending" | "link_sent" | "paid";
  policyPaymentStatus?: "pending" | "link_sent" | "paid";
  hasStartDate?: boolean;
  totalPolicy?: number;
  payments?: PaymentData[];
}

export default function ExpandableCard({
  index,
  prospect,
  defaultOpen = false,
  onProspectDeleted,
  onEditProspect,
  onGuarantorCreated,
  onJointObligorCreated,
  hasOwnerData = false,
  paymentStatus = "pending",
  policyPaymentStatus = "pending",
  hasStartDate = false,
  totalPolicy = 10000,
  payments = [],
}: ExpandableCardProps) {
  const iconOpen = "material-symbols:arrow-drop-down-circle-outline-rounded";
  const [open, setOpen] = useState(defaultOpen);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleteGuarantorConfirm, setShowDeleteGuarantorConfirm] =
    useState(false);
  const [isInfoPanelOpen, setIsInfoPanelOpen] = useState(false);
  // Parte cuyos datos faltantes se quieren ver en el panel "Ver info" (se enfoca
  // y abre su sección de documentos al entrar desde el botón "Faltan datos").
  const [infoFocus, setInfoFocus] = useState<{
    kind: "tenant" | "guarantor" | "obligor";
    index?: number;
  } | null>(null);

  const openInfoForParty = (focus: {
    kind: "tenant" | "guarantor" | "obligor";
    index?: number;
  }) => {
    setInfoFocus(focus);
    setIsInfoPanelOpen(true);
  };
  // Modal para compartir el formulario público con la parte que corresponda
  // (inquilino, obligado solidario o fiador).
  const [shareConfig, setShareConfig] = useState<{
    open: boolean;
    email: string | null;
    typeOfProspect: TypeOfProspect;
  }>({ open: false, email: null, typeOfProspect: TypeOfProspect.TENANT });

  const openShare = (email: string | null, typeOfProspect: TypeOfProspect) =>
    setShareConfig({ open: true, email, typeOfProspect });
  const { showToast } = useToast();
  const { deleteProspect } = useProspect();
  const { deleteGuarantor } = useGuarantor();
  const { operationId: transactionId } = useParams();

  const [isDeleting, setIsDeleting] = useState(false);
  const [isDeletingGuarantor, setIsDeletingGuarantor] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const {
    isOpen: isOpenObligadoSolidario,
    onOpen: onOpenObligadoSolidario,
    onClose: onCloseObligadoSolidario,
  } = useDisclosure();
  const { resetForm, loadFisicGuarantorForEdit, loadMoralGuarantorForEdit } =
    useGuarantorStore();
  const {
    resetForm: resetJointObligorForm,
    loadFisicJointObligorForEdit,
    loadMoralJointObligorForEdit,
  } = useJointObligorStore();
  const [isEditingGuarantor, setIsEditingGuarantor] = useState(false);
  const [isEditingJointObligor, setIsEditingJointObligor] = useState(false);

  const isLocked = paymentStatus === "paid" || hasStartDate;

  // Correo del inquilino para pre-llenar el link del formulario público
  // (físico: email directo; moral: contacto principal).
  const prospectEmail =
    (prospect.prospect as FisicProspect)?.email ??
    (prospect.prospect as MoralProspect)?.primaryContact?.email ??
    null;

  // Función para manejar la eliminación
  const handleDeleteProspect = async () => {
    try {
      setIsDeleting(true);
      await deleteProspect[0]({
        variables: {
          prospectId: prospect._id,
        },
      });

      showToast({
        type: "success",
        title: "Prospecto eliminado",
        description: "El prospecto se ha eliminado exitosamente",
      });

      // Llamar al callback para refrescar la lista
      if (onProspectDeleted) {
        onProspectDeleted();
      }
    } catch (error: any) {
      console.error("Error deleting prospect:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo eliminar el prospecto",
      });
    } finally {
      setShowDeleteConfirm(false);
      setIsDeleting(false);
    }
  };

  // Función para mostrar confirmación
  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  // Función para mostrar confirmación de eliminación de garante
  const handleDeleteGuarantorClick = () => {
    setShowDeleteGuarantorConfirm(true);
  };

  // Función para manejar la eliminación del garante
  const handleDeleteGuarantor = async () => {
    if (!prospect._id) {
      showToast({
        type: "danger",
        title: "Error",
        description: "No se encontró el ID del prospecto",
      });
      return;
    }

    console.log(
      "[ExpandableCard] Deleting guarantor for prospect ID:",
      prospect._id,
    );
    console.log("[ExpandableCard] Full prospect object:", prospect);

    try {
      setIsDeletingGuarantor(true);
      await deleteGuarantor[0]({
        variables: {
          idProspect: prospect._id,
        },
      });

      showToast({
        type: "success",
        title: "Garante eliminado",
        description: "El garante se ha eliminado exitosamente",
      });

      // Llamar al callback para refrescar la lista
      if (onGuarantorCreated) {
        onGuarantorCreated();
      }
    } catch (error: any) {
      console.error("Error deleting guarantor:", error);
      showToast({
        type: "danger",
        title: "Error",
        description: error.message || "No se pudo eliminar el garante",
      });
    } finally {
      setShowDeleteGuarantorConfirm(false);
      setIsDeletingGuarantor(false);
    }
  };

  // Función para manejar la edición
  const handleEditProspect = () => {
    if (onEditProspect) {
      onEditProspect(prospect);
    }
  };

  const handleOpenGuarantorFlow = () => {
    // Resetear el formulario antes de abrir en modo creación
    resetForm();
    setIsEditingGuarantor(false);
    onOpen();
  };

  const handleEditGuarantor = (guarantor: GuarantorData) => {
    console.log("[ExpandableCard] Editing guarantor:", guarantor);
    setIsEditingGuarantor(true);

    // Cargar los datos del garante en el store según su tipo
    if (guarantor.prospectGuarantorType === "Client") {
      loadFisicGuarantorForEdit(guarantor);
    } else {
      loadMoralGuarantorForEdit(guarantor);
    }

    // Abrir el modal de GuarantorFlow
    onOpen();
  };

  const handleCloseGuarantorFlow = () => {
    setIsEditingGuarantor(false);
    onClose();
  };

  const handleOpenObligadoSolidarioFlow = () => {
    resetJointObligorForm();
    setIsEditingJointObligor(false);
    onOpenObligadoSolidario();
  };

  const handleEditJointObligor = (jointObligor: ObligadoSolidarioData) => {
    console.log("[ExpandableCard] Editing joint obligor:", jointObligor);
    setIsEditingJointObligor(true);

    // Cargar los datos del obligado solidario en el store según su tipo
    if (jointObligor.obligadoSolidarioType === "Client") {
      loadFisicJointObligorForEdit(jointObligor);
    } else {
      loadMoralJointObligorForEdit(jointObligor);
    }

    // Abrir el modal de JointObligorFlow
    onOpenObligadoSolidario();
  };

  const handleCloseObligadoSolidario = () => {
    setIsEditingJointObligor(false);
    onCloseObligadoSolidario();
  };

  const handleGuarantorCreated = () => {
    if (onGuarantorCreated) onGuarantorCreated();
  };

  if (isInfoPanelOpen) {
    return (
      <ProspectInfoPanel
        isOpen
        onClose={() => {
          setIsInfoPanelOpen(false);
          setInfoFocus(null);
        }}
        prospect={prospect}
        focusParty={infoFocus}
        totalPolicy={totalPolicy}
        payments={payments}
        onEdit={() => {
          setIsInfoPanelOpen(false);
          handleEditProspect();
        }}
        onSend={
          prospect.isCompletedInformation
            ? undefined
            : () => {
                setIsInfoPanelOpen(false);
                openShare(prospectEmail, TypeOfProspect.TENANT);
              }
        }
        onEditGuarantor={
          prospect.guarantor
            ? () => {
                setIsInfoPanelOpen(false);
                setInfoFocus(null);
                handleEditGuarantor(prospect.guarantor!);
              }
            : undefined
        }
        onSendGuarantor={
          prospect.guarantor
            ? () => {
                setIsInfoPanelOpen(false);
                setInfoFocus(null);
                openShare(
                  (prospect.guarantor as any)?.prospectGuarantor?.email ??
                    (prospect.guarantor as any)?.prospectGuarantor
                      ?.primaryContact?.email ??
                    null,
                  TypeOfProspect.GUARANTOR,
                );
              }
            : undefined
        }
        onEditObligor={(i) => {
          const item = prospect.obligadosSolidarios?.[i];
          if (!item) return;
          setIsInfoPanelOpen(false);
          setInfoFocus(null);
          handleEditJointObligor(item);
        }}
        onSendObligor={(i) => {
          const item = prospect.obligadosSolidarios?.[i];
          if (!item) return;
          setIsInfoPanelOpen(false);
          setInfoFocus(null);
          openShare(
            (item as any)?.obligadoSolidario?.email ??
              (item as any)?.obligadoSolidario?.primaryContact?.email ??
              null,
            TypeOfProspect.OBLIGATOR,
          );
        }}
      />
    );
  }

  return (
    <>
      {/* Modal de confirmación de eliminación de prospecto */}
      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        title="Confirmar eliminación"
        message="¿Estás seguro de que deseas eliminar este prospecto? Esta acción no se puede deshacer."
        isDeleting={isDeleting}
        onConfirm={handleDeleteProspect}
        onCancel={() => setShowDeleteConfirm(false)}
      />

      {/* Modal de confirmación de eliminación de garante */}
      <DeleteConfirmModal
        isOpen={showDeleteGuarantorConfirm}
        title="Confirmar eliminación de garante"
        message="¿Estás seguro de que deseas eliminar este garante? Esta acción no se puede deshacer."
        isDeleting={isDeletingGuarantor}
        onConfirm={handleDeleteGuarantor}
        onCancel={() => setShowDeleteGuarantorConfirm(false)}
      />

      <motion.div
        layout
        className="bg-light-neutral9 mb-4 p-4 border border-light-neutral7 rounded-[4px] w-full"
      >
        {/* Header */}
        <div className="flex flex-col justify-around gap-2">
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
                icon={"material-symbols:more-horiz"}
                className="text-light-neutral1 text-base"
              />
            </div>
          </div>
          <AtTypographic level="span" color="neutral1">
            {prospect.prospectType === "Client"
              ? `${(prospect.prospect as FisicProspect).name || ""} ${
                  (prospect.prospect as FisicProspect).surename || ""
                }`.trim()
              : (prospect.prospect as MoralProspect).legalName || ""}
          </AtTypographic>
          <div className="flex gap-2">
            <AtChip color="green3" radius="sm">
              {prospect.prospectType === "Client"
                ? "Persona física"
                : "Persona moral"}
            </AtChip>
            {(!isPartyComplete(prospect) ||
              prospect.obligadosSolidarios?.some(
                (obligado) => !isPartyComplete(obligado),
              ) ||
              (prospect.guarantor &&
                !isPartyComplete(prospect.guarantor))) && (
              <AtChip color="purple2" radius="sm">
                Faltan datos
              </AtChip>
            )}
          </div>
          <Divider className="my-2 text-light-blue7" />
        </div>

        {/* Expandable content */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-2">
                <StatusChip
                  label="Pago del anticipo"
                  labelColor="fbRed3"
                  status={
                    paymentStatus === "paid"
                      ? "completed"
                      : paymentStatus === "link_sent"
                      ? "link_sent"
                      : "pending"
                  }
                />

                <StatusChip
                  label="Pago de la póliza"
                  labelColor="fbOrage1"
                  status={
                    policyPaymentStatus === "paid"
                      ? "completed"
                      : policyPaymentStatus === "link_sent"
                      ? "link_sent"
                      : "pending"
                  }
                />
              </div>
              <Divider className="my-4 text-light-blue7" />
              <div className="flex justify-between items-center mt-2 text-sm">
                <AtTypographic level="span" color="neutral1">
                  Datos de las partes
                </AtTypographic>
                <div className="flex items-center gap-2">
                  {/* Disponibles mientras haya dueño y la póliza no esté pagada,
                      para poder agregar el mínimo requerido (obligado + fiador),
                      igual que en el flujo de Aserta. */}
                  {hasOwnerData &&
                    !prospect.guarantor &&
                    paymentStatus !== "paid" && (
                      <AtButton
                        size="md"
                        variant="light"
                        color="blue1"
                        className="rounded-lg text-sm"
                        onClick={handleOpenGuarantorFlow}
                      >
                        Agregar fiador
                      </AtButton>
                    )}
                  {hasOwnerData && paymentStatus !== "paid" && (
                    <AtButton
                      size="md"
                      variant="light"
                      color="blue1"
                      className="rounded-lg text-sm"
                      onClick={handleOpenObligadoSolidarioFlow}
                    >
                      Agregar obligado solidario
                    </AtButton>
                  )}
                </div>
              </div>
              <div className="flex flex-col gap-2 mt-4">
                <StatusChip
                  label="Inquilino"
                  labelColor="blue4"
                  labelVariant="solid"
                  status={
                    isPartyComplete(prospect) ? "completed" : "missing"
                  }
                  missingFields={prospect.missingFields}
                  onShowMissing={() => openInfoForParty({ kind: "tenant" })}
                  actions={
                    // Mostrar acciones (editar, etc.) si la operación no está
                    // bloqueada O si al inquilino le faltan datos.
                    isLocked && isPartyComplete(prospect)
                      ? []
                      : [
                          {
                            iconName: "material-symbols:send-outline-rounded",
                            iconColor: "blue4" as const,
                            // Enviar/compartir el formulario público con el
                            // inquilino; solo si aún tiene datos incompletos.
                            onClick: () =>
                              openShare(prospectEmail, TypeOfProspect.TENANT),
                            disabled: isPartyComplete(prospect),
                          },
                          {
                            iconName:
                              "material-symbols:edit-square-outline-rounded",
                            iconColor: "blue4" as const,
                            onClick: handleEditProspect,
                          },
                          {
                            iconName: "material-symbols:delete-outline-rounded",
                            iconColor: "fbRed2" as const,
                            borderColor: "light-fbRed2",
                            onClick: handleDeleteClick,
                            disabled: isDeleting,
                          },
                        ]
                  }
                />

                {prospect?.obligadosSolidarios &&
                  prospect?.obligadosSolidarios.map((item, index) => {
                    return (
                      <div key={index}>
                        <StatusChip
                          label="Obligado solidario"
                          labelColor="blue4"
                          labelVariant="solid"
                          status={
                            isPartyComplete(item) ? "completed" : "missing"
                          }
                          missingFields={item?.missingFields}
                          onShowMissing={() =>
                            openInfoForParty({ kind: "obligor", index })
                          }
                          actions={
                            // Acciones visibles si no está bloqueada o si al
                            // obligado solidario le faltan datos.
                            isLocked && isPartyComplete(item)
                              ? []
                              : [
                                  {
                                    iconName:
                                      "material-symbols:send-outline-rounded",
                                    iconColor: "blue4" as const,
                                    // Compartir el formulario público del
                                    // obligado solidario.
                                    onClick: () =>
                                      openShare(
                                        (item as any)?.obligadoSolidario
                                          ?.email ??
                                          (item as any)?.obligadoSolidario
                                            ?.primaryContact?.email ??
                                          null,
                                        TypeOfProspect.OBLIGATOR,
                                      ),
                                  },
                                  {
                                    iconName:
                                      "material-symbols:edit-square-outline-rounded",
                                    iconColor: "blue4" as const,
                                    onClick: () => handleEditJointObligor(item),
                                  },
                                  {
                                    iconName:
                                      "material-symbols:delete-outline-rounded",
                                    iconColor: "fbRed2" as const,
                                    borderColor: "light-fbRed2",
                                    onClick: () => {},
                                  },
                                ]
                          }
                        />
                        <Divider className="text-light-blue7" />
                      </div>
                    );
                  })}
                {prospect?.guarantor && (
                  <div>
                    <StatusChip
                      label="Fiador"
                      labelColor="green3"
                      labelVariant="solid"
                      status={
                        isPartyComplete(prospect.guarantor)
                          ? "completed"
                          : "missing"
                      }
                      missingFields={prospect.guarantor?.missingFields}
                      onShowMissing={() =>
                        openInfoForParty({ kind: "guarantor" })
                      }
                      actions={
                        // Acciones visibles si no está bloqueada o si al fiador
                        // le faltan datos.
                        isLocked && isPartyComplete(prospect.guarantor)
                          ? []
                          : [
                              {
                                iconName:
                                  "material-symbols:send-outline-rounded",
                                iconColor: "blue4" as const,
                                // Compartir el formulario público del fiador.
                                onClick: () =>
                                  openShare(
                                    (prospect.guarantor as any)
                                      ?.prospectGuarantor?.email ??
                                      (prospect.guarantor as any)
                                        ?.prospectGuarantor?.primaryContact
                                        ?.email ??
                                      null,
                                    TypeOfProspect.GUARANTOR,
                                  ),
                              },
                              {
                                iconName:
                                  "material-symbols:edit-square-outline-rounded",
                                iconColor: "blue4" as const,
                                onClick: () =>
                                  handleEditGuarantor(prospect.guarantor!),
                              },
                              {
                                iconName:
                                  "material-symbols:delete-outline-rounded",
                                iconColor: "fbRed2" as const,
                                borderColor: "light-fbRed2",
                                onClick: handleDeleteGuarantorClick,
                                disabled: isDeletingGuarantor,
                              },
                            ]
                      }
                    />
                  </div>
                )}
              </div>
              {/* Las acciones de etapa (pagar anticipo → investigación →
                  link de pago → revisión del contrato) se muestran ahora a
                  nivel de panel en Transaction.tsx (ProspectStageActions),
                  no dentro de la tarjeta. */}
            </motion.div>
          )}
        </AnimatePresence>
        {/* Icon trigger */}
        <div className="flex justify-center">
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen((prev) => !prev)}
            className={`flex justify-center items-center rounded-full w-12 h-12 transition *:transition-colors ${
              open ? "rotate-180" : "rotate-0"
            }`}
          >
            <Icon
              icon={iconOpen}
              className={`text-light-blue4 h-5 w-5 ${
                open ? "rotate-180" : "rotate-0"
              }`}
            />
          </motion.button>
        </div>
      </motion.div>
      <GuarantorFlow
        open={isOpen}
        onClose={handleCloseGuarantorFlow}
        transactionId={transactionId}
        prospectId={prospect._id}
        onGuarantorCreated={handleGuarantorCreated}
        mode={isEditingGuarantor ? "update" : "create"}
      />
      <JointObligorFlow
        open={isOpenObligadoSolidario}
        onClose={handleCloseObligadoSolidario}
        transactionId={transactionId}
        prospectId={prospect._id}
        onJointObligorCreated={onJointObligorCreated}
        mode={isEditingJointObligor ? "update" : "create"}
      />

      {/* Compartir el formulario público con la parte seleccionada
          (inquilino, obligado solidario o fiador) */}
      <ShareModal
        open={shareConfig.open}
        onClose={() => setShareConfig((c) => ({ ...c, open: false }))}
        email={shareConfig.email}
        typeOfProspect={shareConfig.typeOfProspect}
      />
    </>
  );
}
