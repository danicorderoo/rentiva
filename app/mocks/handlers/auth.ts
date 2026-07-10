/* eslint-disable @typescript-eslint/no-explicit-any */
import { TypeRole } from "~/store/loginStore";
import { DEMO_WORKSPACE_ID } from "../seeds";
import type { MockHandler } from "../registry";

export const authHandlers: Record<string, MockHandler> = {
  // registerUser devuelve un escalar (Boolean/String) — éxito genérico.
  RegisterUser: () => ({ __fullData: { registerUser: true } }),

  ValidateInvitationToken: (vars) => ({
    token: vars.token ?? "demo-invitation-token",
    metadata: {
      email: "colaborador@rentiva.mx",
      name: "Marina",
      surename: "Robles",
      role: TypeRole.ADVISER,
      workspaceId: DEMO_WORKSPACE_ID,
    },
  }),

  SendInvitationEmail: () => ({ __fullData: { sendInvitationEmail: true } }),
  SendConfirmationEmail: () => ({
    __fullData: { sendConfirmationEmail: true },
  }),
  ValidateConfirmationToken: () => ({
    __fullData: { validateConfirmationToken: true },
  }),
};
