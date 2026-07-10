import { useEffect } from "react";
import { useLoginStore } from "~/store/loginStore";
import { useClient } from "./useClient";

export const useAuthStateManager = () => {
  const { isAuthenticated, user } = useLoginStore();
  const { getCurrentLoginUser } = useClient();

  // Solo refetch cuando el usuario está autenticado
  useEffect(() => {
    if (isAuthenticated && getCurrentLoginUser.refetch) {
      getCurrentLoginUser.refetch();
    }
  }, [isAuthenticated, getCurrentLoginUser]);

  return {
    isAuthenticated,
    user,
  };
};
