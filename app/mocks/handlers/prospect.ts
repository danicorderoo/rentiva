/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import type { MockHandler } from "../registry";

// Objetivo del demo: lo capturado (en el wizard o en el formulario público)
// debe verse reflejado al abrir la operación.

function latestOpenTransaction(db: any) {
  return (
    db.transactions.find((tx: any) =>
      ["NEW", "DATA", "RESEARCH"].includes(tx.status),
    ) ?? db.transactions[0]
  );
}

function buildProspect(
  data: Record<string, any>,
  db: any,
  options: { moral?: boolean; transactionId?: string | null },
) {
  const personId = demoId("prospect-person");
  const targetTx =
    options.transactionId && options.transactionId !== "public-form"
      ? db.transactions.find(
          (tx: any) => tx.id === options.transactionId,
        )
      : latestOpenTransaction(db);

  const prospect = {
    _id: demoId("prospect"),
    transaction: targetTx?.id ?? null,
    editable: true,
    prospectType: options.moral ? "MORAL" : "FISIC",
    missingFields: [],
    isCompletedInformation: true,
    operationState: "IN_PROGRESS",
    prospect: {
      __typename: options.moral ? "MoralProspect" : "FisicProspect",
      _id: personId,
      ...data,
    },
    guarantor: null,
    obligadosSolidarios: [],
    createdAt: nowISO(),
  };
  db.prospects.unshift(prospect);
  return prospect;
}

export const prospectHandlers: Record<string, MockHandler> = {
  GetProspects: (vars, { db }) => {
    if (!vars.transactionId) return db.prospects;
    return db.prospects.filter(
      (prospect: any) => prospect.transaction === vars.transactionId,
    );
  },

  CreateFisicProspect: (vars, { db }) => {
    const data = vars.data ?? {};
    const prospect = buildProspect(data, db, {
      transactionId: data.transactionId,
    });
    return prospect.prospect;
  },

  CreatePublicFisicProspect: (vars, { db }) => {
    const data = vars.data ?? {};
    const prospect = buildProspect(data, db, {
      transactionId: data.transactionId,
    });
    return prospect.prospect;
  },

  CreateMoralProspect: (vars, { db }) => {
    const data = vars.data ?? {};
    const prospect = buildProspect(data, db, {
      moral: true,
      transactionId: data.transactionId,
    });
    return prospect.prospect;
  },

  CreatePublicMoralProspect: (vars, { db }) => {
    const data = vars.data ?? {};
    const prospect = buildProspect(data, db, {
      moral: true,
      transactionId: data.transactionId,
    });
    return prospect.prospect;
  },

  UpdateProspect: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.prospectId ?? data.id ?? data._id;
    const entry = db.prospects.find(
      (prospect: any) =>
        prospect._id === id || prospect.prospect?._id === id,
    );
    if (entry) {
      Object.assign(entry.prospect, data);
    }
    return { message: "Prospecto actualizado (demo)", success: true };
  },

  UpdateMoralProspect: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.prospectId ?? data.id ?? data._id;
    const entry = db.prospects.find(
      (prospect: any) =>
        prospect._id === id || prospect.prospect?._id === id,
    );
    if (entry) {
      Object.assign(entry.prospect, data);
    }
    return { message: "Prospecto actualizado (demo)", success: true };
  },

  DeleteProspect: (vars, { db }) => {
    const index = db.prospects.findIndex(
      (prospect: any) =>
        prospect._id === vars.prospectId ||
        prospect.prospect?._id === vars.prospectId,
    );
    if (index >= 0) db.prospects.splice(index, 1);
    return { success: true, message: "Prospecto eliminado (demo)" };
  },
};
