/* eslint-disable @typescript-eslint/no-explicit-any */
// Casos de la aseguradora ficticia ("Fidenza Fianzas" en la UI; el código
// conserva el nombre interno original del dominio, aserta).
import { DEMO_WORKSPACE_ID } from "./index";

interface SeedCaseOptions {
  n: number;
  txN: number;
  prospectEmail: string;
  rent: number;
  status: string;
  buroScore: number;
  withCotizacion?: boolean;
  emitted?: boolean;
}

export function makeInsurerCase(opts: SeedCaseOptions): any {
  const primaNeta = Math.round(opts.rent * 0.3);
  const iva = Math.round(primaNeta * 0.16);

  return {
    _id: `demo-aserta-${opts.n}`,
    workSpace: DEMO_WORKSPACE_ID,
    transaction: `demo-tx-${opts.txN}`,
    owner: `demo-owner-${opts.txN}`,
    prospectEmail: opts.prospectEmail,
    bucket: "A",
    capacidadRenta: Math.round(opts.rent * 3.2),
    buroScore: opts.buroScore,
    rent: opts.rent,
    clientTransactionId: `demo-tx-${opts.txN}`,
    asertaTransactionId: `FZ-${86000 + opts.n}`,
    status: opts.status,
    prospectData: {
      statusForm: "COMPLETED",
      statusPermissions: "GRANTED",
      statusBiometry: opts.status === "RATING_PENDING" ? "PENDING" : "COMPLETED",
      statusRating: opts.status === "RATING_PENDING" ? "PENDING" : "APPROVED",
    },
    obligadoSolidarioData: [],
    processes: [
      {
        proceso: "FORMULARIO",
        perfil: "PROSPECTO",
        codigo: "OK",
        mensaje: "Formulario completado",
        completado: true,
        completedAt: new Date(Date.now() - 6 * 864e5).toISOString(),
      },
      {
        proceso: "RATING",
        perfil: "PROSPECTO",
        codigo: opts.status === "RATING_PENDING" ? "PENDING" : "OK",
        mensaje:
          opts.status === "RATING_PENDING"
            ? "Evaluación en curso"
            : "Evaluación aprobada",
        completado: opts.status !== "RATING_PENDING",
        completedAt:
          opts.status !== "RATING_PENDING"
            ? new Date(Date.now() - 4 * 864e5).toISOString()
            : null,
      },
      {
        proceso: "EMISION",
        perfil: "POLIZA",
        codigo: opts.emitted ? "OK" : "PENDING",
        mensaje: opts.emitted ? "Póliza emitida" : "Pendiente de emisión",
        completado: Boolean(opts.emitted),
        completedAt: opts.emitted
          ? new Date(Date.now() - 2 * 864e5).toISOString()
          : null,
      },
    ],
    asertaCotizacion: opts.withCotizacion
      ? {
          primaNeta,
          meses: 12,
          monto: primaNeta + iva,
          iva,
          primaTotal: primaNeta + iva,
          sumaAsegurada: opts.rent * 12,
          tarifa: 0.3,
          coberturas: "Rentas caídas, defensa jurídica y daños",
        }
      : null,
    createdAt: new Date(Date.now() - 7 * 864e5).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 864e5).toISOString(),
  };
}

export function seedInsurerCases(): any[] {
  return [
    makeInsurerCase({
      n: 1,
      txN: 3,
      prospectEmail: "camila.perales@correo-demo.mx",
      rent: 14200,
      status: "EMITTED",
      buroScore: 720,
      withCotizacion: true,
      emitted: true,
    }),
    makeInsurerCase({
      n: 2,
      txN: 5,
      prospectEmail: "daniela.roldan@correo-demo.mx",
      rent: 26500,
      status: "RATING_PENDING",
      buroScore: 685,
    }),
  ];
}
