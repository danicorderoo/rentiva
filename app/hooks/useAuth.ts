import {
  RegisterUserMutationVariables,
  ValidateInvitationTokenData,
  ValidateInvitationTokenVariables,
  SendInvitationEmailData,
  SendInvitationEmailVariables,
  SendConfirmationEmailData,
  SendConfirmationEmailVariables,
  ValidateConfirmationTokenData,
  ValidateConfirmationTokenVariables,
} from "~/api/auth/types";
import { useMutation } from "@apollo/client/index";
import {
  REGISTER_USER_MUTATION,
  VALIDATE_INVITATION_TOKEN,
  SEND_INVITATION_EMAIL,
  SEND_CONFIRMATION_EMAIL,
  VALIDATE_CONFIRMATION_TOKEN,
} from "~/api/auth/mutations";

export const useAuth = () => {
  const registerUser = useMutation<void, RegisterUserMutationVariables>(
    REGISTER_USER_MUTATION,
  );

  const validateInvitationToken = useMutation<
    ValidateInvitationTokenData,
    ValidateInvitationTokenVariables
  >(VALIDATE_INVITATION_TOKEN);

  const sendInvitationEmail = useMutation<
    SendInvitationEmailData,
    SendInvitationEmailVariables
  >(SEND_INVITATION_EMAIL);

  const sendConfirmationEmail = useMutation<
    SendConfirmationEmailData,
    SendConfirmationEmailVariables
  >(SEND_CONFIRMATION_EMAIL);

  const validateConfirmationToken = useMutation<
    ValidateConfirmationTokenData,
    ValidateConfirmationTokenVariables
  >(VALIDATE_CONFIRMATION_TOKEN);

  return {
    registerUser,
    validateInvitationToken,
    sendInvitationEmail,
    sendConfirmationEmail,
    validateConfirmationToken,
  };
};
