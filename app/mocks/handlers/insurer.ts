/* eslint-disable @typescript-eslint/no-explicit-any */
// Flujo de la aseguradora ficticia (dominio interno "aserta"): cada mutation
// avanza el estado del caso en la demo DB para que las tarjetas de progreso
// se muevan de verdad.
import { demoId, nowISO } from "../db";
import { makeInsurerCase } from "../seeds/insurer";
import type { MockHandler } from "../registry";

function findCase(db: any, id: string | undefined) {
  return db.insurerCases.find(
    (item: any) => item._id === id || item.transaction === id,
  );
}

function markProcess(insurerCase: any, proceso: string, mensaje: string) {
  const process = (insurerCase.processes ?? []).find(
    (p: any) => p.proceso === proceso,
  );
  if (process) {
    process.codigo = "OK";
    process.mensaje = mensaje;
    process.completado = true;
    process.completedAt = nowISO();
  }
}

export const insurerHandlers: Record<string, MockHandler> = {
  GetAsertaCaseById: (vars, { db }) => findCase(db, vars.id) ?? null,

  // Formulario público de la aseguradora: siempre hay un caso demo válido.
  Prospect: (_vars, { db }) => db.insurerCases[0] ?? null,

  CreateAsertaTransaction: (vars, { db }) => {
    const data = vars.data ?? {};
    const txId = data.transactionId ?? data.clientTransactionId;
    const existing = findCase(db, txId);
    if (existing) return existing;

    const tx = db.transactions.find((t: any) => t.id === txId);
    const insurerCase = makeInsurerCase({
      n: db.insurerCases.length + 1,
      txN: 0,
      prospectEmail: data.prospectEmail ?? "prospecto@correo-demo.mx",
      rent: tx?.leaseDetails?.monthlyRent ?? 15000,
      status: "FORM_PENDING",
      buroScore: 700,
    });
    insurerCase._id = demoId("aserta");
    insurerCase.transaction = txId ?? null;
    insurerCase.clientTransactionId = txId ?? null;
    db.insurerCases.unshift(insurerCase);

    if (tx) tx.status = "ASERTA_PENDING";
    return insurerCase;
  },

  SendProspectDataToAserta: (vars, { db }) => {
    const insurerCase = findCase(db, vars.data?.asertaCaseId ?? vars.data?.transactionId);
    if (insurerCase) {
      insurerCase.prospectData = {
        ...insurerCase.prospectData,
        statusForm: "COMPLETED",
      };
      markProcess(insurerCase, "FORMULARIO", "Formulario completado");
      insurerCase.updatedAt = nowISO();
    }
    return { success: true, message: "Datos enviados (demo)" };
  },

  SendGuarantorDataToAserta: () => ({
    success: true,
    message: "Datos del fiador enviados (demo)",
  }),

  CreateAsertaOwner: () => ({
    success: true,
    message: "Propietario registrado (demo)",
  }),

  RequestRating: (vars, { db }) => {
    const insurerCase = findCase(
      db,
      vars.data?.asertaCaseId ?? vars.data?.idAsertaCase,
    );
    if (insurerCase) {
      insurerCase.status = "RATED";
      insurerCase.prospectData = {
        ...insurerCase.prospectData,
        statusBiometry: "COMPLETED",
        statusRating: "APPROVED",
      };
      markProcess(insurerCase, "RATING", "Evaluación aprobada");
      insurerCase.updatedAt = nowISO();
      return insurerCase;
    }
    return null;
  },

  AsertaCotizacion: (vars, { db }) => {
    const insurerCase = findCase(db, vars.asertaCaseId);
    if (!insurerCase) return null;
    const rent = insurerCase.rent ?? 15000;
    const primaNeta = Math.round(rent * 0.3);
    const iva = Math.round(primaNeta * 0.16);
    insurerCase.asertaCotizacion = {
      primaNeta,
      meses: 12,
      monto: primaNeta + iva,
      iva,
      primaTotal: primaNeta + iva,
      sumaAsegurada: rent * 12,
      tarifa: 0.3,
      coberturas: "Rentas caídas, defensa jurídica y daños",
    };
    insurerCase.status = "QUOTED";
    insurerCase.updatedAt = nowISO();
    return insurerCase;
  },

  AsertaQrProcess: (vars, { db }) => {
    const insurerCase = findCase(db, vars.data?.asertaCaseId);
    return {
      success: true,
      message: "QR generado (demo)",
      qr: "/images/demo-document.svg",
      url:
        typeof window !== "undefined"
          ? `${window.location.origin}/public/aserta-form/${insurerCase?._id ?? "demo-aserta-1"}`
          : null,
    };
  },

  AsertaEmission: (vars, { db }) => {
    const insurerCase = findCase(db, vars.idAsertaCase);
    if (insurerCase) {
      insurerCase.status = "EMITTED";
      markProcess(insurerCase, "EMISION", "Póliza emitida");
      insurerCase.updatedAt = nowISO();
      const tx = db.transactions.find(
        (t: any) => t.id === insurerCase.transaction,
      );
      if (tx) {
        tx.certificadoCobertura = "/images/demo-document.svg";
        tx.updatedAt = nowISO();
      }
    }
    return { success: true, message: "Póliza emitida (demo)" };
  },

  AsertaFacturacion: () => ({
    success: true,
    message: "Factura generada (demo)",
  }),

  SendAsertaPaymentLinkByEmail: () => ({
    success: true,
    message: "Link de pago enviado (demo)",
  }),

  SendAsertaEmailToGuarantor: () => ({
    success: true,
    message: "Correo enviado al fiador (demo)",
  }),
};
