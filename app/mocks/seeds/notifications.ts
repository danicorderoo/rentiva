/* eslint-disable @typescript-eslint/no-explicit-any */
// Bandeja de notificaciones ficticia.
import { DEMO_WORKSPACE_ID } from "./index";

interface SeedNotifOptions {
  n: number;
  title: string;
  message: string;
  type: string;
  labels?: string[];
  read?: boolean;
  hoursAgo: number;
  actionUrl?: string;
  actionLabel?: string;
}

function agoLabel(hours: number): string {
  if (hours < 1) return "hace unos minutos";
  if (hours < 24) return `hace ${Math.round(hours)} h`;
  return `hace ${Math.round(hours / 24)} días`;
}

function makeNotification(opts: SeedNotifOptions): any {
  const createdAt = new Date(Date.now() - opts.hoursAgo * 36e5).toISOString();
  return {
    _id: `demo-notif-${opts.n}`,
    title: opts.title,
    message: opts.message,
    type: opts.type,
    labels: opts.labels ?? [],
    status: opts.read ? "READ" : "UNREAD",
    createdAgo: agoLabel(opts.hoursAgo),
    readAgo: opts.read ? agoLabel(opts.hoursAgo - 1) : null,
    readAt: opts.read
      ? new Date(Date.now() - (opts.hoursAgo - 1) * 36e5).toISOString()
      : null,
    createdAt,
    updatedAt: createdAt,
    workSpaceID: DEMO_WORKSPACE_ID,
    actions: opts.actionUrl
      ? [{ label: opts.actionLabel ?? "Ver detalle", type: "LINK", url: opts.actionUrl }]
      : [],
  };
}

export function seedNotifications(): any[] {
  const rows: SeedNotifOptions[] = [
    {
      n: 1,
      title: "Investigación completada",
      message:
        "La investigación del prospecto Julieta Cordero Sanz (OP-1045) fue aprobada.",
      type: "SUCCESS",
      labels: ["Operaciones"],
      hoursAgo: 2,
      actionUrl: "/transactions/demo-tx-5",
    },
    {
      n: 2,
      title: "Contrato listo para firma",
      message:
        "El contrato de arrendamiento de la operación OP-1044 está listo para firmarse.",
      type: "INFO",
      labels: ["Contratos"],
      hoursAgo: 8,
      actionUrl: "/transactions/demo-tx-4",
    },
    {
      n: 3,
      title: "Pago pendiente",
      message:
        "La operación OP-1046 tiene un pago de póliza pendiente por $3,430 MXN.",
      type: "WARNING",
      labels: ["Pagos"],
      hoursAgo: 26,
      actionUrl: "/transactions/demo-tx-6",
    },
    {
      n: 4,
      title: "Formulario completado",
      message:
        "El inquilino completó el formulario público de la operación OP-1043.",
      type: "SUCCESS",
      labels: ["Formularios"],
      read: true,
      hoursAgo: 50,
      actionUrl: "/transactions/demo-tx-3",
    },
    {
      n: 5,
      title: "Renovación próxima",
      message:
        "La póliza de la operación OP-1048 vence en 30 días. Inicia la renovación.",
      type: "WARNING",
      labels: ["Renovaciones"],
      hoursAgo: 72,
      actionUrl: "/transactions/demo-tx-8",
    },
    {
      n: 6,
      title: "Nueva cotización guardada",
      message: 'Se guardó la cotización "Casa Hipódromo" por $26,500 MXN de renta.',
      type: "INFO",
      labels: ["Cotizaciones"],
      read: true,
      hoursAgo: 96,
      actionUrl: "/cotizaciones",
    },
    {
      n: 7,
      title: "Nuevo colaborador",
      message: "Ximena Alcántara Mora aceptó la invitación al equipo.",
      type: "INFO",
      labels: ["Equipo"],
      read: true,
      hoursAgo: 168,
    },
    {
      n: 8,
      title: "Comisión liberada",
      message: "Se liberó una comisión de $1,850 MXN por la operación OP-1041.",
      type: "SUCCESS",
      labels: ["Comisiones"],
      read: true,
      hoursAgo: 240,
      actionUrl: "/finance",
    },
  ];
  return rows.map(makeNotification);
}
