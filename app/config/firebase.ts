/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars -- los parámetros con _ se
   conservan para mantener la firma del módulo Firebase original */
// Auth simulada del modo demo. Conserva la API pública exacta del módulo
// Firebase original (mismos exports y shapes), pero nunca toca la red:
// cualquier credencial inicia sesión con un usuario ficticio y los flujos de
// OTP / reset / verificación simulan éxito.
import { useLoginStore } from "~/store/loginStore";

// ---------------------------------------------------------------------------
// Tipos propios que imitan el subconjunto usado del SDK de Firebase
// ---------------------------------------------------------------------------

export interface FirebaseUser {
  uid: string;
  email: string | null;
  phoneNumber: string | null;
  displayName: string | null;
  photoURL: string | null;
  emailVerified: boolean;
  providerData: Array<{
    providerId: string;
    uid: string;
    displayName: string | null;
    email: string | null;
    phoneNumber: string | null;
    photoURL: string | null;
  }>;
  metadata: { createdAt?: string };
  stsTokenManager: {
    accessToken: string;
    refreshToken: string;
    expirationTime: number;
  };
  getIdToken(forceRefresh?: boolean): Promise<string>;
  reload(): Promise<void>;
}

export interface ConfirmationResult {
  confirm(code: string): Promise<{ user: FirebaseUser }>;
}

interface RecaptchaVerifierLike {
  clear(): void;
}

// ---------------------------------------------------------------------------
// Token demo: JWT bien formado (app/utils/tokenUtils.ts lo decodifica con
// jwt-decode) con exp a +1 año para que ningún timer fuerce logout.
// ---------------------------------------------------------------------------

const DEMO_EMAIL_KEY = "demoEmail";
const TOKEN_LIFETIME_MS = 365 * 24 * 60 * 60 * 1000;

function base64url(value: string): string {
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function createDemoToken(email: string): string {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "none", typ: "JWT" }));
  const payload = base64url(
    JSON.stringify({
      iss: "rentiva-demo",
      aud: "rentiva-demo",
      sub: "demo-user-1",
      email,
      iat: now,
      exp: now + Math.floor(TOKEN_LIFETIME_MS / 1000),
    }),
  );
  return `${header}.${payload}.demo-signature`;
}

function createDemoFirebaseUser(email: string): FirebaseUser {
  const token = createDemoToken(email);
  return {
    uid: "demo-user-1",
    email,
    phoneNumber: "+525512345678",
    displayName: "Valeria Campos",
    photoURL: "/images/avatar.webp",
    emailVerified: true,
    providerData: [
      {
        providerId: "password",
        uid: "demo-user-1",
        displayName: "Valeria Campos",
        email,
        phoneNumber: "+525512345678",
        photoURL: "/images/avatar.webp",
      },
    ],
    metadata: { createdAt: Date.now().toString() },
    stsTokenManager: {
      accessToken: token,
      refreshToken: "demo-refresh-token",
      expirationTime: Date.now() + TOKEN_LIFETIME_MS,
    },
    getIdToken: async () => token,
    reload: async () => undefined,
  };
}

function storedDemoEmail(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(DEMO_EMAIL_KEY);
}

function hasDemoSession(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(localStorage.getItem("authToken") && storedDemoEmail());
}

function restoreDemoUser(): FirebaseUser | null {
  const email = storedDemoEmail();
  return email ? createDemoFirebaseUser(email) : null;
}

// Objeto `auth` de compatibilidad para consumidores que lo importan.
export const auth = {
  get currentUser(): FirebaseUser | null {
    return restoreDemoUser();
  },
  authStateReady: async () => undefined,
};

// ---------------------------------------------------------------------------
// Sesión
// ---------------------------------------------------------------------------

export const loginWithEmail = async (
  email: string,
  _password: string,
): Promise<FirebaseUser> => {
  const user = createDemoFirebaseUser(email || "demo@rentiva.mx");
  if (typeof window !== "undefined") {
    localStorage.setItem(DEMO_EMAIL_KEY, user.email as string);
  }
  // setFirebaseUser escribe authToken/tokenExpiration en localStorage.
  useLoginStore.getState().setFirebaseUser(user);
  return user;
};

export const logOut = async (): Promise<void> => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(DEMO_EMAIL_KEY);
  }
};

export const getLoggedUser = async (): Promise<FirebaseUser | null> => {
  return hasDemoSession() ? restoreDemoUser() : null;
};

export const getCurrentUser = async (): Promise<FirebaseUser | null> => {
  if (!hasDemoSession()) return null;
  const user = restoreDemoUser();
  if (user) {
    // Restaura la sesión tras recargar la página (el store no persiste).
    useLoginStore.getState().setFirebaseUser(user);
  }
  return user;
};

// El token demo no rota: no hace falta listener de refresco.
export const initAuthTokenListener = (): void => undefined;

export const refreshAuthToken = async (): Promise<string> => {
  const user = restoreDemoUser();
  if (!user) throw new Error("No authenticated user");
  const token = user.stsTokenManager.accessToken;
  if (typeof window !== "undefined") {
    localStorage.setItem("authToken", token);
    localStorage.setItem(
      "tokenExpiration",
      user.stsTokenManager.expirationTime.toString(),
    );
  }
  return token;
};

// ---------------------------------------------------------------------------
// OTP por teléfono (simulado: cualquier código es válido)
// ---------------------------------------------------------------------------

export const initRecaptcha = (
  _containerId: string = "recaptcha-container",
): RecaptchaVerifierLike => ({ clear: () => undefined });

export const sendOTPCode = async (
  _phoneNumber: string,
): Promise<ConfirmationResult> => ({
  confirm: async (_code: string) => ({
    user: createDemoFirebaseUser(storedDemoEmail() ?? "demo@rentiva.mx"),
  }),
});

export const verifyOTPCode = async (
  confirmationResult: ConfirmationResult,
  code: string,
): Promise<FirebaseUser> => {
  const result = await confirmationResult.confirm(code);
  if (typeof window !== "undefined") {
    localStorage.setItem(DEMO_EMAIL_KEY, result.user.email as string);
  }
  useLoginStore.getState().setFirebaseUser(result.user);
  return result.user;
};

export const clearRecaptcha = (): void => undefined;

// ---------------------------------------------------------------------------
// Reset y verificación de email (simulados)
// ---------------------------------------------------------------------------

export const sendPasswordResetEmailCode = async (
  _email: string,
): Promise<void> => undefined;

export const verifyPasswordResetCodeEmail = async (
  _code: string,
): Promise<string> => storedDemoEmail() ?? "demo@rentiva.mx";

export const confirmPasswordResetWithCode = async (
  _code: string,
  _newPassword: string,
): Promise<void> => undefined;

export const sendEmailVerification = async (): Promise<void> => undefined;

export const checkEmailVerified = async (): Promise<boolean> => true;

const EMAIL_VERIFICATION_KEY = "emailVerificationForRegistration";

export const sendEmailOTPCode = async (email: string): Promise<void> => {
  if (typeof window !== "undefined") {
    window.localStorage.setItem(EMAIL_VERIFICATION_KEY, email);
  }
};

export const verifyEmailOTPCode = async (): Promise<string> => {
  const email =
    typeof window !== "undefined"
      ? window.localStorage.getItem(EMAIL_VERIFICATION_KEY)
      : null;
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(EMAIL_VERIFICATION_KEY);
  }
  return email ?? "demo@rentiva.mx";
};

export const isEmailVerificationLink = (): boolean => false;
