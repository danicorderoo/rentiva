import { AtAvatar, AtIcon, AtTypographic, AtButton } from "~/lib/atomic/atoms";
import { roleLabels, TypeWorkspace, useLoginStore } from "~/store/loginStore";
import { Link } from "@remix-run/react";
import { useState } from "react";
import { OperationsFlow } from "~/pages/operations/Sections/FlowNew";
import { useSettingsPage } from "~/pages/settings/useSettingsPage";

const Welcome = () => {
  const { role } = useLoginStore();
  const { user, workspace } = useSettingsPage();
  const [showModal, setShowModal] = useState<boolean>(false);
  const handleViewClick = () => {
    setShowModal((prev) => !prev);
  };

  return (
    <div className="flex flex-col gap-4 px-5 pt-5 w-full">
      <div className="flex justify-between items-center gap-4">
        <AtTypographic
          level="h1"
          className="font-bold text-[22px] text-light-neutral1"
        >
          Hola, {user?.name} {user?.surename}
        </AtTypographic>
        <div className="flex flex-wrap gap-4">
          <Link to={"/calculator"}>
            <AtButton variant="solid" color="blue1" size="lg">
              <AtIcon
                name="material-symbols:paid-outline-rounded"
                size={19}
                color="neutral9"
              />
              Calculadora
            </AtButton>
          </Link>
          <AtButton
            variant="solid"
            size="lg"
            color="blue4"
            onClick={handleViewClick}
          >
            <AtIcon
              name="material-symbols:add-circle-outline-rounded"
              size={19}
              color="neutral9"
            />
            Nueva Operación
          </AtButton>
        </div>
      </div>
      <div className="flex gap-5 ml-1">
        <AtAvatar
          isBordered
          as="button"
          className="transition-transform"
          src={
            workspace?.workspaceRol === TypeWorkspace.REALSTATE
              ? workspace.logo ?? undefined
              : user?.photo ?? undefined
          }
          size="sm"
        />
        {workspace?.workspaceRol === TypeWorkspace.REALSTATE ? (
          <div className="flex justify-center items-center gap-1">
            <AtTypographic
              level="p"
              className="font-normal text-light-neutral1 text-sm"
            >
              {roleLabels[role]} - inmobiliaria{" "}
            </AtTypographic>
            <AtTypographic
              level="p"
              className="mb-[2px] font-semibold text-light-neutral1 text-base"
            >
              {workspace?.name}
            </AtTypographic>
          </div>
        ) : (
          <div className="flex justify-center items-center gap-1">
            <AtTypographic
              level="p"
              className="font-normal text-light-neutral1 text-sm"
            >
              {roleLabels[role]}
            </AtTypographic>
          </div>
        )}
      </div>
      <OperationsFlow open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
};

export default Welcome;
