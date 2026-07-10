// app/hooks/useUserRole.ts
import { useMemo } from "react";
import { TypeRole, TypeWorkspace } from "~/store/loginStore";
import { useLoginStore } from "~/store/loginStore";

export function useUserRole() {
  const user = useLoginStore((s) => s.user);
  const role = useLoginStore((s) => s.role);

  return useMemo<TypeRole>(() => {
    // Priorizar el rol del usuario si existe
    if (user?.rol) {
      return user.rol;
    }

    // Si hay workspace, usar la lógica del workspace
    if (user?.workspace) {
      const { workspaceRol } = user.workspace;

      if (workspaceRol === TypeWorkspace.REALSTATE) {
        return (user.rol as TypeRole) || role;
      }

      if (
        workspaceRol === TypeWorkspace.INDEPENDENT_ADVISER ||
        workspaceRol === TypeWorkspace.INDEPENDENT_OWNER
      ) {
        return TypeRole.INDEPENDENT;
      }
    }

    // Fallback al rol del store
    return role;
  }, [user?.workspace?.workspaceRol, user?.rol, role]);
}
