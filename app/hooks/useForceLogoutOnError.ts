import { useEffect } from "react";
import { useNavigate } from "@remix-run/react";
import { useLoginStore } from "~/store/loginStore";

export const useForceLogoutOnError = () => {
  const { logout, isAuthenticated } = useLoginStore();
  const navigate = useNavigate();

  useEffect(() => {
    // Temporalmente deshabilitado para evitar logouts agresivos
    return;

    if (!isAuthenticated) return;

    // Interceptar TODOS los console.error para detectar errores de autenticación
    const originalConsoleError = console.error;
    console.error = (...args) => {
      // Llamar al console.error original
      originalConsoleError(...args);

      // Convertir todos los argumentos a string para buscar patrones
      const errorText = args
        .map((arg) => {
          if (typeof arg === "string") return arg;
          if (typeof arg === "object") {
            try {
              return JSON.stringify(arg);
            } catch {
              return String(arg);
            }
          }
          return String(arg);
        })
        .join(" ")
        .toLowerCase();

      // Buscar patrones específicos de error de autenticación
      const authErrorPatterns = [
        "token has expired",
        "unauthorized",
        "unauthenticated",
        '"status":"unauthorized"',
        'status: "unauthorized"',
        'status:"unauthorized"',
        "bearer token",
        "authentication failed",
        "invalid token",
      ];

      const hasAuthError = authErrorPatterns.some((pattern) =>
        errorText.includes(pattern)
      );

      if (hasAuthError) {
        console.warn(
          "🚨 FORCE LOGOUT: Authentication error detected in console"
        );
        console.warn("Error text:", errorText);
        logout();
        navigate("/auth/login");
      }
    };

    // Interceptar errores no manejados
    const handleError = (event: ErrorEvent) => {
      const message = event.message?.toLowerCase() || "";
      if (
        message.includes("unauthorized") ||
        message.includes("token has expired") ||
        message.includes("authentication")
      ) {
        console.warn(
          "🚨 FORCE LOGOUT: Authentication error in unhandled error"
        );
        logout();
        navigate("/auth/login");
      }
    };

    // Interceptar promesas rechazadas
    const handleRejection = (event: PromiseRejectionEvent) => {
      try {
        const reasonText = JSON.stringify(event.reason).toLowerCase();
        if (
          reasonText.includes("unauthorized") ||
          reasonText.includes("token has expired") ||
          reasonText.includes('"status":"unauthorized"')
        ) {
          console.warn(
            "🚨 FORCE LOGOUT: Authentication error in promise rejection"
          );
          logout();
          navigate("/auth/login");
        }
      } catch {
        // Si no se puede serializar, ignorar
      }
    };

    // Interceptar fetch responses globalmente
    const originalFetch = window.fetch;
    window.fetch = async (...args) => {
      try {
        const response = await originalFetch(...args);

        if (response.status === 401 || response.status === 403) {
          console.warn("🚨 FORCE LOGOUT: 401/403 response detected");
          logout();
          navigate("/auth/login");
        }

        return response;
      } catch (error) {
        throw error;
      }
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleRejection);

    // Cleanup
    return () => {
      console.error = originalConsoleError;
      window.fetch = originalFetch;
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleRejection);
    };
  }, [isAuthenticated, logout, navigate]);
};
