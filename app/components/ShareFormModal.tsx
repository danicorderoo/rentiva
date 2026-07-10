import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { Icon } from "@iconify/react/dist/iconify.js";
import { useEffect } from "react";
import { PersonType, TypeOfProspect } from "~/api/owner/types";
import { useOwner, useToast } from "~/hooks";
import { AtButton, AtInput, AtLoader, AtTypographic } from "~/lib/atomic";

// Etiqueta del rol según el tipo de formulario público, para que los textos no
// digan siempre "propietario".
const ROLE_LABEL: Partial<Record<TypeOfProspect, string>> = {
  [TypeOfProspect.OWNER]: "propietario",
  [TypeOfProspect.TENANT]: "inquilino",
  [TypeOfProspect.GUARANTOR]: "fiador",
  [TypeOfProspect.OBLIGATOR]: "obligado solidario",
};

/**
 * Modal para compartir el formulario público con el cliente: genera el link
 * real con `getPublicFormUrl` (parametrizado por `typeOfProspect`) y ofrece
 * compartirlo por Gmail / Telegram / WhatsApp / Slack o copiarlo.
 */
const ShareFormModal = ({
  open,
  onClose,
  email,
  typeOfProspect = TypeOfProspect.OWNER,
  personType,
}: {
  open: boolean;
  onClose: () => void;
  email?: string | null;
  typeOfProspect?: TypeOfProspect;
  // Tipo de persona (FISICA/MORAL). El backend lo usa para generar el link al
  // formulario público correcto (físico vs moral); si se omite, asume física.
  personType?: PersonType;
}) => {
  const { getPublicFormUrl } = useOwner();
  const { showToast } = useToast();
  const [fetchPublicFormUrl, { data, loading, error }] = getPublicFormUrl;

  const roleLabel = ROLE_LABEL[typeOfProspect] ?? "propietario";
  const shareSubject = `Formulario de ${roleLabel}`;

  // Generar el link real del formulario público al abrir el modal
  useEffect(() => {
    if (!open) return;

    fetchPublicFormUrl({
      variables: {
        data: {
          email: email ?? null,
          typeOfProspect,
          ...(personType ? { personType } : {}),
        },
      },
    });
  }, [open, email, typeOfProspect, personType, fetchPublicFormUrl]);

  const shareLink = data?.getPublicFormUrl ?? "";
  const shareMessage = `Completa tu formulario de ${roleLabel} aquí: ${shareLink}`;

  const copyToClipboard = () => {
    if (!shareLink) return;
    navigator.clipboard.writeText(shareLink);
  };

  const openShareWindow = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Cada red usa su propio intent web de compartir con el link generado
  const shareChannels = [
    {
      icon: "logos:google-gmail",
      label: "Gmail",
      onShare: () =>
        openShareWindow(
          `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(
            shareSubject,
          )}&body=${encodeURIComponent(shareMessage)}`,
        ),
    },
    {
      icon: "logos:telegram",
      label: "Telegram",
      onShare: () =>
        openShareWindow(
          `https://t.me/share/url?url=${encodeURIComponent(
            shareLink,
          )}&text=${encodeURIComponent(shareSubject)}`,
        ),
    },
    {
      icon: "logos:whatsapp-icon",
      label: "WhatsApp",
      onShare: () =>
        openShareWindow(
          `https://wa.me/?text=${encodeURIComponent(shareMessage)}`,
        ),
    },
    {
      // Slack no tiene un intent web público para publicar texto:
      // copiamos el link y avisamos para que lo peguen en el canal.
      icon: "logos:slack-icon",
      label: "Slack",
      onShare: () => {
        copyToClipboard();
        showToast({
          type: "success",
          title: "Link copiado",
          description: "Pégalo en el canal o mensaje de Slack que prefieras.",
        });
      },
    },
  ];

  return (
    <Modal
      isOpen={open}
      onOpenChange={onClose}
      classNames={{
        base: "bg-light-neutral9 w-[500px]",
        body: "py-6",
      }}
    >
      <ModalContent>
        {() => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-light-neutral4 font-semibold">
              Comparte el formulario con el {roleLabel}
            </ModalHeader>
            <ModalBody>
              <div className="flex justify-start space-x-6 mb-6">
                {shareChannels.map((channel) => (
                  <AtButton
                    key={channel.label}
                    isIconOnly
                    aria-label={`Compartir por ${channel.label}`}
                    onPress={channel.onShare}
                    isDisabled={!shareLink || loading}
                    className="border-2 border-light-neutral6 w-12 h-12 bg-white flex items-center justify-center rounded-full"
                  >
                    <Icon icon={channel.icon} className="w-6 h-6" />
                  </AtButton>
                ))}
              </div>
              <AtTypographic level="p" color="neutral4" className="mb-2">
                O copia el link
              </AtTypographic>
              {loading ? (
                <div className="flex items-center gap-2 p-3 text-light-neutral4 text-sm">
                  <AtLoader variant="spinner" size="sm" color="neutral1" />
                  Generando link…
                </div>
              ) : error ? (
                <AtTypographic level="p" color="fbRed2">
                  No se pudo generar el link. Intenta de nuevo.
                </AtTypographic>
              ) : (
                <div className="flex border-1 border-light-neutral6 rounded-lg">
                  <AtInput
                    value={shareLink}
                    readOnly
                    className="flex-grow mr-2 text-light-neutral4 bg-transparent"
                  />
                  <AtButton
                    className="bg-transparent text-light-blue1 hover:underline"
                    onPress={copyToClipboard}
                    isDisabled={!shareLink}
                  >
                    Copiar
                  </AtButton>
                </div>
              )}
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ShareFormModal;
