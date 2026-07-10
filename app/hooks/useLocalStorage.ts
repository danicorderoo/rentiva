import { useState, useEffect, useCallback } from 'react';

// Creamos un tipo personalizado para nuestro evento
interface LocalStorageEvent<T> extends Event {
  key: string;
  newValue: T | null;
}

/**
 * Hook para observar cambios en el localStorage
 * @param key La clave a observar en el localStorage
 * @param initialValue Valor inicial si no existe en el localStorage
 * @returns [storedValue, setValue, removeValue] - El valor almacenado, función para setear y función para remover
 */

const tryJsonParse = (str: string | null): unknown => {
  if (str === null) return null;
  try {
    JSON.parse(str);
  } catch (e) {
    return str;
  }
}

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void, () => void] {
  // Estado para almacenar nuestro valor
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      if (typeof window === 'undefined') return initialValue;

      const item = window.localStorage.getItem(key);
      return tryJsonParse(item) as T || initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  // Función para crear un evento personalizado
  const createLocalStorageEvent = (key: string, newValue: T | null) => {
    const event = new Event('local-storage-change') as LocalStorageEvent<T>;
    event.key = key;
    event.newValue = newValue;
    return event;
  };

  // Función para actualizar el localStorage y el estado
  const setValue = useCallback((value: T) => {
    try {
      // Permite que el valor sea una función para mantener la misma API que useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);

      if (typeof window !== 'undefined') {
        const serializedValue = JSON.stringify(valueToStore);
        const oldValue = window.localStorage.getItem(key);

        if (serializedValue !== oldValue) {
          window.localStorage.setItem(key, serializedValue);

          // Dispara un evento personalizado con la información del cambio
          window.dispatchEvent(createLocalStorageEvent(key, valueToStore));
        }
      }
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  // Función para remover el valor del localStorage
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue);

      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);

        // Dispara un evento personalizado con la información del cambio
        window.dispatchEvent(createLocalStorageEvent(key, null));
      }
    } catch (error) {
      console.error(error);
    }
  }, [key, initialValue]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent | LocalStorageEvent<T>) => {
      // Solo actualizamos si el evento es para nuestra key
      if (event.key === key) {
        try {
          const item = window.localStorage.getItem(key);
          setStoredValue(item ? JSON.parse(item) : initialValue);
        } catch (error) {
          console.error(error);
        }
      }
    };

    // Escuchamos eventos de storage (entre pestañas)
    window.addEventListener('storage', handleStorageChange);

    // Escuchamos nuestro evento personalizado (misma pestaña)
    window.addEventListener('local-storage-change', handleStorageChange as EventListener);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('local-storage-change', handleStorageChange as EventListener);
    };
  }, [key, initialValue]);

  return [storedValue, setValue, removeValue];
}

/**
 * Hook específico para observar el token de autenticación
 * @returns [token, setToken, removeToken] - El token actual y funciones para manipularlo
 */
export function useAuthToken() {
  const [token, setToken, removeToken] = useLocalStorage<string | null>('authToken', null);
  return { token, setToken, removeToken };
}