/* eslint-disable @typescript-eslint/no-explicit-any */
// "Base de datos" del modo demo: colecciones en memoria persistidas en
// localStorage para que las mutations se reflejen en las queries siguientes
// y el estado sobreviva recargas. `resetDemoDb()` restaura los seeds.
import { TypeRole } from "~/store/loginStore";
import { seedDemoDb } from "./seeds";

// Subir la versión invalida los snapshots guardados de sesiones anteriores
// (p.ej. cuando cambia la forma de los seeds).
export const DEMO_DB_VERSION = 1;

const STORAGE_KEY = "demoDb";

export interface DemoDB {
  version: number;
  currentRole: TypeRole;
  users: any[];
  workspaces: any[];
  clients: any[];
  legalEntities: any[];
  prospects: any[];
  owners: any[];
  guarantors: any[];
  obligados: any[];
  properties: any[];
  transactions: any[];
  cotizaciones: any[];
  notifications: any[];
  commissions: any[];
  collaborators: any[];
  insurerCases: any[];
}

let db: DemoDB | null = null;

export function getDemoDb(): DemoDB {
  if (db) return db;

  if (typeof window !== "undefined") {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as DemoDB;
        if (parsed.version === DEMO_DB_VERSION) {
          db = parsed;
          return db;
        }
      }
    } catch {
      // Snapshot corrupto: se regenera desde los seeds.
    }
  }

  db = seedDemoDb();
  return db;
}

export function persistDemoDb(): void {
  if (!db || typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // localStorage lleno o inaccesible: el demo sigue en memoria.
  }
}

export function resetDemoDb(): DemoDB {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
  }
  db = seedDemoDb();
  persistDemoDb();
  return db;
}

/** Rol activo del demo, elegido en el login. */
export function setDemoRole(role: TypeRole): void {
  const database = getDemoDb();
  database.currentRole = role;
  persistDemoDb();
}

let idCounter = 0;

/** Ids únicos y legibles para entidades creadas durante la sesión demo. */
export function demoId(prefix = "demo"): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

export function nowISO(): string {
  return new Date().toISOString();
}
