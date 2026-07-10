/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import type { MockHandler } from "../registry";

function createProperty(db: any, data: Record<string, any>) {
  const id = demoId("property");
  const property = {
    id,
    _id: id,
    availability: "AVAILABLE",
    isInTransaction: false,
    rol: null,
    serviceProofFile: "/images/demo-document.svg",
    createdAt: nowISO(),
    updatedAt: nowISO(),
    ...data,
  };
  db.properties.unshift(property);

  // Reflejar en el cliente propietario si aplica.
  const owner = db.clients.find((client: any) => client.id === data.owner);
  if (owner) {
    owner.properties = [...(owner.properties ?? []), property];
    owner.numberOfProperties = (owner.numberOfProperties ?? 0) + 1;
  }
  return property;
}

export const propertyHandlers: Record<string, MockHandler> = {
  GetOwnerRentalProperties: (vars, { db }) =>
    db.properties.filter(
      (property: any) => property.owner === vars.ownerId,
    ),

  GetOwnerGuaranteedProperties: (vars, { db }) =>
    db.properties.filter(
      (property: any) =>
        property.owner === vars.ownerId && property.guaranteed,
    ),

  GetRentalPropertyById: (vars, { db }) =>
    db.properties.find((property: any) => property.id === vars.propertyId) ??
    null,

  GetGuaranteedPropertyById: (vars, { db }) =>
    db.properties.find((property: any) => property.id === vars.propertyId) ??
    null,

  CreateProperty: (vars, { db }) => createProperty(db, vars.data ?? {}),
  CreateBasicProperty: (vars, { db }) => createProperty(db, vars.data ?? {}),
  CreateRentalProperty: (vars, { db }) => createProperty(db, vars.data ?? {}),
  CreateGuaranteedProperty: (vars, { db }) =>
    createProperty(db, { ...(vars.data ?? {}), guaranteed: true }),

  UpdateProperty: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.propertyId ?? data.id ?? data._id;
    const property = db.properties.find((item: any) => item.id === id);
    if (!property) return null;
    Object.assign(property, data, { updatedAt: nowISO() });
    return property;
  },

  DeletePropertyById: (vars, { db }) => {
    const index = db.properties.findIndex(
      (item: any) => item.id === vars.propertyId,
    );
    if (index >= 0) db.properties.splice(index, 1);
    const owner = db.clients.find(
      (client: any) => client.id === vars.ownerId,
    );
    if (owner) {
      owner.properties = (owner.properties ?? []).filter(
        (item: any) => item.id !== vars.propertyId,
      );
      owner.numberOfProperties = Math.max(
        0,
        (owner.numberOfProperties ?? 1) - 1,
      );
    }
    return { success: true, message: "Propiedad eliminada (demo)" };
  },
};
