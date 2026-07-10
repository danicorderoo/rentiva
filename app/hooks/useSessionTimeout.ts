import { useEffect, useRef } from "react";
import { useNavigate } from "@remix-run/react";
import { useLoginStore } from "~/store/loginStore";

// Timeout de sesión muy largo (24 horas)
const SESSION_TIMEOUT = 24 * 60 * 60 * 1000; // 24 horas en milisegundos
const WARNING_TIME = 10 * 60 * 1000; // Advertir 10 minutos antes

export const useSessionTimeout = () => {
  const { isAuthenticated, logout } = useLoginStore();
  const navigate = useNavigate();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const warningRef = useRef<NodeJS.Timeout | null>(null);
  const lastActivityRef = useRef<number>(Date.now());

  const resetTimer = () => {
    lastActivityRef.current = Date.now();

    // Limpiar timers existentes
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (warningRef.current) {
      clearTimeout(warningRef.current);
    }

    if (!isAuthenticated) return;

    // Solo configurar timers si el timeout no es infinito
    if (SESSION_TIMEOUT !== Infinity && isFinite(SESSION_TIMEOUT)) {
      // Timer de advertencia (10 minutos antes del logout)
      warningRef.current = setTimeout(() => {
        console.warn("Session will expire in 10 minutes due to inactivity");
        // Aquí podrías mostrar una notificación al usuario
      }, SESSION_TIMEOUT - WARNING_TIME);

      // Timer de logout automático
      timeoutRef.current = setTimeout(() => {
        console.warn("Session expired due to inactivity. Logging out...");
        logout();
        navigate("/auth/login");
      }, SESSION_TIMEOUT);
    }
  };

  useEffect(() => {
    if (!isAuthenticated) {
      // Limpiar timers si no está autenticado
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (warningRef.current) clearTimeout(warningRef.current);
      return;
    }

    // Eventos que resetean el timer de inactividad
    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
      "click",
    ];

    const resetTimerHandler = () => {
      resetTimer();
    };

    // Agregar event listeners
    events.forEach((event) => {
      document.addEventListener(event, resetTimerHandler, true);
    });

    // Inicializar timer
    resetTimer();

    // Cleanup
    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, resetTimerHandler, true);
      });
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (warningRef.current) clearTimeout(warningRef.current);
    };
  }, [isAuthenticated, logout, navigate]);

  return {
    resetTimer,
    getLastActivity: () => lastActivityRef.current,
  };
};
