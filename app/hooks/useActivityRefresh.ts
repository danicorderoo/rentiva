import { useEffect, useRef } from "react";
import { useLoginStore } from "~/store/loginStore";
import { refreshAuthToken } from "~/config/firebase";
import { shouldRefreshToken, getStoredToken } from "~/utils/tokenUtils";

/**
 * Hook que refresca el token automáticamente cuando el usuario interactúa con la app
 * Esto mantiene la sesión activa mientras el usuario está usando la aplicación
 */
export const useActivityRefresh = () => {
  const { isAuthenticated } = useLoginStore();
  const lastRefreshAttempt = useRef<number>(0);
  const isRefreshing = useRef<boolean>(false);

  useEffect(() => {
    if (!isAuthenticated) return;

    const handleActivity = async () => {
      // Evitar múltiples refreshes simultáneos
      if (isRefreshing.current) return;

      const now = Date.now();
      // Solo intentar refresh si han pasado al menos 5 minutos desde el último intento
      if (now - lastRefreshAttempt.current < 5 * 60 * 1000) return;

      const token = getStoredToken();
      if (!token) return;

      // Solo refrescar si el token necesita ser renovado
      if (shouldRefreshToken(token)) {
        isRefreshing.current = true;
        lastRefreshAttempt.current = now;

        try {
          await refreshAuthToken();
          console.log("🔄 Token refreshed on user activity");
        } catch (error) {
          console.warn("⚠️ Activity-based token refresh failed:", error);
        } finally {
          isRefreshing.current = false;
        }
      }
    };

    // Escuchar eventos de actividad del usuario
    const events = ["mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((event) => {
      window.addEventListener(event, handleActivity, { passive: true });
    });

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
    };
  }, [isAuthenticated]);
};
