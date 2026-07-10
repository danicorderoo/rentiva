/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId } from "../db";
import type { MockHandler } from "../registry";

// El obligado solidario también se refleja en el prospecto de la operación.

function attachObligado(db: any, data: Record<string, any>, moral: boolean) {
  const obligado = {
    _id: demoId("obligado"),
    missingFields: [],
    obligadoSolidarioType: moral ? "MORAL" : "FISIC",
    isCompletedInformation: true,
    obligadoSolidario: {
      __typename: moral ? "MoralProspect" : "FisicProspect",
      _id: demoId("obligado-person"),
      ...data,
    },
  };

  const prospectId = data.prospectId ?? data.idProspect;
  const entry =
    db.prospects.find(
      (prospect: any) =>
        prospect._id === prospectId ||
        prospect.prospect?._id === prospectId,
    ) ?? db.prospects[0];
  if (entry) {
    entry.obligadosSolidarios = [
      ...(entry.obligadosSolidarios ?? []),
      obligado,
    ];
  }

  db.obligados.unshift(obligado);
  return obligado.obligadoSolidario;
}

export const obligadoHandlers: Record<string, MockHandler> = {
  AddFisicObligadoSolidario: (vars, { db }) =>
    attachObligado(db, vars.data ?? {}, false),
  AddPublicFisicObligadoSolidario: (vars, { db }) =>
    attachObligado(db, vars.data ?? {}, false),
  AddMoralObligadoSolidario: (vars, { db }) =>
    attachObligado(db, vars.data ?? {}, true),
  AddPublicMoralObligadoSolidario: (vars, { db }) =>
    attachObligado(db, vars.data ?? {}, true),

  UpdateFisicObligadoSolidario: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.obligadoSolidarioId ?? data.id ?? data._id;
    const obligado = db.obligados.find(
      (item: any) =>
        item._id === id || item.obligadoSolidario?._id === id,
    );
    if (obligado) Object.assign(obligado.obligadoSolidario, data);
    return { success: true, message: "Obligado actualizado (demo)" };
  },

  UpdateMoralObligadoSolidario: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.obligadoSolidarioId ?? data.id ?? data._id;
    const obligado = db.obligados.find(
      (item: any) =>
        item._id === id || item.obligadoSolidario?._id === id,
    );
    if (obligado) Object.assign(obligado.obligadoSolidario, data);
    return { success: true, message: "Obligado actualizado (demo)" };
  },

  DeleteObligadoSolidario: (vars, { db }) => {
    const id = vars.deleteObligadoSolidarioId;
    for (const prospect of db.prospects) {
      prospect.obligadosSolidarios = (
        prospect.obligadosSolidarios ?? []
      ).filter((item: any) => item._id !== id);
    }
    const index = db.obligados.findIndex((item: any) => item._id === id);
    if (index >= 0) db.obligados.splice(index, 1);
    return { success: true, message: "Obligado eliminado (demo)" };
  },
};
