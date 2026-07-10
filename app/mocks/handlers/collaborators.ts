/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import type { MockHandler } from "../registry";

export const collaboratorHandlers: Record<string, MockHandler> = {
  GetCollaborators: (vars, { db }) => {
    const input = vars.input ?? {};
    let collaborators = db.collaborators;
    if (input.search) {
      const term = String(input.search).toLowerCase();
      collaborators = collaborators.filter((item: any) =>
        `${item.name} ${item.surename} ${item.email}`
          .toLowerCase()
          .includes(term),
      );
    }
    const page = input.page ?? 1;
    const limit = input.limit ?? input.numberOfRows ?? 10;
    const start = (page - 1) * limit;
    return {
      collaborators: collaborators.slice(start, start + limit),
      totalPages: Math.max(1, Math.ceil(collaborators.length / limit)),
      gerentesCount: db.collaborators.filter(
        (item: any) => item.rol === "MANAGER",
      ).length,
      asesoresCount: db.collaborators.filter(
        (item: any) => item.rol === "ADVISER",
      ).length,
    };
  },

  CreateCollaboratorByAdmin: (vars, { db }) => {
    const data = vars.data ?? {};
    const collaborator = {
      _id: demoId("collab"),
      name: data.name ?? "Colaborador",
      surename: data.surename ?? "Demo",
      email: data.email ?? "colaborador@rentiva.mx",
      phone: data.phone ?? null,
      photo: "/images/avatar.webp",
      status: "PENDING",
      rol: data.rol ?? "ADVISER",
      adviser: null,
      clients: [],
      createdAt: nowISO(),
    };
    db.collaborators.unshift(collaborator);
    return collaborator;
  },

  UpdateCollaborator: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.collaboratorId ?? data.id ?? data._id;
    const collaborator = db.collaborators.find(
      (item: any) => item._id === id,
    );
    if (!collaborator) return null;
    Object.assign(collaborator, data);
    return collaborator;
  },

  UpdateLogInCollaborator: () => ({
    success: true,
    message: "Colaborador actualizado (demo)",
  }),

  AddCollaboratorToClient: (vars, { db }) => {
    const client = db.clients.find((item: any) => item.id === vars.id);
    const collaborator = db.collaborators.find(
      (item: any) => item._id === vars.collaboratorId,
    );
    if (client && collaborator) {
      client.collaborators = [...(client.collaborators ?? []), collaborator];
    }
    return client ?? null;
  },

  RemoveCollaboratorFromClient: (vars, { db }) => {
    const client = db.clients.find((item: any) => item.id === vars.clientId);
    if (client) {
      client.collaborators = (client.collaborators ?? []).filter(
        (item: any) => item._id !== vars.collaboratorId,
      );
    }
    return client ?? null;
  },

  ChangeCollaboratorToClient: (vars, { db }) => {
    const client = db.clients.find(
      (item: any) => item.id === (vars.clientId ?? vars.id),
    );
    return client ?? null;
  },

  AssignAdviser: (vars, { db }) => {
    const data = vars.data ?? {};
    const collaborator = db.collaborators.find(
      (item: any) => item._id === (data.collaboratorId ?? data.id),
    );
    const adviser = db.collaborators.find(
      (item: any) => item._id === data.adviserId,
    );
    if (collaborator) {
      collaborator.adviser = adviser ?? null;
    }
    return collaborator ?? null;
  },
};
