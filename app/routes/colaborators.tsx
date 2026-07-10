import { useEffect } from "react";
import { TmDashboard } from "~/lib/atomic/templates";
import ColaboratorsAdmin from "~/pages/colaborators/Sections/ColaboratorsAdmin";
import ColaboratorsOwner from "~/pages/colaborators/Sections/ColaboratorsOwner";

import { TypeRole, useLoginStore } from "~/store/loginStore";
import { useDashboardStore } from "~/store/dashboardStore";
import ColaboratorsManager from "~/pages/colaborators/Sections/ColaboratorsManager";

const ColaboratorsPage = () => {
  const { role } = useLoginStore();
  const { setBreadcrumbs } = useDashboardStore();

  // Establecer migas de pan de colaboradores al cargar
  useEffect(() => {
    setBreadcrumbs([
      { label: "Colaboradores", href: "/colaborators", isCurrent: true },
    ]);
  }, [setBreadcrumbs]);

  return (
    <TmDashboard marginRight="w-[48px]">
      <div className="flex flex-col gap-4 p-4">
        {role === TypeRole.OWNER && <ColaboratorsOwner />}
        {role === TypeRole.ADMIN && <ColaboratorsAdmin />}
        {(role === TypeRole.MANAGER || role === TypeRole.INDEPENDENT) && (
          <ColaboratorsManager />
        )}
      </div>
    </TmDashboard>
  );
};

export default ColaboratorsPage;
