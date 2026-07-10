import { useEffect } from "react";
import { TmDashboard } from "~/lib/atomic/templates";
import Operations from "~/pages/operations/Sections/Operations";
import { useDashboardStore } from "~/store/dashboardStore";

export default function OperationsLayout() {
  const { setBreadcrumbs } = useDashboardStore();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Operaciones", href: "/transactions", isCurrent: true },
    ]);
  }, [setBreadcrumbs]);

  return (
    <div className="relative flex bg-light-neutral6 rounded-md w-full h-screen">
      <TmDashboard marginRight="w-[48px]">
        <div className="flex flex-col gap-4 p-4">
          <Operations />
        </div>
      </TmDashboard>
    </div>
  );
}
