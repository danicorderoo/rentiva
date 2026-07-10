/* eslint-disable @typescript-eslint/no-explicit-any */
// Estado inicial de la demo DB. Todos los datos son ficticios.
import { TypeRole, TypeWorkspace } from "~/store/loginStore";
import type { DemoDB } from "../db";
import { DEMO_DB_VERSION } from "../db";
import { seedClients } from "./clients";
import { seedCollaborators } from "./collaborators";
import { seedCommissions } from "./commissions";
import { seedCotizaciones } from "./cotizaciones";
import { seedInsurerCases } from "./insurer";
import { seedNotifications } from "./notifications";
import { seedProspects } from "./prospects";
import { seedTransactions } from "./transactions";

export const DEMO_USER_ID = "demo-user-1";
export const DEMO_WORKSPACE_ID = "demo-workspace-1";

export function demoUserForRole(role: TypeRole): any {
  return {
    _id: DEMO_USER_ID,
    uid: DEMO_USER_ID,
    name: "Valeria",
    surename: "Campos",
    email: "demo@rentiva.mx",
    phone: "+525512345678",
    photo: "/images/avatar.webp",
    isEmailVerified: true,
    isPhoneVerified: true,
    rol: role,
    address: {
      street: "Av. Reforma Sur",
      number: "120",
      interior: "4B",
      neighbor: "Juárez",
      zip: "06600",
      province: "Cuauhtémoc",
      city: "Ciudad de México",
      state: "CDMX",
      country: "México",
    },
  };
}

/**
 * Workspace coherente con el rol elegido en el login demo.
 *
 * `useCurrentRole` deriva el rol final de getCurrentLoginUser + getWorkspace:
 * - workspaceRol REALSTATE respeta OWNER/MANAGER/ADVISER (otros caen a ADVISER)
 * - cualquier otro workspaceRol colapsa a INDEPENDENT
 * - sin workspace, la sincronización se salta y el rol persiste desde
 *   localStorage("userRole") — es la vía para ADMIN y EXECUTIVE.
 */
export function demoWorkspaceForRole(role: TypeRole): any | null {
  if (role === TypeRole.ADMIN || role === TypeRole.EXECUTIVE) {
    return null;
  }

  const workspaceRol =
    role === TypeRole.INDEPENDENT
      ? TypeWorkspace.INDEPENDENT_ADVISER
      : TypeWorkspace.REALSTATE;

  return {
    _id: DEMO_WORKSPACE_ID,
    name:
      workspaceRol === TypeWorkspace.REALSTATE
        ? "Inmobiliaria Altavista"
        : "Valeria Campos Bienes Raíces",
    email: "contacto@rentiva.mx",
    phone: "+525598765432",
    logo: null,
    workspaceRol,
    address: {
      street: "Av. Insurgentes Sur",
      number: "1457",
      interior: "PB",
      neighbor: "Insurgentes Mixcoac",
      zip: "03920",
      province: "Benito Juárez",
      city: "Ciudad de México",
      state: "CDMX",
      country: "México",
    },
    bank: {
      CLABE: "012180001234567895",
      bankName: "Banco Demo",
      beneficiary: "Inmobiliaria Altavista SA de CV",
      invoice: "IAL201118AB1",
      name: "Cuenta operativa",
      accountNumber: "12345678",
    },
  };
}

export function seedDemoDb(): DemoDB {
  const transactions = seedTransactions();
  return {
    version: DEMO_DB_VERSION,
    currentRole: TypeRole.OWNER,
    users: [demoUserForRole(TypeRole.OWNER)],
    workspaces: [],
    clients: seedClients(),
    legalEntities: [],
    prospects: seedProspects(),
    owners: transactions.map((tx) => ({
      id: tx.owner._id,
      _id: tx.owner._id,
      name: `${tx.owner.owner.name} ${tx.owner.owner.surename}`,
      email: tx.owner.owner.email,
      phone: tx.owner.owner.phone,
      status: "ACTIVE",
      createdAt: tx.createdAt,
    })),
    guarantors: [],
    obligados: [],
    properties: transactions.map((tx) => tx.rentalProperty),
    transactions,
    cotizaciones: seedCotizaciones(),
    notifications: seedNotifications(),
    commissions: seedCommissions(),
    collaborators: seedCollaborators(),
    insurerCases: seedInsurerCases(),
  };
}
