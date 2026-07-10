import { InfoItem } from "~/components";
import { useSettingsPage } from "../useSettingsPage";
import { AtAvatar, AtDivider, AtTypographic } from "~/lib/atomic";

const RealStateSection = () => {
  const { workspace } = useSettingsPage();

  const address = workspace?.address;
  const bank = workspace?.bank;

  return (
    <div className="bg-white p-[22px] rounded-lg w-full">
      <div className="container">
        <AtTypographic level="h2" className="mb-4">Logo de la inmobiliaria</AtTypographic>
        <div className="flex items-center gap-4">
          <AtAvatar
            isBordered
            className="transition-transform"
            src={workspace?.logo ?? undefined}
            size="md"
          />
          <div className="flex flex-col justify-center items-start">
            <div className="flex items-center gap-2">
              <AtTypographic level="h1">{workspace?.name}</AtTypographic>
            </div>
            <AtTypographic level="p" color="neutral2">
              {workspace?.email}
            </AtTypographic>
          </div>
        </div>

        <AtDivider className="my-4" />

        <AtTypographic level="h2" className="my-4">Datos de la inmobiliaria</AtTypographic>
        <InfoItem
          label="Nombre de la inmobiliaria"
          value={workspace?.name ?? ""}
        />
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem label="Correo electrónico" value={workspace?.email ?? ""} />
          <InfoItem
            label="Teléfono de la inmobiliaria"
            value={workspace?.phone ?? ""}
          />
        </div>

        <AtDivider className="my-4" />
        <AtTypographic level="h2" className="my-4">
          Dirección de la inmobiliaria
        </AtTypographic>
        <InfoItem
          label="Dirección de la inmobiliaria"
          value={
            [
              address?.street ?? "",
              address?.neighbor ?? "",
              address?.city ?? "",
              address?.province ?? "",
              address?.country ?? "",
            ]
              .filter(Boolean)
              .join(", ") || ""
          }
        />

        <div className="gap-4 grid grid-cols-1 md:grid-cols-3">
          <InfoItem label="Número exterior" value={address?.number ?? ""} />
          <InfoItem label="Número interior" value={address?.interior ?? ""} />
          <InfoItem label="Código postal" value={address?.zip ?? ""} />
        </div>
        <AtDivider className="my-4" />
        <AtTypographic level="h2" className="my-4">Datos del banco</AtTypographic>
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem label="Beneficiario" value={bank?.beneficiary ?? ""} />
          <InfoItem label="CLABE interbancaria" value={bank?.CLABE ?? ""} />
        </div>
        <div className="gap-4 grid grid-cols-1 md:grid-cols-2">
          <InfoItem label="Banco" value={bank?.bankName ?? ""} />
          <InfoItem label="Facturación" value={bank?.invoice ?? ""} />
        </div>
      </div>
    </div>
  );
};

export default RealStateSection;
