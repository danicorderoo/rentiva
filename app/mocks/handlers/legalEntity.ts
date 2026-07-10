/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import type { MockHandler } from "../registry";

export const legalEntityHandlers: Record<string, MockHandler> = {
  GetLegalEntities: (vars, { db }) => {
    const input = vars.input ?? {};
    let entities = db.legalEntities;
    if (input.search) {
      const term = String(input.search).toLowerCase();
      entities = entities.filter((entity: any) =>
        `${entity.name} ${entity.email}`.toLowerCase().includes(term),
      );
    }
    const page = input.page ?? 1;
    const limit = input.numberOfRows ?? input.limit ?? 10;
    const start = (page - 1) * limit;
    return {
      numberOfLegalEntities: entities.length,
      numberOfPages: Math.max(1, Math.ceil(entities.length / limit)),
      legalEntities: entities.slice(start, start + limit),
    };
  },

  GetLegalEntity: (vars, { db }) =>
    db.legalEntities.find(
      (entity: any) => entity._id === vars.getLegalEntityId,
    ) ?? null,

  SearchLegalEntity: (vars, { db }) => {
    const term = String(vars.query ?? "").toLowerCase();
    const matches = db.legalEntities.filter((entity: any) =>
      `${entity.name} ${entity.email}`.toLowerCase().includes(term),
    );
    return {
      legalEntity: matches,
      id: matches[0]?._id ?? null,
      message: matches.length ? "OK" : "Sin resultados",
    };
  },

  CreateLegalEntity: (vars, { db }) => {
    const data = vars.data ?? {};
    const entity = {
      _id: demoId("legal"),
      status: "ACTIVE",
      collaborators: [],
      numberOfProperties: 0,
      properties: [],
      createdAt: nowISO(),
      updatedAt: nowISO(),
      ...data,
    };
    db.legalEntities.unshift(entity);
    return entity;
  },

  UpdateLegalEntity: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.id ?? data._id ?? data.legalEntityId;
    const entity = db.legalEntities.find((item: any) => item._id === id);
    if (!entity) return null;
    Object.assign(entity, data, { updatedAt: nowISO() });
    return entity;
  },

  DeleteLegalEntity: (vars, { db }) => {
    const index = db.legalEntities.findIndex(
      (item: any) => item._id === vars.id,
    );
    if (index >= 0) db.legalEntities.splice(index, 1);
    return { success: true, message: "Empresa eliminada (demo)" };
  },

  ChangeStatusLegalEntity: (vars, { db }) => {
    const entity = db.legalEntities.find(
      (item: any) => item._id === vars.idClient,
    );
    if (entity) entity.status = vars.status;
    return entity ?? null;
  },

  AddCollaboratorToLegalEntity: (vars, { db }) => {
    const entity = db.legalEntities.find((item: any) => item._id === vars.id);
    const collaborator = db.collaborators.find(
      (item: any) => item._id === vars.collaboratorId,
    );
    if (entity && collaborator) {
      entity.collaborators = [...(entity.collaborators ?? []), collaborator];
    }
    return entity ?? null;
  },

  RemoveCollaboratorFromLegalEntity: (vars, { db }) => {
    const entity = db.legalEntities.find(
      (item: any) => item._id === (vars.legalEntityId ?? vars.id),
    );
    if (entity) {
      entity.collaborators = (entity.collaborators ?? []).filter(
        (item: any) => item._id !== vars.collaboratorId,
      );
    }
    return entity ?? null;
  },

  ChangeCollaboratorToLegalEntity: (vars, { db }) =>
    db.legalEntities.find(
      (item: any) => item._id === (vars.legalEntityId ?? vars.id),
    ) ?? null,
};
