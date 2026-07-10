import { useEffect } from "react";
import { initAuthTokenListener } from "~/config/firebase";
import { useActivityRefresh } from "./useActivityRefresh";

/**
 * Inicializa el ciclo de vida de autenticación de la app.
 *
 * El listener persistente `onIdTokenChanged` (initAuthTokenListener) es el
 * mecanismo principal: mantiene vivo el refresco automático de tokens de
 * Firebase, sincroniza cada token nuevo con localStorage y el store, y
 * restaura la sesión al recargar la página.
 *
 * `useActivityRefresh` queda como red de seguridad: fuerza un refresco ante
 * actividad del usuario cuando el token está por expirar (útil al volver de
 * una pestaña en segundo plano, donde los timers del navegador se estrangulan).
 */
const useInitApp = () => {
  useEffect(() => {
    initAuthTokenListener();
  }, []);

  useActivityRefresh();
};

export default useInitApp;
