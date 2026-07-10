import { useEffect } from "react";
import { TmDashboard } from "~/lib/atomic/templates";
import Calculator from "~/pages/calculator/Sections/Calculator";
import { useDashboardStore } from "~/store/dashboardStore";

export default function CalculatorLayout() {
  const { setBreadcrumbs } = useDashboardStore();

  // Establecer migas de pan de calculadora al cargar
  useEffect(() => {
    setBreadcrumbs([
      { label: "Calculadora", href: "/calculator", isCurrent: true },
    ]);
  }, [setBreadcrumbs]);
  return (
    <div className="relative flex bg-light-neutral6 w-full h-screen">
      <TmDashboard marginRight="w-[48px]">
        <div className="flex flex-col gap-4 p-4">
          <Calculator />
        </div>
      </TmDashboard>
    </div>
  );
}
