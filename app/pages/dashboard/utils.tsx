import { NavItem } from "~/lib/atomic/molecules/MlVerticalNav/types";
import { CardColorsProps } from "~/components/CardColors";
import { CardInfoProps } from "~/components/CardInfo";
import { ChartOptions } from "chart.js";
import { TypeRole, User } from "~/store/loginStore";
import { TransactionStatus } from "~/api/transactions/types";
import { AtTypographic } from "~/lib/atomic";

const getLabelForValue = (value: string | number) => {
  if (typeof value === "number") {
    return value.toString();
  }
  return value;
};
export const iconLogo = "/favicon.svg";
export const LogoExpand = "/images/logo-rentiva.svg";

export const iconsTop: NavItem[] = [
  {
    icon: "material-symbols:house-outline-rounded",
    label: "Dashboard",
    link: "/dashboard",
    activePaths: ["/dashboard"],
    allowedRoles: [
      TypeRole.MANAGER,
      TypeRole.OWNER,
      TypeRole.ADVISER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
  {
    icon: "material-symbols:assignment-outline-rounded",
    label: "Operaciones",
    link: "/transactions",
    activePaths: ["/transactions"],
    allowedRoles: [
      TypeRole.MANAGER,
      TypeRole.OWNER,
      TypeRole.ADVISER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
  {
    icon: "material-symbols:business-center-outline-rounded",
    label: "Clientes",
    link: "/clients",
    activePaths: ["/clients"],
    allowedRoles: [
      TypeRole.MANAGER,
      TypeRole.OWNER,
      TypeRole.ADVISER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
  {
    icon: "material-symbols:paid-outline-rounded",
    label: "Comisiones",
    link: "/finance",
    activePaths: ["/finance"],
    allowedRoles: [
      TypeRole.OWNER,

      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
  {
    icon: "material-symbols:calculate-outline-rounded",
    label: "Calculadora",
    link: "/calculator",
    activePaths: ["/calculator", "/cotizaciones"],
    allowedRoles: [
      TypeRole.MANAGER,
      TypeRole.OWNER,
      TypeRole.ADVISER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
  {
    icon: "material-symbols:account-circle-outline",
    label: "Colaboradores",
    link: "/colaborators",
    activePaths: ["/colaborators"],
    allowedRoles: [
      TypeRole.OWNER,
      TypeRole.MANAGER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
    ],
  },
  {
    icon: "material-symbols:settings-outline-rounded",
    label: "Configuración",
    link: "/settings",
    activePaths: ["/settings"],
    allowedRoles: [
      TypeRole.MANAGER,
      TypeRole.OWNER,
      TypeRole.ADVISER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
];

export const iconsBottom: NavItem[] = [
  {
    icon: "material-symbols:help-outline-rounded",
    label: "Ayuda",
    link: "/help",
    activePaths: ["/help"],
    allowedRoles: [
      TypeRole.MANAGER,
      TypeRole.OWNER,
      TypeRole.ADVISER,
      TypeRole.INDEPENDENT,
      TypeRole.ADMIN,
      TypeRole.EXECUTIVE,
    ],
  },
];

export const user: User = {
  id: "1",
  uid: "firebase-uid-1",
  name: "Ana Fraire",
  email: "anacorreo@correo.com",
  phone: "+1234567890",
  status: "active",
  createdAt: "2024-01-01T00:00:00Z",
  updatedAt: "2024-01-01T00:00:00Z",
  deletedAt: null,
  avatar: "images/avatar.webp",
  company: "Lorem Ipsum",
  authorization: true,
  emailVerified: true,
  rol: TypeRole.OWNER,
};

export const infoCard: CardInfoProps[] = [
  {
    secondaryColor: "text-light-blue4",
    color: "bg-[#CDEAE4]",
    count: 0,
    title: "Operaciones activas",
    description: "En los últimos 7 días",
    tooltip:
      "Este número representa las operaciones en proceso de validación o firma.",
  },
  {
    secondaryColor: "text-[#885FFF]",
    color: "bg-[#F6F3FF]",
    count: 0,
    title: "Operaciones vigentes",
    description: "En el año 2024",
    tooltip:
      "Este número representa el total de contratos activos bajo tu gestión.",
  },
  {
    secondaryColor: "text-[#199E9E]",
    color: "bg-[#C0EFEF]",
    count: 0,
    title: "Operaciones cerradas",
    description: "En los últimos 7 días",
    tooltip:
      "Este número representa el historial de operaciones concluidas en el periodo indicado.",
  },
  {
    secondaryColor: "text-light-fbRed1",
    color: "bg-[#FFE4E4]",
    count: 0,
    title: (
      <AtTypographic level="span">
        Operaciones <br />
        por renovar
      </AtTypographic>
    ),
    tooltip:
      "Este número representa contratos próximos a vencer que requieren seguimiento.",
  },
];

export interface DropdownItemProps {
  label: string;
  value: string;
}

export const dropdownMenu: DropdownItemProps[] = [
  {
    label: "Anual",
    value: "1",
  },
  {
    label: "Mensual",
    value: "2",
  },
  {
    label: "Semanal",
    value: "3",
  },
  {
    label: "Diario",
    value: "4",
  },
];

export const cardsTutorial: CardColorsProps[] = [
  {
    name: "Contratos inteligentes",
    value: "Aprende a generar un contrato en pocos pasos.",
    color: { text: "text-light-fbRed1-600" },
  },
  {
    name: "Pólizas jurídicas",
    value: "Entiende las características de cada cobertura.",
    color: { text: "text-blue-600" },
  },
];

export const chartOptionsBar: ChartOptions<"bar"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    title: {
      display: false,
    },
  },
  scales: {
    y: {
      display: false,
      grid: {
        display: false,
      },
      ticks: {
        display: false,
      },
    },
    x: {
      grid: {
        display: false,
      },
      ticks: {
        display: true, // Habilitamos la visualización de los ticks
        // Función para mostrar solo el primer y último label
        callback: function (value, index, ticks) {
          // Mostrar solo el primer y último elemento
          return index === 0 || index === ticks.length - 1
            ? getLabelForValue(value)
            : "";
        },
        font: {
          size: 10, // Tamaño de fuente para los labels visibles
        },
        color: "#666", // Color de los labels
      },
    },
  },
  layout: {
    padding: {
      top: 0,
      right: 10,
      bottom: 15, // Aumentamos un poco el padding inferior para los labels
      left: 10,
    },
  },
  elements: {
    bar: {
      borderRadius: 6,
      borderSkipped: "bottom" as const,
      backgroundColor: "rgba(75, 192, 192, 0.6)",
      borderColor: "rgba(75, 192, 192, 1)",
      borderWidth: 1,
    },
  },
  // @ts-ignore - Chart.js typing issue with barPercentage
  barPercentage: 0.6,
  categoryPercentage: 1,
};

export const chartOptionsPie: ChartOptions<"pie"> = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: "right" as const,
      align: "center", // Centra la leyenda verticalmente
      labels: {
        boxWidth: 30,
        padding: 5,
        font: {
          size: 10,
        },
        usePointStyle: true, // Usa puntos en lugar de cuadros
      },
      title: {
        display: false,
        text: "Ganancias",
        font: {
          size: 14,
          weight: "bold" as const, // Añadido peso de fuente
        },
        padding: {
          top: 10,
          bottom: 10,
          left: 10,
        },
      },
    },
    tooltip: {
      enabled: true,
      bodyFont: {
        size: 12,
      },
    },
  },
  layout: {
    padding: {
      left: 0, // Reducimos el padding izquierdo
      right: 80, // Mantenemos espacio para la leyenda
      top: 10,
      bottom: 10,
    },
  },
  elements: {
    arc: {
      borderWidth: 1,
      borderColor: "#fff",
    },
  },
  // Nueva configuración para alinear a la izquierda
};

export interface Property {
  id: string;
  name: string;
  address: string;
}

export type StatusProperty =
  | "vigente"
  | "firmado"
  | "faltan-datos"
  | "borrador"
  | "por-renovar"
  | "vencido"
  | "por-firmar"
  | "vence-pronto"
  | "investigacion"
  | "reclamacion"
  | TransactionStatus;

export interface OperationsRecentProps {
  id: string;
  colaborators: User[];
  property: Property;
  operation: string;
  status: StatusProperty;
}

export const operationsRecent: OperationsRecentProps[] = [
  {
    id: "2",
    colaborators: [user, user],
    property: {
      id: "2",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Contrato inteligente",
    status: "firmado",
  },
  {
    id: "3",
    colaborators: [user, user],
    property: {
      id: "3",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Trámite RPP",
    status: "faltan-datos",
  },
  {
    id: "4",
    colaborators: [user, user],
    property: {
      id: "4",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "borrador",
  },
  {
    id: "5",
    colaborators: [user, user],
    property: {
      id: "5",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "por-renovar",
  },
  {
    id: "6",
    colaborators: [user, user],
    property: {
      id: "6",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "vencido",
  },
];

export interface ColaboratorsProps {
  id: string;
  name: string;
  email: string;
  operation: number;
  conection: "online" | "offline";
}

export const typeMap: Record<string, string> = {
  LEGAL_POLICIES: "Póliza jurídica",
  SMART_CONTRACTS: "Contrato inteligente",
  RPP_PROCEDURES: "Trámite RPP",
};

export const statusConfig: Record<
  StatusProperty,
  { label: string; color: string; tailwindClass: string }
> = {
  // Legacy dashboard keys
  vigente: { label: "Vigente", color: "green1", tailwindClass: "bg-light-green1" },
  firmado: { label: "Firmado", color: "aqua", tailwindClass: "bg-light-aqua1" },
  "faltan-datos": { label: "Faltan datos", color: "purple", tailwindClass: "bg-light-purple2" },
  borrador: { label: "Borrador", color: "sova", tailwindClass: "bg-light-blue4" },
  "por-renovar": { label: "Por renovar", color: "orange", tailwindClass: "bg-light-fbRed3" },
  vencido: { label: "Vencido", color: "red", tailwindClass: "bg-light-fbRed1" },
  investigacion: { label: "Investigación", color: "purple2", tailwindClass: "bg-light-purple2" },
  "por-firmar": { label: "Para firmar", color: "blue", tailwindClass: "bg-light-blue3" },
  "vence-pronto": { label: "Vence pronto", color: "orange1", tailwindClass: "bg-light-fbOrage1" },
  reclamacion: { label: "Reclamación", color: "black", tailwindClass: "bg-light-neutral1" },
  // TransactionStatus enum values (real backend statuses)
  [TransactionStatus.DRAFT]: { label: "Borrador", color: "sova", tailwindClass: "bg-light-blue4" },
  [TransactionStatus.NEW]: { label: "Nueva", color: "blue", tailwindClass: "bg-light-blue3" },
  [TransactionStatus.ASERTA_PENDING]: { label: "Pend. Fidenza", color: "orange1", tailwindClass: "bg-light-fbOrage1" },
  [TransactionStatus.DATA]: { label: "Faltan datos", color: "purple", tailwindClass: "bg-light-purple2" },
  [TransactionStatus.RESEARCH]: { label: "Investigación", color: "purple", tailwindClass: "bg-light-purple2" },
  [TransactionStatus.UNSIGNED]: { label: "Para firmar", color: "blue", tailwindClass: "bg-light-blue3" },
  [TransactionStatus.SIGNED]: { label: "Firmado", color: "aqua", tailwindClass: "bg-light-aqua1" },
  [TransactionStatus.ACTIVE]: { label: "Vigente", color: "green1", tailwindClass: "bg-light-green1" },
  [TransactionStatus.RENEWAL_PENDING]: { label: "Por renovar", color: "orange", tailwindClass: "bg-light-fbRed3" },
  [TransactionStatus.CONTRACT_REVIEW]: { label: "En revisión", color: "blue", tailwindClass: "bg-light-blue3" },
  [TransactionStatus.EXPIRED]: { label: "Vencida", color: "red", tailwindClass: "bg-light-fbRed1" },
  [TransactionStatus.LAWSUIT]: { label: "Juicio", color: "red", tailwindClass: "bg-light-fbRed1" },
  [TransactionStatus.ARCHIVED]: { label: "Archivada", color: "black", tailwindClass: "bg-light-neutral1" },
  [TransactionStatus.CLAIM]: { label: "Reclamación", color: "black", tailwindClass: "bg-slate-500" },
  [TransactionStatus.PENDING_PAYMENT]: { label: "Pago pendiente", color: "orange1", tailwindClass: "bg-light-fbOrage1" },
  [TransactionStatus.DELETED]: { label: "Eliminada", color: "neutral", tailwindClass: "bg-slate-400" },
};

export interface OperationsRecentAdviserProps {
  id: string;
  property: Property;
  operation: string;
  status: StatusProperty;
  inmueble: { title: string; direction: string };
  renta: string;
  creation: string;
}

export const operationsRecentAdviser: OperationsRecentAdviserProps[] = [
  {
    id: "1",
    property: {
      id: "1",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "vigente",
    inmueble: {
      title: "Primera Bodega",
      direction: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    renta: "$500,000.00",
    creation: "12/04/2025",
  },
  {
    id: "2",
    property: {
      id: "2",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Contrato inteligente",
    status: "firmado",
    inmueble: {
      title: "Primera Bodega",
      direction: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    renta: "$500,000.00",
    creation: "12/04/2025",
  },
  {
    id: "3",
    property: {
      id: "3",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Trámite RPP",
    status: "faltan-datos",
    inmueble: {
      title: "Primera Bodega",
      direction: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    renta: "$500,000.00",
    creation: "12/04/2025",
  },
  {
    id: "4",
    property: {
      id: "4",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "borrador",
    inmueble: {
      title: "Primera Bodega",
      direction: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    renta: "$500,000.00",
    creation: "12/04/2025",
  },
  {
    id: "5",
    property: {
      id: "5",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "por-renovar",
    inmueble: {
      title: "Primera Bodega",
      direction: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    renta: "$500,000.00",
    creation: "12/04/2025",
  },
  {
    id: "6",
    property: {
      id: "6",
      name: "Ana Sofía Fraire Gómez",
      address: "RG - GE - 55",
    },
    operation: "Póliza jurídica",
    status: "vencido",
    inmueble: {
      title: "Primera Bodega",
      direction: "C. Juan F. Brittingham 282, Cd Industrial",
    },
    renta: "$500,000.00",
    creation: "12/04/2025",
  },
];

export const simpleTabs: { key: string; title: string }[] = [
  { key: "all", title: "Todos" },
  { key: TransactionStatus.DRAFT, title: "Borradores" },
  { key: TransactionStatus.ACTIVE, title: "Activas" },
  { key: TransactionStatus.SIGNED, title: "Vigentes" },
  { key: TransactionStatus.RENEWAL_PENDING, title: "Por renovar" },
  { key: TransactionStatus.EXPIRED, title: "Cerradas" },
  { key: TransactionStatus.ARCHIVED, title: "Archivadas" },
];
