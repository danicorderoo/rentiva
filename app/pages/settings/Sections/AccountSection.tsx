import { InfoItem, PhoneVerificationModal } from "~/components";

import { useMemo } from "react";
import { TypeRole, TypeWorkspace } from "~/store/loginStore";
import { useLoginStore } from "~/store/loginStore";
import { useSettingsPage } from "../useSettingsPage";
import { useAccountVerification } from "./useAccountVerification";
import { AtAvatar, AtChip, AtDivider, AtTypographic } from "~/lib/atomic";

const AccountSection = () => {
  const { user, workspace } = useSettingsPage();
  const { role } = useLoginStore();
  const {
    emailVerified,
    phoneVerified,
    isSendingEmailVerification,
    isSendingPhoneVerification,
    handleVerifyEmail,
    handleVerifyPhone,
    showPhoneModal,
    setShowPhoneModal,
    handlePhoneVerified,
  } = useAccountVerification({
    userPhone: user?.phone,
    userEmail: user?.email,
  });

  const address = user?.address;

  const ChipComponent = useMemo(
    () => (
      <AtChip
        color={
          user?.rol === TypeRole.OWNER
            ? "green1"
            : user?.rol === TypeRole.MANAGER
            ? "blue4"
            : "purple2"
        }
        variant="solid"
        radius="sm"
        size="sm"
      >
        {user?.rol === TypeRole.OWNER && "Propietario"}
        {user?.rol === TypeRole.MANAGER && "Gerente"}
        {user?.rol === TypeRole.ADVISER && "Asesor"}
      </AtChip>
    ),
    [workspace?.workspaceRol, user?.rol],
  );

  return (
    <div className="bg-white p-[22px] rounded-lg w-full">
      <div className="container">
        <AtTypographic level="h2" className="mb-4">Foto de perfil</AtTypographic>
        <div className="flex items-center gap-4">
          <AtAvatar
            isBordered
            className="transition-transform"
            src={user?.photo}
            size="md"
          />
          <div className="flex flex-col justify-center items-start gap-1">
            <div className="flex items-center gap-2">
              <AtTypographic level="h1">
                {user?.name} {user?.surename}
              </AtTypographic>
              {workspace?.workspaceRol === TypeWorkspace.REALSTATE &&
                ChipComponent}
            </div>
            <AtTypographic level="p" color="neutral2">
              {workspace?.workspaceRol === TypeWorkspace.REALSTATE
                ? `${workspace?.name}`
                : "Propietario"}
            </AtTypographic>
          </div>
        </div>

        <AtDivider className="my-4" />

        <AtTypographic level="h2" className="my-4">Datos personales</AtTypographic>
        {(role === TypeRole.OWNER || role === TypeRole.INDEPENDENT) && (
          <InfoItem label="Rol de la inmobiliaria" value={"Propietario"} />
        )}
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem label="Nombre(s)" value={user?.name ?? ""} />
          <InfoItem label="Apellido(s)" value={user?.surename ?? ""} />
        </div>
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem
            label="Correo electrónico"
            value={user?.email ?? ""}
            status={emailVerified ? "verified" : "not-verified"}
            onVerify={handleVerifyEmail}
            loading={isSendingEmailVerification}
          />
          <InfoItem
            label="Celular"
            value={user?.phone ?? ""}
            status={phoneVerified ? "verified" : "not-verified"}
            onVerify={handleVerifyPhone}
            loading={isSendingPhoneVerification}
          />
        </div>

        {/* Contenedor invisible para reCAPTCHA */}
        <div id="recaptcha-container-settings"></div>

        <AtDivider className="my-4" />
        <AtTypographic level="h2" className="my-4">Dirección personal</AtTypographic>
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem
            label="Calle y número exterior"
            value={
              [
                address?.street,
                address?.neighbor,
                address?.city,
                address?.province,
                address?.country,
              ]
                .filter(Boolean)
                .join(", ") || ""
            }
          />
        </div>
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem label="Número interior" value={address?.interior ?? ""} />

          <InfoItem label="Código postal" value={address?.zip ?? ""} />
        </div>
      </div>

      <PhoneVerificationModal
        isOpen={showPhoneModal}
        onClose={() => setShowPhoneModal(false)}
        onVerified={handlePhoneVerified}
        phoneNumber={user?.phone ?? ""}
      />
    </div>
  );
};

export default AccountSection;
