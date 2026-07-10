import { useCallback } from "react";
import { useNavigate } from "@remix-run/react";
import { logOut } from "~/config/firebase";
import { useLoginStore } from "~/store/loginStore";

export const useLogout = () => {
  const navigate = useNavigate();
  const { logout: clearStore } = useLoginStore();

  const logout = useCallback(async () => {
    try {
      try {
        await logOut();
      } catch (firebaseError) {}

      clearStore();

      setTimeout(() => {
        navigate("/auth/login", { replace: true });
      }, 50);
    } catch (error) {
      try {
        clearStore();
      } catch (storeError) {}

      setTimeout(() => {
        navigate("/auth/login", { replace: true });
      }, 50);
    }
  }, [navigate, clearStore]);

  return { logout };
};
