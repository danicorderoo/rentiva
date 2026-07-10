import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ConfirmationResult } from "~/config/firebase";
import { WorkspaceRol } from "~/api/workspace/types";
import type { RegistrationType } from "~/api/auth/types";

export interface RegisterData {
  email: string;
  phone: string;
  code: string;
  name: string;
  lastName: string;
  typeAccount: WorkspaceRol | "";
  nameEnterprise: string;
  isEnterprise: boolean;
  workspaceId: string;
  password: string;
  registrationType: RegistrationType; // EMAIL o PHONE, según el método elegido
  newUser: {
    name: string;
    email: string;
    rol: string;
  };
}

interface RegisterStore {
  data: RegisterData;
  // confirmationResult no se persiste (no es serializable)
  confirmationResult: ConfirmationResult | null;

  setContact: (
    contact: Pick<RegisterData, "email" | "phone" | "registrationType">,
  ) => void;
  setCode: (code: string) => void;
  setFormData: (
    form: Pick<
      RegisterData,
      | "name"
      | "lastName"
      | "typeAccount"
      | "nameEnterprise"
      | "isEnterprise"
      | "workspaceId"
    >,
  ) => void;
  setPassword: (password: string) => void;
  setNewUser: (newUser: RegisterData["newUser"]) => void;
  setConfirmationResult: (result: ConfirmationResult | null) => void;
  setData: (data: RegisterData) => void;
  reset: () => void;
}

const initialData: RegisterData = {
  email: "",
  phone: "",
  code: "",
  name: "",
  lastName: "",
  typeAccount: "",
  nameEnterprise: "",
  isEnterprise: false,
  workspaceId: "",
  password: "",
  registrationType: "EMAIL",
  newUser: { name: "", email: "", rol: "" },
};

export const useRegisterStore = create<RegisterStore>()(
  persist(
    (set) => ({
      data: { ...initialData },
      confirmationResult: null,

      setContact: (contact) =>
        set((s) => ({ data: { ...s.data, ...contact } })),
      setCode: (code) => set((s) => ({ data: { ...s.data, code } })),
      setFormData: (form) => set((s) => ({ data: { ...s.data, ...form } })),
      setPassword: (password) =>
        set((s) => ({ data: { ...s.data, password } })),
      setNewUser: (newUser) => set((s) => ({ data: { ...s.data, newUser } })),
      setConfirmationResult: (result) => set({ confirmationResult: result }),
      setData: (data) => set({ data }),
      reset: () => set({ data: { ...initialData }, confirmationResult: null }),
    }),
    {
      name: "register-store",
      // No persistir confirmationResult ya que no es serializable
      partialize: (state) => ({ data: state.data }),
    },
  ),
);
