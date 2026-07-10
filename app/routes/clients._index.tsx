import { TmDashboard } from "~/lib/atomic/templates";
import {
  ClientsOwner,
  ClientsAdviser,
  ClientsManager,
  ClientsParticular,
} from "~/pages/clients/Sections";
import { TypeRole, useLoginStore } from "~/store/loginStore";

export default function ClientsLayout() {
  const { role } = useLoginStore();

  return (
    <div className="relative flex w-full h-screen">
      <TmDashboard marginRight="w-[48px]">
        <div className="flex flex-col gap-4 p-4">
          {role === TypeRole.OWNER && <ClientsOwner />}
          {role === TypeRole.MANAGER && <ClientsManager />}
          {role === TypeRole.ADVISER && <ClientsAdviser />}
          {role === TypeRole.INDEPENDENT && <ClientsParticular />}
          {role === TypeRole.ADMIN && <ClientsOwner />}
          {role === TypeRole.EXECUTIVE && <ClientsAdviser />}
        </div>
      </TmDashboard>
    </div>
  );
}
