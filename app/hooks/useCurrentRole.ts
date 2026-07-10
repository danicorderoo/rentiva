import { useEffect, useRef } from "react";
import { useLoginStore, TypeRole, TypeWorkspace } from "~/store/loginStore";
import { useClient } from "./useClient";
import { useWorkspace } from "./useWorkspace";

export const useCurrentRole = () => {
  const { getCurrentLoginUser } = useClient();
  const { getWorkspace } = useWorkspace();
  const { role, setRole, user, setUser, isAuthenticated } = useLoginStore();
  const { data: userDataResponse, loading, refetch } = getCurrentLoginUser;
  const {
    data: workspaceDataResponse,
    loading: loadingWorkspace,
    refetch: refetchWorkspace,
  } = getWorkspace;
  const lastUserIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && !userDataResponse && !workspaceDataResponse) {
      // Hacer refetch inmediatamente si no hay datos del usuario
      refetch();
      refetchWorkspace();
    }
  }, [
    isAuthenticated,
    refetch,
    refetchWorkspace,
    workspaceDataResponse,
    userDataResponse,
  ]);

  useEffect(() => {
    if (!isAuthenticated) return;
    if (!workspaceDataResponse?.getWorkspace) return;

    if (userDataResponse?.getCurrentLoginUser) {
      try {
        const backendUser = userDataResponse.getCurrentLoginUser;
        const backendRole = backendUser.rol as TypeRole;
        const currentUserId = backendUser._id;
        const workspaceRole = workspaceDataResponse.getWorkspace.workspaceRol;

        const userChanged =
          lastUserIdRef.current !== null &&
          lastUserIdRef.current !== currentUserId;

        // Si cambió el usuario, forzar refetch del workspace para obtener datos frescos
        if (userChanged) {
          refetchWorkspace();
        }

        lastUserIdRef.current = currentUserId;

        // Determinar el rol final basado en workspaceRole
        let finalRole = backendRole;

        if (workspaceRole === TypeWorkspace.REALSTATE) {
          // Para REALSTATE, asignar owner, adviser o manager
          if (
            backendRole === TypeRole.OWNER ||
            backendRole === TypeRole.ADVISER ||
            backendRole === TypeRole.MANAGER
          ) {
            finalRole = backendRole;
          } else {
            // Si el rol del backend no es válido para REALSTATE, asignar un rol por defecto
            finalRole = TypeRole.ADVISER;
          }
        } else if (
          workspaceRole === TypeWorkspace.INDEPENDENT_OWNER ||
          TypeWorkspace.INDEPENDENT_ADVISER
        ) {
          // Para INDEPENDENT_OWNER, asignar el rol correspondiente
          finalRole = TypeRole.INDEPENDENT;
        }

        // Si el usuario cambió, limpiar el rol anterior del localStorage
        if (userChanged && typeof window !== "undefined") {
          localStorage.removeItem("userRole");
        }

        // Siempre actualizar el rol si viene del backend, considerando el workspaceRole
        // Forzar actualización si cambió el usuario o si el rol actual es diferente al calculado
        if (finalRole && (userChanged || role !== finalRole)) {
          setRole(finalRole);
        }

        if (!user || user.id !== currentUserId || userChanged) {
          setUser({
            id: currentUserId,
            uid: backendUser.uid,
            name: backendUser.name,
            email: backendUser.email,
            phone: backendUser.phone,
            rol: finalRole,
            avatar: backendUser.photo || "",
            status: "active",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            deletedAt: null,
            company: "Rentiva",
            authorization: true,
            emailVerified: true,
          });
        }
      } catch (error) {
        // Ignorar errores de sincronización
        console.error("❌ Error de sincronización:", error);
      }
    }
  }, [
    userDataResponse,
    workspaceDataResponse,
    setRole,
    user,
    setUser,
    isAuthenticated,
  ]);

  useEffect(() => {
    if (!isAuthenticated) {
      lastUserIdRef.current = null;
      // Limpiar localStorage cuando se cierra sesión
      if (typeof window !== "undefined") {
        localStorage.removeItem("userRole");
      }
    } else {
      // Cuando se autentica un nuevo usuario, forzar refetch de workspace
      if (lastUserIdRef.current === null) {
        refetch();
        refetchWorkspace();
      }
    }
  }, [isAuthenticated, refetch, refetchWorkspace]);

  // Efecto adicional para forzar refetch si el usuario está autenticado pero no hay datos
  useEffect(() => {
    if (isAuthenticated && !loading && !userDataResponse) {
      const timer = setTimeout(() => {
        refetch();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, loading, userDataResponse, refetch]);

  // Con localStorage, podemos ser menos estrictos en el loading
  // Solo necesitamos esperar a que lleguen los datos del backend para sincronizar
  const backendUser = userDataResponse?.getCurrentLoginUser;
  const isLoadingRole = loading || (isAuthenticated && !backendUser);

  return {
    role,
    isLoading: isLoadingRole,
    user: backendUser,
    setRole,
  };
};
