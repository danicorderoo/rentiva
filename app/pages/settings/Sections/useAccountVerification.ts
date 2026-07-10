import { useState, useEffect, useCallback } from "react";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useToast } from "~/hooks";
import { useLoginStore } from "~/store/loginStore";

interface UseAccountVerificationProps {
  userPhone?: string;
  userEmail?: string;
}

export const useAccountVerification = ({
  userPhone,
  userEmail,
}: UseAccountVerificationProps) => {
  const {
    sendEmailVerification,
    checkEmailVerified,
    initRecaptcha,
    sendOTPCode,
  } = useFirebaseAuth();
  const { showToast } = useToast();
  const { setOtpConfirmation } = useLoginStore();

  const [emailVerified, setEmailVerified] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const [isSendingEmailVerification, setIsSendingEmailVerification] =
    useState(false);
  const [isSendingPhoneVerification, setIsSendingPhoneVerification] =
    useState(false);
  const [showPhoneModal, setShowPhoneModal] = useState(false);

  // Verificar estado inicial del email
  useEffect(() => {
    const checkInitialEmailStatus = async () => {
      setIsCheckingEmail(true);
      try {
        const isVerified = await checkEmailVerified();
        setEmailVerified(isVerified);
      } catch (error) {
        console.error("Error checking email verification:", error);
      } finally {
        setIsCheckingEmail(false);
      }
    };

    checkInitialEmailStatus();
  }, [checkEmailVerified]);

  // Verificar email periódicamente cuando se envía verificación
  const startEmailVerificationCheck = useCallback(() => {
    const interval = setInterval(async () => {
      try {
        const isVerified = await checkEmailVerified();
        if (isVerified) {
          setEmailVerified(true);
          clearInterval(interval);
          showToast({
            type: "success",
            title: "Email verificado",
            description:
              "Tu correo electrónico ha sido verificado exitosamente",
          });
        }
      } catch (error) {
        console.error("Error checking email:", error);
      }
    }, 3000); // Verificar cada 3 segundos

    // Limpiar después de 5 minutos
    setTimeout(() => clearInterval(interval), 300000);

    return () => clearInterval(interval);
  }, [checkEmailVerified, showToast]);

  // Enviar verificación de email
  const handleVerifyEmail = useCallback(async () => {
    setIsSendingEmailVerification(true);
    try {
      await sendEmailVerification();

      showToast({
        type: "success",
        title: "Email enviado",
        description: "Revisa tu correo y haz clic en el enlace de verificación",
      });

      // Iniciar verificación periódica
      startEmailVerificationCheck();
    } catch (error: any) {
      console.error("Error sending email verification:", error);

      let errorMessage = "No se pudo enviar el email de verificación";

      if (error.code === "auth/too-many-requests") {
        errorMessage = "Demasiados intentos. Intenta más tarde";
      } else if (error.message?.includes("already verified")) {
        errorMessage = "El email ya está verificado";
        setEmailVerified(true);
      }

      showToast({
        type: "danger",
        title: "Error",
        description: errorMessage,
      });
    } finally {
      setIsSendingEmailVerification(false);
    }
  }, [sendEmailVerification, showToast, startEmailVerificationCheck]);

  // Enviar verificación de teléfono
  const handleVerifyPhone = useCallback(async () => {
    console.log("📱 Verificando teléfono:", userPhone);

    if (!userPhone) {
      showToast({
        type: "warning",
        title: "Error",
        description: "No hay número de teléfono registrado",
      });
      return;
    }

    setIsSendingPhoneVerification(true);
    try {
      // Inicializar reCAPTCHA
      initRecaptcha("recaptcha-container-settings");

      // Enviar código OTP
      console.log("📱 Enviando código a:", userPhone);
      const confirmationResult = await sendOTPCode(userPhone);
      setOtpConfirmation(confirmationResult);

      showToast({
        type: "success",
        title: "Código enviado",
        description: "Revisa tu teléfono para el código de verificación",
      });

      // Abrir modal para ingresar código
      setShowPhoneModal(true);
    } catch (error: any) {
      console.error("Error sending phone verification:", error);

      let errorMessage = "No se pudo enviar el código de verificación";

      if (error.code === "auth/too-many-requests") {
        errorMessage = "Demasiados intentos. Intenta más tarde";
      } else if (error.code === "auth/invalid-phone-number") {
        errorMessage = "El número de teléfono no es válido";
      }

      showToast({
        type: "danger",
        title: "Error",
        description: errorMessage,
      });
    } finally {
      setIsSendingPhoneVerification(false);
    }
  }, [userPhone, initRecaptcha, sendOTPCode, setOtpConfirmation, showToast]);

  const handlePhoneVerified = useCallback(() => {
    setPhoneVerified(true);
    setShowPhoneModal(false);
  }, []);

  return {
    emailVerified,
    phoneVerified,
    isCheckingEmail,
    isSendingEmailVerification,
    isSendingPhoneVerification,
    handleVerifyEmail,
    handleVerifyPhone,
    showPhoneModal,
    setShowPhoneModal,
    handlePhoneVerified,
  };
};
