import { useEffect, useState } from "react";
import { useNavigate } from "@remix-run/react";
import { useLoginStore } from "~/store/loginStore";

export const useGraphQLErrorHandler = () => {
  const { logout, isAuthenticated } = useLoginStore();
  const navigate = useNavigate();
  const [isHydrated, setIsHydrated] = useState(false);

  // Esperar a que React termine la hidratación
  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    // Solo activar después de la hidratación y si está autenticado
    if (!isHydrated || !isAuthenticated) return;

    // Esperar un poco más para asegurar que la hidratación esté completa
    const timer = setTimeout(() => {
      // Interceptar promesas rechazadas no capturadas (más específico)
      const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
        const reason = event.reason;
        let reasonString = "";

        if (typeof reason === "string") {
          reasonString = reason.toLowerCase();
        } else if (reason && typeof reason === "object") {
          try {
            reasonString = JSON.stringify(reason).toLowerCase();
          } catch {
            return; // Si no se puede serializar, ignorar
          }
        }

        // Solo procesar errores específicos de autenticación
        if (
          reasonString.includes("token has expired") ||
          reasonString.includes('"status":"unauthorized"') ||
          reasonString.includes('status: "unauthorized"') ||
          (reasonString.includes("unauthorized") &&
            reasonString.includes("graphql"))
        ) {
          console.warn(
            "Detected authentication error in promise rejection, logging out..."
          );
          logout();
          navigate("/auth/login");
        }
      };

      window.addEventListener("unhandledrejection", handleUnhandledRejection);

      // Cleanup function
      return () => {
        window.removeEventListener(
          "unhandledrejection",
          handleUnhandledRejection
        );
      };
    }, 1000); // Esperar 1 segundo después de la hidratación

    return () => {
      clearTimeout(timer);
    };
  }, [isHydrated, isAuthenticated, logout, navigate]);
};
