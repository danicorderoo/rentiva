import {
  loginWithEmail,
  getLoggedUser,
  getCurrentUser,
  refreshAuthToken,
  initRecaptcha,
  sendOTPCode,
  verifyOTPCode,
  clearRecaptcha,
  sendPasswordResetEmailCode,
  verifyPasswordResetCodeEmail,
  confirmPasswordResetWithCode,
  sendEmailVerification,
  checkEmailVerified,
  sendEmailOTPCode,
  verifyEmailOTPCode,
  isEmailVerificationLink,
} from "~/config/firebase";

const useFirebaseAuth = () => {
  return {
    loginWithEmail,
    getLoggedUser,
    getCurrentUser,
    refreshAuthToken,
    initRecaptcha,
    sendOTPCode,
    verifyOTPCode,
    clearRecaptcha,
    sendPasswordResetEmailCode,
    verifyPasswordResetCodeEmail,
    confirmPasswordResetWithCode,
    sendEmailVerification,
    checkEmailVerified,
    sendEmailOTPCode,
    verifyEmailOTPCode,
    isEmailVerificationLink,
  };
};

export default useFirebaseAuth;
