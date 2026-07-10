import { useEffect, useState } from "react";
import { TmDashboard } from "~/lib/atomic/templates";

import { useDashboardStore } from "~/store/dashboardStore";
import { Status } from "~/api/cotizacion/types";
import CotizacionesOwner from "~/pages/calculator/Sections/CotizacionesOwner";

const CotizacionesPage = () => {
  const { setBreadcrumbs } = useDashboardStore();
  const [personFilter, setPersonFilter] = useState<Status>(Status.ACTIVE);

  useEffect(() => {
    setBreadcrumbs([
      { label: "Calculadora", href: "/calculator" },
      { label: "Cotizaciones", href: `/cotizaciones`, isCurrent: true },
    ]);
  }, [setBreadcrumbs]);

  return (
    <TmDashboard marginRight="w-[48px]">
      <div className="flex flex-col gap-4 p-4">
        <CotizacionesOwner
          personFilter={personFilter}
          onPersonFilterChange={setPersonFilter}
        />
      </div>
    </TmDashboard>
  );
};

export default CotizacionesPage;
