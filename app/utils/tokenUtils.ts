import { jwtDecode } from "jwt-decode";

interface TokenPayload {
  exp: number;
  iat: number;
  aud: string;
  iss: string;
  sub: string;
}

/**
 * Verifica si un token JWT está expirado
 */
export const isTokenExpired = (token: string): boolean => {
  try {
    const decoded = jwtDecode<TokenPayload>(token);
    const currentTime = Math.floor(Date.now() / 1000);

    // Agregar un buffer de 30 segundos para evitar problemas de sincronización
    return decoded.exp < currentTime + 30;
  } catch (error) {
    return true; // Si no se puede decodificar, considerar expirado
  }
};

/**
 * Obtiene el tiempo restante hasta la expiración en segundos
 */
export const getTokenTimeToExpiry = (token: string): number => {
  try {
    const decoded = jwtDecode<TokenPayload>(token);
    const currentTime = Math.floor(Date.now() / 1000);
    return decoded.exp - currentTime;
  } catch (error) {
    return 0;
  }
};

/**
 * Verifica si un token necesita ser refrescado (expira en menos de 30 minutos)
 */
export const shouldRefreshToken = (token: string): boolean => {
  const timeToExpiry = getTokenTimeToExpiry(token);
  return timeToExpiry < 1800; // 30 minutos (más agresivo)
};

/**
 * Obtiene el token del localStorage de manera segura
 */
export const getStoredToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("authToken");
};

/**
 * Verifica si el token almacenado es válido
 */
export const isStoredTokenValid = (): boolean => {
  const token = getStoredToken();
  if (!token) return false;
  return !isTokenExpired(token);
};
