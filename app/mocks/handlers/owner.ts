/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import type { MockHandler } from "../registry";
import {
  encodePublicFormToken,
  publicFormPath,
  validateTokenResult,
} from "./publicForms";

function createOwnerFrom(input: Record<string, any>, db: any) {
  const id = demoId("owner");
  const owner = {
    id,
    _id: id,
    name: [input.name, input.surename].filter(Boolean).join(" ") || input.legalName || "Propietario demo",
    email: input.email ?? null,
    phone: input.phone ?? null,
    status: "ACTIVE",
    createdAt: nowISO(),
    ...input,
  };
  db.owners.unshift(owner);
  return owner;
}

export const ownerHandlers: Record<string, MockHandler> = {
  GetOwners: (vars, { db }) => {
    const search = (vars.search ?? "").toLowerCase();
    if (!search) return db.owners;
    return db.owners.filter((owner: any) =>
      `${owner.name} ${owner.email}`.toLowerCase().includes(search),
    );
  },

  GetOwnerById: (vars, { db }) =>
    db.owners.find((owner: any) => owner.id === vars.id) ?? null,

  GetPublicFormUrl: (vars) => {
    const data = vars.data ?? {};
    const payload = {
      typeOfProspect: data.typeOfProspect ?? "TENANT",
      personType: data.personType ?? "FISICA",
      email: data.email ?? null,
    };
    const token = encodePublicFormToken(payload);
    const origin =
      typeof window !== "undefined" ? window.location.origin : "";
    return {
      __fullData: {
        getPublicFormUrl: `${origin}/${publicFormPath(payload)}/${token}`,
      },
    };
  },

  ValidatePublicFormToken: (vars) => validateTokenResult(vars.token ?? ""),

  SendPublicForm: () => ({
    __fullData: { sendPublicForm: "Enlace enviado (demo)" },
  }),

  CreateFisicOwner: (vars, { db }) => createOwnerFrom(vars.input ?? {}, db),
  CreatePublicFisicOwner: (vars, { db }) =>
    createOwnerFrom(vars.input ?? {}, db),
  CreateMoralOwner: (vars, { db }) => createOwnerFrom(vars.input ?? {}, db),
  CreatePublicMoralOwner: (vars, { db }) =>
    createOwnerFrom(vars.input ?? {}, db),

  UpdateOwner: (vars, { db }) => {
    const owner = db.owners.find((item: any) => item.id === vars.id);
    if (!owner) return null;
    Object.assign(owner, vars.input ?? {}, { updatedAt: nowISO() });
    return owner;
  },

  DeleteOwner: (vars, { db }) => {
    const index = db.owners.findIndex((item: any) => item.id === vars.id);
    if (index >= 0) db.owners.splice(index, 1);
    return { success: true, message: "Propietario eliminado (demo)" };
  },

  ChangeOwnerStatus: (vars, { db }) => {
    const owner = db.owners.find((item: any) => item.id === vars.id);
    if (owner) owner.status = vars.status;
    return owner ?? null;
  },
};
