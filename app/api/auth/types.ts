// Typically, MongoDB ObjectIds are represented as strings in frontend applications
// when serialized (e.g., in JSON responses).
export type ObjectId = string;

// -------------------- ENUMS / LITERAL TYPES for ROLES --------------------

/**
 * Defines the possible roles a collaborator can have within a Workspace.
 * Based on values like 'OWNER', 'ADVISER' seen in the code.
 */
export enum CollaboratorRole {
  OWNER = "OWNER",
  ADVISER = "ADVISER",
  MANAGER = "MANAGER",
}

/**
 * Defines the role of the Workspace itself, typically for the creator or main account.
 * In your code, 'OWNER' is used when a new Workspace is created.
 * If other root roles for a Workspace are possible, this should be an enum.
 */
export type WorkspaceRootRole = "OWNER";

// -------------------- MODEL INTERFACES (as they might appear on the frontend) --------------------

/**
 * Represents the structure of a User as stored in your database (User model)
 * and as it might be received by the frontend.
 */
export interface User {
  _id: ObjectId; // Database ID (e.g., from Mongoose)
  uid: string; // Firebase User ID
  name: string;
  surename: string; // Surname or last name of the user
  email: string;
  phone?: string; // Optional, as Firebase's phoneNumber can be undefined and your code handles it
  // createdAt?: string | Date; // Timestamps, if you send them to the frontend (string if serialized)
  // updatedAt?: string | Date; // Timestamps, if you send them to the frontend
}

/**
 * Represents a collaborator within a Workspace.
 * This links a User to a specific role within that Workspace.
 */
export interface WorkspaceCollaborator {
  user: ObjectId | User; // Can be just the user's ID or the populated User object
  collaboratorRol: CollaboratorRole;
  _id?: ObjectId; // Mongoose subdocuments often get their own _id
}

/**
 * Represents the structure of a WorkSpace as stored in your database (WorkSpace model)
 * and as it might be received by the frontend.
 */
export interface Workspace {
  _id: ObjectId;
  name: string;
  email: string; // Email associated with the workspace (likely the creator's/owner's)
  phone?: string; // Phone number associated with the workspace
  workspaceRol: WorkspaceRootRole; // The overall role of this workspace (e.g., 'OWNER' for the primary user)
  collaborators: WorkspaceCollaborator[];
  // createdAt?: string | Date;
  // updatedAt?: string | Date;
}

// -------------------- INPUT DATA INTERFACES (Payloads for service methods) --------------------

/**
 * Data required for the user registration endpoint/method.
 */
export interface RegisterUserDataInput {
  name: string;
  surename: string;
  email: string;
  phone?: string; // Optional phone number
  workspaceId?: ObjectId; // Optional, if the user is being registered directly into an existing workspace
  password: string;
}

/**
 * Data required for the "send forgot password email" endpoint/method.
 * (Currently just email, but defining an interface is good practice for consistency)
 */
export interface SendForgotPasswordEmailInput {
  email: string;
}

// -------------------- SERVICE RESPONSE INTERFACES (if methods returned structured objects) --------------------
// Your current service methods return simple strings upon success.
// If they were to return more complex objects, you'd define interfaces for them here.
// Example:
//
// export interface RegisterUserResponse {
//   message: string;
//   user?: User; // If you decided to return the created user object
//   workspace?: Workspace; // If you decided to return the created/updated workspace object
// }
//
// export interface SendForgotPasswordEmailResponse {
//   message: string;
//   // Potentially other fields if the response was more complex
// }

// -------------------- SERVICE DEFINITION INTERFACE (simulating frontend service calls) --------------------
// This helps define the contract for how the frontend would call these auth services.

export interface IAuthService {
  /**
   * Registers a new user.
   * @param data - The registration details.
   * @returns A promise resolving to a success message string.
   */
  registerUser: (data: RegisterUserDataInput) => Promise<string>;

  /**
   * Sends a password reset email to the user.
   * @param email - The email of the user requesting a password reset.
   * @returns A promise resolving to a success message string.
   */
  sendEmailForgotPassword: (email: string) => Promise<string>;
}

/**
 * Indica si el usuario se registró con correo electrónico o con teléfono.
 */
export type RegistrationType = "EMAIL" | "PHONE";

// Input type for the GraphQL mutation
// This should match the 'RegisterUserInput' defined in your GraphQL schema
export interface RegisterUserInput {
  name: string;
  surename: string;
  email: string;
  phone?: string | null; // Phone can be optional or null
  password: string;
  workspaceId?: string | null; // workspaceId can be optional or null (GraphQL ID is string)
  role?: CollaboratorRole | null;
  registrationType: RegistrationType; // EMAIL o PHONE, según el método elegido
}

// Variables for the Apollo useMutation hook
export interface RegisterUserMutationVariables {
  data: RegisterUserInput;
}

// Data structure expected from the mutation's response
// Adjust 'registerUser' type based on what your GraphQL mutation actually returns
export interface RegisterUserMutationData {
  registerUser: string; // Assuming it returns a success message string
  // If it returned the user object:
  // registerUser: {
  //   _id: string;
  //   name: string;
  //   email: string;
  //   // ... other user fields
  // };
}

// -------------------- INVITATION TOKEN TYPES --------------------

/**
 * Metadata returned when validating an invitation token
 */
export interface InvitationTokenMetadata {
  email: string;
  name: string;
  surename: string;
  role: CollaboratorRole;
  workspaceId: string;
}

/**
 * Response from validating an invitation token
 */
export interface ValidateInvitationTokenResponse {
  token: string;
  metadata: InvitationTokenMetadata;
}

/**
 * Variables for the ValidateInvitationToken mutation
 */
export interface ValidateInvitationTokenVariables {
  token: string;
}

/**
 * Data structure expected from the ValidateInvitationToken mutation response
 */
export interface ValidateInvitationTokenData {
  validateInvitationToken: ValidateInvitationTokenResponse;
}

// -------------------- SEND INVITATION EMAIL TYPES --------------------

/**
 * Input data for sending an invitation email
 */
export interface SendInviteEmailInput {
  email: string;
  name: string;
  surename: string;
  role: CollaboratorRole;
  workspaceId: string;
}

/**
 * Variables for the SendInvitationEmail mutation
 */
export interface SendInvitationEmailVariables {
  data: SendInviteEmailInput;
}

/**
 * Data structure expected from the SendInvitationEmail mutation response
 */
export interface SendInvitationEmailData {
  sendInvitationEmail: string; // Assuming it returns a success message
}

// -------------------- SEND CONFIRMATION EMAIL TYPES --------------------

/**
 * Variables for the SendConfirmationEmail mutation
 */
export interface SendConfirmationEmailVariables {
  email: string;
}

/**
 * Data structure expected from the SendConfirmationEmail mutation response
 */
export interface SendConfirmationEmailData {
  sendConfirmationEmail: string;
}

// -------------------- VALIDATE CONFIRMATION TOKEN TYPES --------------------

/**
 * Variables for the ValidateConfirmationToken mutation
 */
export interface ValidateConfirmationTokenVariables {
  token: string;
}

/**
 * Data structure expected from the ValidateConfirmationToken mutation response
 */
export interface ValidateConfirmationTokenData {
  validateConfirmationToken: string;
}
