import { useNavigate } from "@remix-run/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ButtonBack } from "~/components";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { MlInputCode } from "~/lib/atomic/molecules";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useToast } from "~/hooks";
import { useLoginStore } from "~/store/loginStore";

const CODE_LENGTH = 6;

export default function LoginVerificate() {
  const navigate = useNavigate();
  const { verifyOTPCode, sendOTPCode, initRecaptcha } = useFirebaseAuth();
  const { showToast } = useToast();
  const { forgotData, otpConfirmation, setOtpConfirmation } = useLoginStore();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const hasVerifiedRef = useRef(false);
  const [localCode, setLocalCode] = useState<string[]>(
    Array(CODE_LENGTH).fill(""),
  );
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const phone = forgotData.phone || "";

  useEffect(() => {
    // Tras una verificación exitosa limpiamos otpConfirmation y navegamos al
    // dashboard; no rebotar a loginPhone por ese cambio de estado.
    if (hasVerifiedRef.current) return;
    if (!phone || !otpConfirmation) {
      navigate("/auth/loginPhone");
      return;
    }
    inputRefs.current[0]?.focus();
  }, [phone, otpConfirmation, navigate]);

  const handleChange = useCallback(
    (index: number, value: string) => {
      const digit = value.slice(-1);
      const next = [...localCode];
      next[index] = digit;
      setLocalCode(next);
      if (digit && index < CODE_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [localCode],
  );

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !localCode[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    },
    [localCode],
  );

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = e.clipboardData.getData("text/plain").trim();
      if (pasted.length === CODE_LENGTH && /^\d+$/.test(pasted)) {
        setLocalCode(pasted.split(""));
        inputRefs.current[CODE_LENGTH - 1]?.focus();
      }
    },
    [],
  );

  const onVerify = useCallback(async () => {
    if (!otpConfirmation) return;
    setIsVerifying(true);
    try {
      await verifyOTPCode(otpConfirmation, localCode.join(""));
      hasVerifiedRef.current = true;
      setOtpConfirmation(null);
      showToast({
        type: "success",
        title: "Sesión iniciada",
        description: "Bienvenido de nuevo",
      });
      navigate("/dashboard");
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Código inválido",
        description: error?.message || "El código ingresado no es correcto",
      });
      setLocalCode(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
    } finally {
      setIsVerifying(false);
    }
  }, [otpConfirmation, localCode, verifyOTPCode, setOtpConfirmation, navigate, showToast]);

  const onResend = useCallback(async () => {
    if (!phone) return;
    setIsResending(true);
    try {
      initRecaptcha("recaptcha-container-login-verify");
      const confirmation = await sendOTPCode(phone);
      setOtpConfirmation(confirmation);
      setLocalCode(Array(CODE_LENGTH).fill(""));
      inputRefs.current[0]?.focus();
      showToast({
        type: "success",
        title: "Código reenviado",
        description: `Se envió un nuevo código a ${phone}`,
      });
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error al reenviar",
        description: error?.message || "Intenta de nuevo",
      });
    } finally {
      setIsResending(false);
    }
  }, [phone, initRecaptcha, sendOTPCode, setOtpConfirmation, showToast]);

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-full">
      <div id="recaptcha-container-login-verify" />
      <div className="flex flex-col gap-8 max-w-[459px]">
        <ButtonBack to="/auth/loginPhone" className="mb-8 -ml-16 w-fit" />
        <div className="text-center">
          <AtTypographic level="h2" color="neutral1" className="mb-4">
            Verifica tu número de celular
          </AtTypographic>
          <AtTypographic level="p" color="neutral4" className="mb-4">
            Ingresa el código de 6 dígitos que enviamos al {phone}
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
          onPress={onVerify}
          isDisabled={localCode.some((d) => !d) || isVerifying}
          isLoading={isVerifying}
        >
          {isVerifying ? "Verificando..." : "Iniciar sesión"}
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
