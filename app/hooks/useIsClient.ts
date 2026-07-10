import { useEffect, useState } from "react";

/**
 * Hook para verificar si estamos en el cliente (navegador)
 * Útil para evitar errores de SSR con hooks que solo funcionan en el cliente
 */
export const useIsClient = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
};
