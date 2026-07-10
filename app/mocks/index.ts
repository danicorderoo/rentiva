/* eslint-disable @typescript-eslint/no-explicit-any */
// Modo demo: un ApolloLink que resuelve todas las operaciones GraphQL contra
// handlers locales (app/mocks/handlers/*) y una demo DB en localStorage.
// La app funciona 100% sin backend.
import { ApolloLink, Observable } from "@apollo/client/index";
import type { FetchResult } from "@apollo/client/index";
import { getDemoDb, persistDemoDb } from "./db";
import { registry } from "./registry";
import { fillSelectionSet, getRootFieldName } from "./shape";

// Demo activo por defecto; solo se apaga explícitamente con "false"
// (conectar un backend real requiere además VITE_GRAPHQL_API_URL).
export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE !== "false";

// Latencia simulada para que skeletons y loaders se vean como con red real.
const latencyMs = () => 150 + Math.random() * 350;

export function createMockLink(): ApolloLink {
  return new ApolloLink((operation) => {
    return new Observable<FetchResult>((observer) => {
      const timer = setTimeout(async () => {
        try {
          const { operationName, variables, query } = operation;
          const db = getDemoDb();
          const rootField = getRootFieldName(query);
          const handler = registry[operationName ?? ""];

          let data: Record<string, any>;
          if (handler) {
            const result = await handler(variables ?? {}, {
              db,
              operationName: operationName ?? "",
            });
            data =
              result && typeof result === "object" && "__fullData" in result
                ? (result.__fullData as Record<string, any>)
                : { [rootField]: result };
          } else {
            // Tier 3: sin handler no se rompe nada — respuesta genérica
            // completada por fillSelectionSet, y un aviso para saber qué falta.
            console.warn(`[demo] operación sin handler: ${operationName}`);
            data = { [rootField]: {} };
          }

          persistDemoDb();
          observer.next({ data: fillSelectionSet(query, data) });
          observer.complete();
        } catch (error) {
          console.error("[demo] error en handler mock:", error);
          observer.error(error);
        }
      }, latencyMs());

      return () => clearTimeout(timer);
    });
  });
}

export { getDemoDb, persistDemoDb, resetDemoDb, setDemoRole } from "./db";
