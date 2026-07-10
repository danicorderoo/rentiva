/* eslint-disable @typescript-eslint/no-explicit-any */
// Registro central de handlers mock, indexado por operationName de GraphQL.
// Un handler devuelve el VALOR del root field (lo normal) o
// { __fullData: {...} } cuando necesita controlar la respuesta completa.
import type { DemoDB } from "./db";
import { authHandlers } from "./handlers/auth";
import { clientHandlers } from "./handlers/client";
import { collaboratorHandlers } from "./handlers/collaborators";
import { commissionHandlers } from "./handlers/commission";
import { cotizacionHandlers } from "./handlers/cotizacion";
import { guarantorHandlers } from "./handlers/guarantor";
import { insurerHandlers } from "./handlers/insurer";
import { legalEntityHandlers } from "./handlers/legalEntity";
import { notificationHandlers } from "./handlers/notifications";
import { obligadoHandlers } from "./handlers/obligado";
import { ownerHandlers } from "./handlers/owner";
import { prospectHandlers } from "./handlers/prospect";
import { propertyHandlers } from "./handlers/property";
import { transactionHandlers } from "./handlers/transactions";
import { workspaceHandlers } from "./handlers/workspace";

export interface MockContext {
  db: DemoDB;
  operationName: string;
}

export type MockHandler = (
  vars: Record<string, any>,
  ctx: MockContext,
) => any | Promise<any>;

export const registry: Record<string, MockHandler> = {
  ...authHandlers,
  ...clientHandlers,
  ...collaboratorHandlers,
  ...commissionHandlers,
  ...cotizacionHandlers,
  ...guarantorHandlers,
  ...insurerHandlers,
  ...legalEntityHandlers,
  ...notificationHandlers,
  ...obligadoHandlers,
  ...ownerHandlers,
  ...prospectHandlers,
  ...propertyHandlers,
  ...transactionHandlers,
  ...workspaceHandlers,
};
