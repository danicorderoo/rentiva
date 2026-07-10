/* eslint-disable @typescript-eslint/no-explicit-any */
import { demoId, nowISO } from "../db";
import { RGP_PRODUCTS } from "../seeds/cotizaciones";
import type { MockHandler } from "../registry";

function filterCotizaciones(cotizaciones: any[], data: any): any[] {
  let result = cotizaciones;
  if (data?.status) {
    result = result.filter((cot) => cot.status === data.status);
  }
  if (data?.search) {
    const term = String(data.search).toLowerCase();
    result = result.filter((cot) =>
      `${cot.name} ${cot.ownerEmail} ${cot.propietario?.name ?? ""}`
        .toLowerCase()
        .includes(term),
    );
  }
  return result;
}

export const cotizacionHandlers: Record<string, MockHandler> = {
  GetProducts: () => RGP_PRODUCTS,
  GetRgpProducts: () => RGP_PRODUCTS,

  // Variante paginada: { total, cotizaciones }
  GetCotizacionesByWorkspaceId: (vars, { db }) => {
    const data = vars.data ?? {};
    const filtered = filterCotizaciones(db.cotizaciones, data);
    const page = data.page ?? 1;
    const perPage = data.perPage ?? data.limit ?? 10;
    const start = (page - 1) * perPage;
    return {
      total: filtered.length,
      cotizaciones: filtered.slice(start, start + perPage),
    };
  },

  // Variante lista simple
  GetCotizacionesByWorkspace: (vars, { db }) =>
    filterCotizaciones(db.cotizaciones, vars.data ?? {}),

  CreateCotizacion: (vars, { db }) => {
    const data = vars.data ?? {};
    const coverage =
      RGP_PRODUCTS.find((product) => product.id === data.coverage) ??
      RGP_PRODUCTS[0];
    const owner = data.propietario
      ? db.clients.find((client: any) => client.id === data.propietario)
      : null;

    const cotizacion = {
      _id: demoId("cot"),
      name: data.name || "Cotización sin nombre",
      ownerEmail: data.ownerEmail ?? owner?.email ?? null,
      rentalAmount: data.rentalAmount ?? 0,
      amount: data.amount ?? 0,
      coverage,
      status: data.status ?? "ACTIVE",
      typeUser: data.typeUser ?? "CLIENT",
      isRenewal: Boolean(data.isRenewal),
      propertyType: data.propertyType ?? "HOUSE",
      reason: null,
      propietario: owner
        ? {
            __typename: "UserCotizacion",
            _id: owner.id,
            name: owner.name,
            surename: owner.surename,
            email: owner.email,
            phone: owner.phone,
          }
        : null,
      user: owner
        ? {
            _id: owner.id,
            name: `${owner.name} ${owner.surename}`,
            email: owner.email,
            phone: owner.phone,
          }
        : null,
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    db.cotizaciones.unshift(cotizacion);
    return cotizacion;
  },

  UpdateCotizacion: (vars, { db }) => {
    const data = vars.data ?? {};
    const id = data.id ?? data._id ?? data.cotizacionId;
    const cotizacion = db.cotizaciones.find((cot: any) => cot._id === id);
    if (!cotizacion) return null;
    Object.assign(cotizacion, data, { updatedAt: nowISO() });
    return cotizacion;
  },

  ArchiveCotizacion: (vars, { db }) => {
    const input = vars.input ?? {};
    const id = input.cotizacionId ?? input.id ?? input._id;
    const cotizacion = db.cotizaciones.find((cot: any) => cot._id === id);
    if (cotizacion) {
      cotizacion.status = "ARCHIVED";
      cotizacion.reason = {
        archivedAt: nowISO(),
        note: input.note ?? null,
        reason: input.reason ?? "OTRO",
      };
    }
    return cotizacion ?? null;
  },

  ChangeStatusCotizacion: (vars, { db }) => {
    const id = vars.id ?? vars.cotizacionId ?? vars.input?.id;
    const status = vars.status ?? vars.input?.status;
    const cotizacion = db.cotizaciones.find((cot: any) => cot._id === id);
    if (cotizacion && status) {
      cotizacion.status = status;
      if (status !== "ARCHIVED") cotizacion.reason = null;
    }
    return cotizacion ?? null;
  },

  DeleteCotizacion: (vars, { db }) => {
    const index = db.cotizaciones.findIndex(
      (cot: any) => cot._id === vars.deleteCotizacionId,
    );
    if (index >= 0) db.cotizaciones.splice(index, 1);
    return { success: true, message: "Cotización eliminada (demo)" };
  },

  SendReminder: () => ({
    __fullData: { sendReminder: "Recordatorio enviado (demo)" },
  }),
  SendCotizacion: () => ({
    __fullData: { sendCotizacion: "Cotización enviada (demo)" },
  }),
};
