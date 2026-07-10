// app/store/loginStore.ts
import { create } from "zustand";

import { Workspace } from "~/api/workspace/types";
import { FirebaseUser, ConfirmationResult } from "~/config/firebase";
export type roles =
  | "OWNER"
  | "MANAGER"
  | "ADVISER"
  | "INDEPENDENT"
  | "ADMIN"
  | "EXECUTIVE";

export enum TypeRole {
  OWNER = "OWNER",
  MANAGER = "MANAGER",
  ADVISER = "ADVISER",
  INDEPENDENT = "INDEPENDENT",
  ADMIN = "ADMIN",
  EXECUTIVE = "EXECUTIVE",
}

export const roleLabels: Record<TypeRole, string> = {
  [TypeRole.OWNER]: "Propietario",
  [TypeRole.MANAGER]: "Gerente",
  [TypeRole.ADVISER]: "Asesor",
  [TypeRole.INDEPENDENT]: "Asesor particular",
  [TypeRole.ADMIN]: "Administrador",
  [TypeRole.EXECUTIVE]: "Ejecutivo",
};

export enum TypeWorkspace {
  REALSTATE = "REALSTATE",
  INDEPENDENT_ADVISER = "INDEPENDENT_ADVISER",
  INDEPENDENT_OWNER = "INDEPENDENT_OWNER",
}
// Ampliamos la interfaz User para incluir todos los campos de Firebase
export interface User {
  id: string;
  uid: string; // Nuevo campo para Firebase UID
  name: string;
  email: string;
  phone: string;
  status: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  avatar: string;
  company: string;
  authorization: boolean;
  emailVerified: boolean; // Nuevo campo
  photoURL?: string; // Nuevo campo
  displayName?: string; // Nuevo campo
  rol?: roles; // Rol del usuario desde el backend
  providerData?: Array<{
    providerId: string;
    uid: string;
    displayName: string | null;
    email: string | null;
    phoneNumber: string | null;
    photoURL: string | null;
  }>;
  stsTokenManager?: {
    refreshToken: string;
    accessToken: string;
    expirationTime: number;
  };
  workspace?: Workspace;
}

export type Page =
  | "login"
  | "forgot"
  | "register"
  | "verificate"
  | "resetPassword";

interface LoginStore {
  role: roles;
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  setRole: (role: roles) => void;
  setUser: (user: Partial<User>) => void;
  setFirebaseUser: (userCredential: FirebaseUser) => void; // Nueva función para Firebase
  syncUserRole: () => void; // Nueva función para sincronizar el rol del usuario
  page: Page;
  setPage: (page: LoginStore["page"]) => void;
  forgotData: {
    email?: string;
    phone?: string;
  };
  setForgotData: (data: { email: string; phone: string }) => void;
  code: string;
  setCode: (code: string) => void;
  workspace?: Workspace | undefined;
  // Estado para OTP
  otpConfirmation: ConfirmationResult | null;
  setOtpConfirmation: (confirmation: ConfirmationResult | null) => void;
}

// Función para obtener el rol desde localStorage
const getStoredRole = (): roles => {
  if (typeof window === "undefined") return TypeRole.OWNER;
  const storedRole = localStorage.getItem("userRole");
  return (storedRole as roles) || TypeRole.OWNER;
};

export const useLoginStore = create<LoginStore>()((set) => ({
  role: getStoredRole(), // Inicializar con el rol guardado en localStorage
  setRole: (role) => {
    // Guardar en localStorage cuando se actualiza el rol
    if (typeof window !== "undefined") {
      localStorage.setItem("userRole", role);
    }
    set({ role });
  },
  user: {
    role: TypeRole.OWNER,
    authorization: false,
    emailVerified: false,
    id: "",
    uid: "",
    name: "",
    email: "",
    phone: "",
    status: "",
    createdAt: "",
    updatedAt: "",
    deletedAt: null,
    avatar: "",
    company: "",
    workspace: {
      _id: "",
      name: "",
      workspaceRol: "",
      email: "",
      phone: "",
      address: {
        name: "",
        propertyReferences: null,
        street: null,
        number: null,
        interior: null,
        neighbor: null,
        zip: null,
        province: null,
        city: null,
        state: null,
        country: null,
        propertyPurpose: "",
        ownerDeed: null,
        proofProperty: null,
        propertyDeed: null,
        proofAddress: null,
        direccionEscritura: null,
        cancelacionHipoteca: null,
        area: null,
        operation: null,
        numDeed: null,
        seller: null,
        price: null,
        folioReal: false,
        folioRealOSeccion: null,
        owner: "",
        ownerType: "",
        createdAt: null,
        updatedAt: null,
      },
      bank: {
        bankName: "",
        CLABE: "",
        beneficiary: "",
        invoice: "",
      },
    },
  },
  token: null,
  isAuthenticated: false,
  page: "login",
  forgotData: {
    email: "",
    phone: "",
  },
  code: "",

  setPage: (page) => set({ page }),
  setForgotData: (forgotData) => set({ forgotData }),
  setCode: (code) => set({ code }),

  // OTP
  otpConfirmation: null,
  setOtpConfirmation: (otpConfirmation) => set({ otpConfirmation }),

  setUser: (newUserData) =>
    set((state) => {
      const updatedUser = state.user
        ? { ...state.user, ...newUserData }
        : (newUserData as User);

      // Si el usuario tiene un rol definido, sincronizarlo con el store
      const newRole = updatedUser.rol || state.role;

      return {
        user: updatedUser,
        role: newRole,
      };
    }),

  syncUserRole: () =>
    set((state) => {
      if (state.user?.rol) {
        return { role: state.user.rol };
      }
      return state;
    }),

  setFirebaseUser: (firebaseUser) => {
    try {
      if (!firebaseUser)
        throw new Error("No se encontró el usuario de Firebase");

      const {
        uid,
        email,
        phoneNumber,
        displayName,
        photoURL,
        emailVerified,
        providerData,
        stsTokenManager,
        metadata,
      } = firebaseUser;

      const userData: User = {
        id: uid,
        uid,
        name: displayName || "Usuario",
        email: email || "",
        phone: phoneNumber || "",
        status: "active",
        createdAt: new Date(
          Number(firebaseUser.metadata?.createdAt || Date.now()),
        ).toISOString(),
        updatedAt: new Date().toISOString(),
        deletedAt: null,
        avatar: photoURL || "images/avatar.webp",
        company: "Rentiva",
        authorization: true,
        emailVerified,
        photoURL,
        displayName,
        providerData,
        stsTokenManager,
      };

      const token = stsTokenManager?.accessToken || null;

      if (token) {
        localStorage.setItem("authToken", token);

        const expirationTime = stsTokenManager?.expirationTime;
        if (expirationTime) {
          localStorage.setItem("tokenExpiration", expirationTime.toString());
        }
      }

      // Marcar que acaba de ocurrir un login exitoso
      // Solo si no había un usuario autenticado antes (nuevo login, no refresh)
      const currentState = useLoginStore.getState();

      if (!currentState.isAuthenticated) {
        const timestamp = Date.now().toString();
        localStorage.setItem("recentLogin", timestamp);
      }

      set({
        user: userData,
        token,
        isAuthenticated: true,
      });
    } catch (error) {
      localStorage.removeItem("authToken");
      localStorage.removeItem("tokenExpiration");
      localStorage.removeItem("recentLogin"); // Limpiar marca si hay error
      set({
        user: null,
        token: null,
        isAuthenticated: false,
      });
    }
  },
  login: async () => {
    throw new Error("Use setFirebaseUser for authentication");
  },

  logout: () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("tokenExpiration");
    localStorage.removeItem("userRole"); // Limpiar el rol guardado
    localStorage.removeItem("recentLogin"); // Limpiar marca de login reciente
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      role: TypeRole.OWNER,
      page: "login",
      forgotData: { email: "", phone: "" },
      code: "",
      otpConfirmation: null,
    });
  },
}));
