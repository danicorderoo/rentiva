import { useEffect } from "react";
import { useNavigate } from "@remix-run/react";
import { useLoginStore } from "~/store/loginStore";

export const useApolloErrorHandler = () => {
  const { logout, isAuthenticated } = useLoginStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) return;

    // Interceptar promesas rechazadas específicamente de Apollo
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reason = event.reason;

      // Solo procesar si parece ser un error de Apollo/GraphQL
      if (!reason || typeof reason !== "object") return;

      let isApolloError = false;
      let isAuthError = false;

      try {
        // Verificar si es un error de Apollo
        if (reason.networkError || reason.graphQLErrors || reason.message) {
          isApolloError = true;

          // Verificar errores de red (401, 403)
          if (
            reason.networkError?.statusCode === 401 ||
            reason.networkError?.statusCode === 403
          ) {
            isAuthError = true;
          }

          // Verificar errores de GraphQL
          if (reason.graphQLErrors?.length > 0) {
            isAuthError = reason.graphQLErrors.some(
              (error: any) =>
                error.message === "Token has expired" ||
                error.status === "UNAUTHORIZED" ||
                error.extensions?.code === "UNAUTHENTICATED"
            );
          }

          // Verificar mensaje general
          if (
            reason.message?.includes("Token has expired") ||
            reason.message?.includes("UNAUTHORIZED")
          ) {
            isAuthError = true;
          }

          // Verificar en el string serializado
          const reasonString = JSON.stringify(reason).toLowerCase();
          if (
            reasonString.includes('"status":"unauthorized"') ||
            reasonString.includes("token has expired")
          ) {
            isAuthError = true;
          }
        }
      } catch (error) {
        // Si hay error procesando, ignorar
        return;
      }

      if (isApolloError && isAuthError) {
        console.warn("Apollo authentication error detected, logging out...");
        logout();
        navigate("/auth/login");
      }
    };

    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener(
        "unhandledrejection",
        handleUnhandledRejection
      );
    };
  }, [isAuthenticated, logout, navigate]);
};
