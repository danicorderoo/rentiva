/* eslint-disable @typescript-eslint/no-explicit-any */
import { nowISO } from "../db";
import { demoWorkspaceForRole } from "../seeds";
import type { MockHandler } from "../registry";

export const workspaceHandlers: Record<string, MockHandler> = {
  // Contrato de useCurrentRole (ver seeds/demoWorkspaceForRole): para ADMIN y
  // EXECUTIVE devuelve null y así el rol elegido persiste sin ser re-derivado.
  GetWorkspace: (_vars, { db }) => demoWorkspaceForRole(db.currentRole),

  FindWorkspace: (vars, { db }) => {
    const workspace = demoWorkspaceForRole(db.currentRole);
    if (!workspace) return [];
    const query = (vars.query ?? "").toLowerCase();
    return workspace.name.toLowerCase().includes(query) ? [workspace] : [];
  },

  CreateWorkspace: (vars) => ({
    ...(vars.data ?? {}),
    _id: "demo-workspace-1",
    createdAt: nowISO(),
  }),

  UpdateWorkspace: (vars, { db }) => {
    const workspace = demoWorkspaceForRole(db.currentRole);
    return workspace ? { ...workspace, ...(vars.data ?? {}) } : null;
  },
};
