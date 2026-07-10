/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import { demoUserForRole } from "../seeds";
import type { MockHandler } from "../registry";

export const clientHandlers: Record<string, MockHandler> = {
  // Contrato de useCurrentRole: el rol devuelto aquí + el workspaceRol de
  // GetWorkspace determinan el rol final. Se responde según el rol elegido
  // en el login demo (db.currentRole).
  GetCurrentLoginUser: (_vars, { db }) => demoUserForRole(db.currentRole),

  GetFisicClientsByWorkspaceId: (vars, { db }) => {
    const input = vars.input ?? {};
    const pageSize = input.numberOfRows ?? input.limit ?? 10;
    const page = input.page ?? 1;
    const search: string = (input.search ?? input.query ?? "").toLowerCase();

    let clients = db.clients;
    if (search) {
      clients = clients.filter((client) =>
        `${client.name} ${client.surename} ${client.email}`
          .toLowerCase()
          .includes(search),
      );
    }

    const start = (page - 1) * pageSize;
    return {
      numberOfPages: Math.max(1, Math.ceil(clients.length / pageSize)),
      numberOfClients: clients.length,
      clients: clients.slice(start, start + pageSize),
    };
  },

  GetClientById: (vars, { db }) => {
    const id = vars.getClientByIdId ?? vars.id;
    return db.clients.find((client) => client.id === id) ?? null;
  },

  Client: (vars, { db }) => {
    const query = (vars.query ?? "").toLowerCase();
    const matches = db.clients.filter((client) =>
      `${client.name} ${client.surename} ${client.email} ${client.phone}`
        .toLowerCase()
        .includes(query),
    );
    return {
      client: matches,
      id: matches[0]?.id ?? null,
      message: matches.length ? "OK" : "Sin resultados",
    };
  },

  CreateClient: (vars, { db }) => {
    const id = demoId("client");
    const client = {
      id,
      _id: id,
      clientStatus: "ACTIVE",
      numberOfProperties: 0,
      collaborators: [],
      createdAt: nowISO(),
      updatedAt: nowISO(),
      ...(vars.data ?? {}),
    };
    db.clients.unshift(client);
    return client;
  },

  UpdateClient: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.id ?? data._id;
    const client = db.clients.find((item) => item.id === id);
    if (!client) return null;
    Object.assign(client, data, { updatedAt: nowISO() });
    return client;
  },

  DeleteClientById: (vars, { db }) => {
    const index = db.clients.findIndex((client) => client.id === vars.id);
    if (index >= 0) db.clients.splice(index, 1);
    return { success: true, message: "Cliente eliminado (demo)" };
  },

  ChangeStatusClient: (vars, { db }) => {
    const client = db.clients.find((item) => item.id === vars.idClient);
    if (client) client.clientStatus = vars.status;
    return client ?? null;
  },
};
