import { useNavigate } from "@remix-run/react";
import { useDashboardStore } from "~/store/dashboardStore";

/**
 * Hook personalizado para manejar la navegación con reinicio automático de migas de pan
 */
export const useBreadcrumbNavigation = () => {
  const navigate = useNavigate();
  const { setBreadcrumbs, resetBreadcrumbs } = useDashboardStore();

  /**
   * Navega a una ruta y establece las migas de pan correspondientes
   * @param path - Ruta a la que navegar
   * @param breadcrumbs - Array de migas de pan a establecer (opcional)
   */
  const navigateWithBreadcrumbs = (
    path: string,
    breadcrumbs?: Array<{
      label: string;
      href?: string;
      isCurrent?: boolean;
    }>,
  ) => {
    if (breadcrumbs) {
      setBreadcrumbs(breadcrumbs);
    } else {
      // Establecer migas de pan por defecto basadas en la ruta
      switch (path) {
        case "/dashboard":
          resetBreadcrumbs();
          break;
        case "/transactions":
          setBreadcrumbs([
            { label: "Operaciones", href: "/transactions", isCurrent: true },
          ]);
          break;
        case "/clients":
          setBreadcrumbs([
            { label: "Clientes", href: "/clients", isCurrent: true },
          ]);
          break;
        case "/finance":
          setBreadcrumbs([
            { label: "Comisiones", href: "/finance", isCurrent: true },
          ]);
          break;
        case "/calculator":
          setBreadcrumbs([
            { label: "Calculadora", href: "/calculator", isCurrent: true },
          ]);
          break;
        case "/cotizaciones":
          setBreadcrumbs([
            { label: "Calculadora", href: "/calculator" },
            { label: "Cotizaciones", href: "/cotizaciones", isCurrent: true },
          ]);
          break;
        case "/colaborators":
          setBreadcrumbs([
            { label: "Colaboradores", href: "/colaborators", isCurrent: true },
          ]);
          break;
        case "/inmuebles":
          setBreadcrumbs([
            { label: "Inmuebles", href: "/inmuebles", isCurrent: true },
          ]);
          break;
        case "/settings":
          setBreadcrumbs([
            { label: "Configuración", href: "/settings", isCurrent: true },
          ]);
          break;
        case "/help":
          setBreadcrumbs([{ label: "Ayuda", href: "/help", isCurrent: true }]);
          break;
        case "/notifications":
          setBreadcrumbs([
            {
              label: "Notificaciones",
              href: "/notifications",
              isCurrent: true,
            },
          ]);
          break;
        default:
          // Para rutas no definidas, mantener las migas actuales
          break;
      }
    }
    navigate(path);
  };

  /**
   * Navega de regreso a la página de clientes con migas de pan reiniciadas
   */
  const navigateBackToClients = () => {
    navigateWithBreadcrumbs("/clients");
  };

  /**
   * Navega de regreso al dashboard con migas de pan reiniciadas
   */
  const navigateBackToDashboard = () => {
    navigateWithBreadcrumbs("/dashboard");
  };

  /**
   * Navega de regreso a operaciones con migas de pan reiniciadas
   */
  const navigateBackToTransactions = () => {
    navigateWithBreadcrumbs("/transactions");
  };

  /**
   * Navega de regreso a comisiones con migas de pan reiniciadas
   */
  const navigateBackToFinance = () => {
    navigateWithBreadcrumbs("/finance");
  };

  /**
   * Navega de regreso a calculadora con migas de pan reiniciadas
   */
  const navigateBackToCalculator = () => {
    navigateWithBreadcrumbs("/calculator");
  };

  /**
   * Navega de regreso a colaboradores con migas de pan reiniciadas
   */
  const navigateBackToCollaborators = () => {
    navigateWithBreadcrumbs("/colaborators");
  };

  /**
   * Navega de regreso a inmuebles con migas de pan reiniciadas
   */
  const navigateBackToInmuebles = () => {
    navigateWithBreadcrumbs("/inmuebles");
  };

  /**
   * Navega de regreso a configuración con migas de pan reiniciadas
   */
  const navigateBackToSettings = () => {
    navigateWithBreadcrumbs("/settings");
  };

  return {
    navigateWithBreadcrumbs,
    navigateBackToClients,
    navigateBackToDashboard,
    navigateBackToTransactions,
    navigateBackToFinance,
    navigateBackToCalculator,
    navigateBackToCollaborators,
    navigateBackToInmuebles,
    navigateBackToSettings,
  };
};
