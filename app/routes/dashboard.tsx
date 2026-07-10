import { TmDashboard } from "~/lib/atomic/templates";
import {
  NotificationsDashboard,
  Statistics,
  StatisticsCardsAdviser,
  StatisticsCardsManager,
  StatisticsCardsOwner,
  StatisticsCardsAdmin,
  Welcome,
} from "~/pages/dashboard/Sections";
import { TypeRole, useLoginStore, roles } from "~/store/loginStore";
import { useDashboardPage } from "~/pages/dashboard/useDashboardPage";
import { useCurrentRole } from "~/hooks/useCurrentRole";
import { useAuthStateManager } from "~/hooks/useAuthStateManager";
import { useSessionTimeout } from "~/hooks/useSessionTimeout";
import { useForceLogoutOnError } from "~/hooks/useForceLogoutOnError";
import { useRoleTransition } from "~/hooks/useRoleTransition";
import { useDashboardStore } from "~/store/dashboardStore";
import { useEffect } from "react";
import { AtLoader } from "~/lib/atomic";

export default function DashboardLayout() {
  const user = useLoginStore((s) => s.user);
  const { resetBreadcrumbs } = useDashboardStore();

  useAuthStateManager();
  useSessionTimeout();
  useForceLogoutOnError();

  // Establecer migas de pan del dashboard al cargar
  useEffect(() => {
    resetBreadcrumbs();
  }, [resetBreadcrumbs]);

  const {
    role,
    isLoading: isLoadingUserRole,
    user: backendUser,
  } = useCurrentRole();

  const { ChipNotifications } = useDashboardPage();

  // Hook para manejar transiciones de rol
  const { isInitialLoad } = useRoleTransition(backendUser?.rol as roles);

  // Esperar a que tanto el usuario esté cargado como el rol esté sincronizado
  if (!user || isLoadingUserRole || !backendUser) {
    return (
      <div className="flex justify-center items-center w-full h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />;
      </div>
    );
  }

  // Mostrar loader durante la carga inicial (2 segundos)
  if (isInitialLoad) {
    return (
      <div className="flex justify-center items-center w-full h-screen">
        <AtLoader variant="plus-icon" size="3xl" color="blue4" />;
      </div>
    );
  }

  return (
    <div className="relative flex bg-light-none6 w-full h-screen">
      <TmDashboard marginRight="w-[48px]">
        <div className="flex flex-col my-[14px] w-full">
          <NotificationsDashboard chipNotifications={ChipNotifications} />
          <Welcome />
          <Statistics />
        </div>
        {(role === TypeRole.OWNER || role === TypeRole.INDEPENDENT) && (
          <StatisticsCardsOwner />
        )}
        {role === TypeRole.MANAGER && <StatisticsCardsManager />}
        {role === TypeRole.ADVISER && <StatisticsCardsAdviser />}
        {(role === TypeRole.ADMIN || role === TypeRole.EXECUTIVE) && (
          <StatisticsCardsAdmin />
        )}
      </TmDashboard>
    </div>
  );
}
