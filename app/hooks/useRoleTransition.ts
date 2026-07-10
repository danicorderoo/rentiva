import { useEffect, useRef, useState } from "react";
import { useLoginStore, roles } from "~/store/loginStore";

export const useRoleTransition = (backendRole?: roles) => {
  const { isAuthenticated } = useLoginStore();
  const [isInitialLoad, setIsInitialLoad] = useState(false);
  const hasShownInitialLoader = useRef(false);

  // Detectar login inicial - sin delay artificial
  useEffect(() => {
    if (isAuthenticated && !hasShownInitialLoader.current) {
      const recentLogin = localStorage.getItem("recentLogin");

      if (recentLogin) {
        hasShownInitialLoader.current = true;
        localStorage.removeItem("recentLogin");
        // No mostrar loader, dejar que el dashboard cargue directamente
        setIsInitialLoad(false);
      } else {
        hasShownInitialLoader.current = true;
      }
    }
  }, [isAuthenticated]);

  return {
    isInitialLoad,
  };
};
