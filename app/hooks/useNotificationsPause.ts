import { useState, useEffect } from "react";

const NOTIFICATIONS_PAUSE_KEY = "notifications-paused";

/**
 * Hook para manejar el estado de pausa de notificaciones con persistencia en localStorage
 */
export const useNotificationsPause = (initialValue: boolean = false) => {
  const [isNotificationsPaused, setIsNotificationsPaused] = useState<boolean>(
    () => {
      // Intentar cargar el estado desde localStorage al inicializar
      if (typeof window !== "undefined") {
        try {
          const stored = localStorage.getItem(NOTIFICATIONS_PAUSE_KEY);
          return stored ? JSON.parse(stored) : initialValue;
        } catch (error) {
          console.warn(
            "Error loading notifications pause state from localStorage:",
            error
          );
          return initialValue;
        }
      }
      return initialValue;
    }
  );

  // Guardar en localStorage cuando cambie el estado
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(
          NOTIFICATIONS_PAUSE_KEY,
          JSON.stringify(isNotificationsPaused)
        );
      } catch (error) {
        console.warn(
          "Error saving notifications pause state to localStorage:",
          error
        );
      }
    }
  }, [isNotificationsPaused]);

  const toggleNotificationsPause = () => {
    setIsNotificationsPaused((prev) => !prev);
  };

  return {
    isNotificationsPaused,
    setIsNotificationsPaused,
    toggleNotificationsPause,
  };
};
