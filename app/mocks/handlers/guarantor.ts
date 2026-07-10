/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId } from "../db";
import type { MockHandler } from "../registry";

// El fiador se cuelga del prospecto de la operación para que GetProspects
// lo devuelva al reabrir el detalle.

function attachGuarantor(
  db: any,
  data: Record<string, any>,
  moral: boolean,
) {
  const guarantor = {
    _id: demoId("guarantor"),
    missingFields: [],
    prospectGuarantorType: moral ? "MORAL" : "FISIC",
    isCompletedInformation: true,
    prospectGuarantor: {
      __typename: moral ? "MoralProspect" : "FisicGuarantor",
      _id: demoId("guarantor-person"),
      ...data,
    },
    propiedad: null,
  };

  const prospectId = data.prospectId ?? data.idProspect;
  const entry =
    db.prospects.find(
      (prospect: any) =>
        prospect._id === prospectId ||
        prospect.prospect?._id === prospectId,
    ) ?? db.prospects[0];
  if (entry) entry.guarantor = guarantor;

  db.guarantors.unshift(guarantor);
  return guarantor.prospectGuarantor;
}

export const guarantorHandlers: Record<string, MockHandler> = {
  AddFisicGuarantor: (vars, { db }) =>
    attachGuarantor(db, vars.data ?? {}, false),
  AddPublicFisicGuarantor: (vars, { db }) =>
    attachGuarantor(db, vars.data ?? {}, false),
  AddMoralGuarantor: (vars, { db }) =>
    attachGuarantor(db, vars.data ?? {}, true),
  AddPublicMoralGuarantor: (vars, { db }) =>
    attachGuarantor(db, vars.data ?? {}, true),

  UpdateGuarantor: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.guarantorId ?? data.id ?? data._id;
    const guarantor = db.guarantors.find(
      (item: any) =>
        item._id === id || item.prospectGuarantor?._id === id,
    );
    if (guarantor) Object.assign(guarantor.prospectGuarantor, data);
    return { success: true, message: "Fiador actualizado (demo)" };
  },

  DeleteGuarantor: (vars, { db }) => {
    const entry = db.prospects.find(
      (prospect: any) =>
        prospect._id === vars.idProspect ||
        prospect.prospect?._id === vars.idProspect,
    );
    if (entry) entry.guarantor = null;
    return { success: true, message: "Fiador eliminado (demo)" };
  },
};
