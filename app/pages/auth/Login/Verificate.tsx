import React, { useState, useRef, useEffect, useCallback } from "react";
import { useLoginStore } from "~/store/loginStore";
import { ButtonBack } from "~/components";
import { useNavigate } from "@remix-run/react";
import { AtButton, AtTypographic } from "~/lib/atomic";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useToast } from "~/hooks";
import { MlInputCode } from "~/lib/atomic/molecules";

const CODE_LENGTH = 6;

export default function Verificate() {
  const navigate = useNavigate();
  const { forgotData, setCode, code, otpConfirmation } = useLoginStore();
  const { verifyOTPCode, sendOTPCode, sendPasswordResetEmailCode } =
    useFirebaseAuth();
  const { showToast } = useToast();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [localCode, setLocalCode] = useState<string[]>(
    Array(CODE_LENGTH).fill(""),
  );
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    if (code && code.length === CODE_LENGTH) {
      setLocalCode(code.split(""));
    }
  }, [code]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = useCallback(
    (index: number, value: string) => {
      const digit = value.slice(-1); // Solo toma el último carácter

      const newCode = [...localCode];
      newCode[index] = digit;
      setLocalCode(newCode);

      // Actualizar el estado global solo cuando el código esté completo
      if (newCode.every((d) => d)) {
        // setCode(newCode.join(''));
      }

      // Mover al siguiente input si hay valor
      if (digit && index < CODE_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [localCode, setCode],
  );

  // Manejo de teclas especiales
  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !localCode[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [localCode],
  );

  // Manejo de pegado de código
  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pastedData = e.clipboardData.getData("text/plain").trim();

      if (pastedData.length === CODE_LENGTH && /^\d+$/.test(pastedData)) {
        const newCode = pastedData.split("");
        setLocalCode(newCode);
        // setCode(pastedData);
        inputRefs.current[CODE_LENGTH - 1]?.focus();
      }
    },
    [setCode],
  );

  const handleVerifyClick = useCallback(async () => {
    const completeCode = localCode.join("");
    setCode(completeCode);

    // Si hay confirmación OTP (verificación por teléfono)
    if (otpConfirmation && forgotData.phone) {
      setIsVerifying(true);
      try {
        await verifyOTPCode(otpConfirmation, completeCode);

        showToast({
          type: "success",
          title: "Código verificado",
          description: "Tu identidad ha sido confirmada",
        });

        navigate("/auth/resetPassword");
      } catch (error: any) {
        console.error("Error verificando código:", error);

        // Detectar errores de servidor/red
        if (
          error?.code === "auth/network-request-failed" ||
          error?.message?.includes("Failed to fetch") ||
          error?.message?.includes("NetworkError") ||
          error?.message?.includes("network")
        ) {
          showToast({
            type: "danger",
            title: "Error de conexión con el servidor",
            description:
              "No se puede conectar con el servidor. Por favor, intenta nuevamente.",
          });
          console.error("❌ Error de servidor en verificación:", error);
          // Redirigir a login
          navigate("/auth/login");
          return;
        }

        showToast({
          type: "danger",
          title: "Código inválido",
          description: "El código ingresado no es correcto. Intenta de nuevo.",
        });
        // Limpiar el código
        setLocalCode(Array(CODE_LENGTH).fill(""));
        inputRefs.current[0]?.focus();
      } finally {
        setIsVerifying(false);
      }
    } else {
      // Para email, solo navegar (implementar lógica de email después)
      navigate("/auth/resetPassword");
    }
  }, [
    localCode,
    setCode,
    otpConfirmation,
    forgotData,
    verifyOTPCode,
    navigate,
    showToast,
  ]);

  const onResend = useCallback(async () => {
    setIsResending(true);
    try {
      if (forgotData.phone) {
        // Reenviar código SMS
        const confirmationResult = await sendOTPCode(forgotData.phone);
        useLoginStore.getState().setOtpConfirmation(confirmationResult);

        showToast({
          type: "success",
          title: "Código reenviado",
          description: "Revisa tu teléfono para el nuevo código",
        });
      } else if (forgotData.email) {
        // Reenviar email
        await sendPasswordResetEmailCode(forgotData.email);

        showToast({
          type: "success",
          title: "Correo reenviado",
          description: "Revisa tu correo para las instrucciones",
        });
      } else {
        showToast({
          type: "warning",
          title: "Error",
          description: "No se encontró información de contacto",
        });
        return;
      }

      // Limpiar el código actual
      setLocalCode(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    } catch (error: any) {
      console.error("Error reenviando código:", error);

      // Detectar errores de servidor/red
      if (
        error?.code === "auth/network-request-failed" ||
        error?.message?.includes("Failed to fetch") ||
        error?.message?.includes("NetworkError") ||
        error?.message?.includes("network")
      ) {
        showToast({
          type: "danger",
          title: "Error de conexión con el servidor",
          description:
            "No se puede conectar con el servidor. Por favor, intenta nuevamente.",
        });
        console.error("❌ Error de servidor al reenviar código:", error);
        // Redirigir a login
        navigate("/auth/login");
        return;
      }

      showToast({
        type: "danger",
        title: "Error",
        description: "No se pudo reenviar. Intenta de nuevo.",
      });
    } finally {
      setIsResending(false);
    }
  }, [
    forgotData.phone,
    forgotData.email,
    sendOTPCode,
    sendPasswordResetEmailCode,
    showToast,
  ]);

  const contactMethod = forgotData.email || forgotData.phone;

  return (
    <div className="flex flex-col justify-between items-center w-full min-h-full">
      <div className="flex flex-col gap-8 max-w-[459px]">
        <ButtonBack to="/auth/forgot" className="mb-16 -ml-16 w-fit" />
        <div className="text-center">
          <AtTypographic
            level="h1"
            color="blue1"
            className="mb-12 text-center"
          >
            Bienvenido a Rentiva
          </AtTypographic>
          <AtTypographic level="h2" color="neutral1" className="mb-8">
            ¿Olvidaste la contraseña?
          </AtTypographic>
          <AtTypographic level="p" color="neutral4" className="mb-4">
            {forgotData.phone
              ? `Ingresa el código de verificación que enviamos a ${contactMethod}`
              : `Revisa tu correo ${contactMethod} y haz clic en el enlace para restablecer tu contraseña. Si prefieres, también puedes ingresar el código que aparece en el correo.`}
          </AtTypographic>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-6 max-w-[459px]">
        <MlInputCode
          code={localCode}
          inputRefs={inputRefs}
          handleChange={handleChange}
          handleKeyDown={handleKeyDown}
          handlePaste={handlePaste}
          CODE_LENGTH={CODE_LENGTH}
        />

        <AtButton
          size="lg"
          variant="solid"
          className="bg-light-blue4 w-full text-light-neutral9"
          radius="sm"
          onPress={handleVerifyClick}
          isDisabled={localCode.some((digit) => !digit) || isVerifying}
          isLoading={isVerifying}
        >
          {isVerifying ? "Verificando..." : "Verificar código"}
        </AtButton>
        <AtTypographic level="p" color="neutral4" className="mb-0">
          ¿No recibiste el código?
        </AtTypographic>
        <AtButton
          size="lg"
          variant="ghost"
          onClick={onResend}
          className="w-full text-blue-600 hover:text-blue-800 text-sm"
          radius="sm"
          isDisabled={isResending}
          isLoading={isResending}
        >
          {isResending ? "Reenviando..." : "Reenviar código"}
        </AtButton>
      </div>
    </div>
  );
}
