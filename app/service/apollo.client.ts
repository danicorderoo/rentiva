// app/services/apollo.client.ts
import {
  ApolloClient,
  ApolloLink,
  FetchResult,
  HttpLink,
  InMemoryCache,
  NormalizedCacheObject,
  Observable,
  useLazyQuery,
  useMutation,
  useQuery,
} from "@apollo/client/index";
import { setContext } from "@apollo/client/link/context";
import { onError } from "@apollo/client/link/error";
import { addToast } from "@heroui/toast";
import { refreshAuthToken } from "~/config/firebase";
import { DEMO_MODE, createMockLink } from "~/mocks";

// Detecta si una respuesta GraphQL contiene un error de autenticación
const hasAuthErrorInResult = (result: FetchResult): boolean => {
  if (!result?.errors?.length) return false;
  return result.errors.some((err) => {
    const code = (err as any)?.extensions?.code;
    const status = (err as any)?.extensions?.status ?? (err as any)?.status;
    return (
      err.message === "Token has expired" ||
      code === "UNAUTHENTICATED" ||
      status === "UNAUTHORIZED" ||
      err.message?.includes("UNAUTHORIZED") ||
      JSON.stringify(err).includes("UNAUTHORIZED")
    );
  });
};

function getGraphQLEndpoint(): string {
  const endpoint = import.meta.env.VITE_GRAPHQL_API_URL;

  if (!endpoint) {
    if (DEMO_MODE) return "http://demo.invalid/graphql"; // nunca se llama: el link es el mock
    throw new Error(
      "VITE_GRAPHQL_API_URL is not defined. Check your .env file and Remix setup.",
    );
  }
  return endpoint;
}

// Variable global para controlar que solo se muestre un toast
let isHandlingError = false;
let errorTimeout: NodeJS.Timeout | null = null;

export function createApolloClient(
  token: string | null,
  onTokenExpired: () => void,
  initialState?: NormalizedCacheObject,
) {
  // Crear el httpLink primero
  const httpLink = new HttpLink({
    uri: getGraphQLEndpoint(),
  });

  // Link que intenta refrescar el token y reintenta la petición ante errores 401/UNAUTHORIZED.
  // Solo si el refresh falla, se deja pasar el error al errorLink (que hará logout).
  const tokenRefreshLink = new ApolloLink((operation, forward) => {
    return new Observable<FetchResult>((observer) => {
      let retried = false;
      // Mientras esperamos el refresh del token no debemos propagar el
      // "complete" de la suscripción actual: el reintento emitirá el suyo.
      let isRefreshing = false;
      let activeSubscription: { unsubscribe: () => void } | null = null;

      const runWithRefresh = async () => {
        try {
          const newToken = await refreshAuthToken();
          if (!newToken) return false;
          operation.setContext(({ headers = {} }: any) => ({
            headers: {
              ...headers,
              Authorization: `Bearer ${newToken}`,
              "x-firebase-token": newToken,
            },
          }));
          return true;
        } catch (refreshError) {
          console.warn(
            "🔁 Token refresh on 401 failed, propagating error:",
            refreshError,
          );
          return false;
        }
      };

      const subscribe = () => {
        activeSubscription = forward(operation).subscribe({
          // Los callbacks NO pueden ser async: zen-observable los invoca de
          // forma síncrona e ignora la promesa, por lo que "complete" llegaría
          // al observer antes de terminar el refresh y se perdería el reintento.
          next: (result) => {
            if (!retried && hasAuthErrorInResult(result)) {
              retried = true;
              isRefreshing = true;
              runWithRefresh().then((refreshed) => {
                isRefreshing = false;
                if (refreshed) {
                  activeSubscription?.unsubscribe();
                  subscribe();
                } else {
                  // El refresh falló: dejar pasar el error original al
                  // errorLink, que se encargará del logout.
                  observer.next(result);
                  observer.complete();
                }
              });
              return;
            }
            observer.next(result);
          },
          error: (networkError) => {
            const status =
              (networkError as any)?.statusCode ??
              (networkError as any)?.networkError?.statusCode;
            if (!retried && (status === 401 || status === 403)) {
              retried = true;
              isRefreshing = true;
              runWithRefresh().then((refreshed) => {
                isRefreshing = false;
                if (refreshed) {
                  subscribe();
                } else {
                  observer.error(networkError);
                }
              });
              return;
            }
            observer.error(networkError);
          },
          complete: () => {
            if (!isRefreshing) {
              observer.complete();
            }
          },
        });
      };

      subscribe();

      return () => activeSubscription?.unsubscribe();
    });
  });

  const errorLink = onError(({ graphQLErrors, networkError, response }) => {
    // Si ya estamos manejando un error, ignorar los siguientes
    if (isHandlingError) {
      return;
    }

    let shouldLogout = false;
    let errorMsg = "Error de autenticación";
    let isCorsError = false;

    // Detectar errores de CORS o de red
    if (networkError) {
      const errorString = networkError.toString().toLowerCase();
      const networkErrorMsg =
        (networkError as any).message?.toLowerCase() || "";

      // Detectar CORS o errores de red
      if (
        errorString.includes("cors") ||
        errorString.includes("failed to fetch") ||
        errorString.includes("networkerror") ||
        networkErrorMsg.includes("cors") ||
        networkErrorMsg.includes("failed to fetch") ||
        networkErrorMsg.includes("networkerror") ||
        (networkError as any).name === "TypeError"
      ) {
        isCorsError = true;
        shouldLogout = true;
        errorMsg =
          "No se puede conectar con el servidor. Verifica tu conexión.";
        console.error("❌ Error de CORS/Red en GraphQL:", networkError);
      }

      // Detectar errores de autenticación por código de estado
      const statusCode = (networkError as any).statusCode;
      if (statusCode === 401 || statusCode === 403) {
        shouldLogout = true;
        errorMsg = "No autorizado. Por favor, inicia sesión nuevamente.";
        console.error("❌ Error de red con código:", statusCode, networkError);
      }
    }

    if (graphQLErrors && !isCorsError) {
      for (let err of graphQLErrors) {
        // Detectar diferentes formatos de error de autenticación
        const isAuthError =
          err.message === "Token has expired" ||
          err.extensions?.code === "UNAUTHENTICATED" ||
          err.extensions?.status === "UNAUTHORIZED" ||
          (err as any).status === "UNAUTHORIZED" ||
          err.message?.includes("UNAUTHORIZED") ||
          JSON.stringify(err).includes("UNAUTHORIZED");

        if (isAuthError) {
          shouldLogout = true;
          errorMsg = err.message || "Tu sesión ha expirado";
          console.error("❌ Error de autenticación en GraphQL:", err);
        }
      }
    }

    // También verificar si la respuesta completa indica error de autenticación
    if (response?.data === null && response?.errors && !isCorsError) {
      const hasAuthError = response.errors.some((error) => {
        return (
          error.message === "Token has expired" ||
          (error as any).status === "UNAUTHORIZED" ||
          error.extensions?.code === "UNAUTHENTICATED" ||
          JSON.stringify(error).includes("UNAUTHORIZED")
        );
      });

      if (hasAuthError) {
        shouldLogout = true;
        errorMsg = "Tu sesión ha expirado";
        console.error(
          "❌ Error de autenticación en respuesta:",
          response.errors,
        );
      }
    }

    // Si se detectó un error de autenticación o CORS, hacer logout y redirigir
    if (shouldLogout) {
      // Marcar que estamos manejando un error
      isHandlingError = true;

      // Limpiar timeout anterior si existe
      if (errorTimeout) {
        clearTimeout(errorTimeout);
      }

      // Mostrar toast de error (solo una vez)
      addToast({
        title: isCorsError ? "Error de conexión" : "Error de autenticación",
        description: errorMsg,
        color: "danger",
        variant: "flat",
        timeout: 4000,
        classNames: {
          base: "bg-light-fbYellow3 border-none",
          closeButton: "text-light-neutral2",
          title: "text-light-neutral1",
          description: "text-light-neutral4",
          icon: "text-light-fbYellow2",
        },
      });

      // Hacer logout
      if (typeof window !== "undefined") {
        localStorage.removeItem("authToken");
        localStorage.removeItem("tokenExpiration");
        localStorage.removeItem("userRole");
        localStorage.removeItem("recentLogin");
      }

      // Llamar al callback de token expirado
      onTokenExpired();

      // Resetear el flag después de 2 segundos para permitir futuros errores
      errorTimeout = setTimeout(() => {
        isHandlingError = false;
        errorTimeout = null;
      }, 2000);
    }
  });

  // Crear el authLink que inyecta el token actual
  const authLink = setContext((_, { headers }) => {
    // Obtenemos el token actual del localStorage cada vez que se hace una solicitud
    const currentToken =
      typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

    return {
      headers: {
        ...headers,
        Authorization: currentToken ? `Bearer ${currentToken}` : "",
        "x-firebase-token": currentToken || "",
      },
    };
  });

  return new ApolloClient({
    ssrMode: typeof window === "undefined",
    // En modo demo el único link es el mock: nunca emite 401 ni errores de
    // red, así que tokenRefreshLink/errorLink (logout) quedan fuera de la
    // cadena. Orden real (de abajo hacia arriba): httpLink → tokenRefreshLink
    // (intenta refresh+retry) → errorLink (logout solo si el refresh falló) → authLink
    link: DEMO_MODE
      ? createMockLink()
      : ApolloLink.from([authLink, errorLink, tokenRefreshLink, httpLink]),
    cache: new InMemoryCache().restore(initialState || {}),
    // Con mocks no hay refetchQueries del backend: cache-and-network hace que
    // las listas se refresquen al volver a montarse tras una mutation.
    defaultOptions: DEMO_MODE
      ? { watchQuery: { fetchPolicy: "cache-and-network" } }
      : undefined,
  });
}

export { useQuery, useMutation, useLazyQuery };
