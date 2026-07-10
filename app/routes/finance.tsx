import { useEffect } from "react";
import { TmDashboard } from "~/lib/atomic/templates";
import { FinanceOwner } from "~/pages/finance/Sections";
import { useDashboardStore } from "~/store/dashboardStore";

export default function FinanceLayout() {
  const { setBreadcrumbs } = useDashboardStore();

  // Establecer migas de pan de comisiones al cargar
  useEffect(() => {
    setBreadcrumbs([
      { label: "Comisiones", href: "/finance", isCurrent: true },
    ]);
  }, [setBreadcrumbs]);

  return (
    <div className="relative flex bg-light-neutral6 w-full h-screen">
      <TmDashboard marginRight="w-[48px]">
        <div className="flex flex-col gap-4 p-4">
          <FinanceOwner />
        </div>
      </TmDashboard>
    </div>
  );
}
