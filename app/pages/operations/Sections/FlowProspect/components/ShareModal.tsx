import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { Icon } from "@iconify/react/dist/iconify.js";
import { div } from "framer-motion/client";
import { AtButton, AtInput, AtTypographic } from "~/lib/atomic";
import {
  encodePublicFormToken,
  publicFormPath,
} from "~/mocks/handlers/publicForms";

// New ShareModal component
const ShareModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  // Link público real del demo: el token codifica el tipo de formulario y lo
  // valida ValidatePublicFormToken (mock), así que el enlace funciona.
  const payload = {
    typeOfProspect: "OWNER",
    personType: "FISICA",
    email: null,
  };
  const shareLink =
    typeof window !== "undefined"
      ? `${window.location.origin}/${publicFormPath(payload)}/${encodePublicFormToken(payload)}`
      : "";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareLink);
  };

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
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-light-neutral4 font-semibold">
              Comparte el formulario con el propietario
            </ModalHeader>
            <ModalBody>
              <div className="flex justify-start space-x-6 mb-6">
                {[
                  { icon: "logos:google-gmail", bg: "bg-white" },
                  { icon: "logos:telegram", bg: "bg-white" },
                  { icon: "logos:whatsapp-icon", bg: "bg-white" },
                  { icon: "logos:slack-icon", bg: "bg-white" },
                ].map((item, index) => (
                  <AtButton
                    key={index}
                    isIconOnly
                    className={`border-2 border-light-neutral6 w-12 h-12 ${item.bg} flex items-center justify-center rounded-full`}
                  >
                    <Icon icon={item.icon} className="w-6 h-6" />
                  </AtButton>
                ))}
              </div>
              <AtTypographic level="p" color="neutral4" className="mb-2">
                O copia el link
              </AtTypographic>
              <div className="flex border-1 border-light-neutral6 rounded-lg">
                <AtInput
                  value={shareLink}
                  readOnly
                  className="flex-grow mr-2 text-light-neutral4 bg-transparent"
                />
                <AtButton
                  className="bg-transparent text-light-blue1 hover:underline"
                  onPress={copyToClipboard}
                >
                  Copiar
                </AtButton>
              </div>
            </ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default ShareModal;
