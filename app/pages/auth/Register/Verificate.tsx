import { useNavigate, useSearchParams } from "@remix-run/react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ButtonBack } from "~/components";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { MlInputCode } from "~/lib/atomic/molecules";
import { useRegisterStore } from "~/store/registerStore";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useAuth, useToast } from "~/hooks";

const CODE_LENGTH = 6;

export default function Verificate() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setCode, data, confirmationResult, setConfirmationResult } =
    useRegisterStore();
  const { verifyOTPCode, sendOTPCode, initRecaptcha } = useFirebaseAuth();
  const { sendConfirmationEmail, validateConfirmationToken } = useAuth();
  const [sendConfirmationEmailMutation] = sendConfirmationEmail;
  const [validateConfirmationTokenMutation] = validateConfirmationToken;
  const { showToast } = useToast();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [localCode, setLocalCode] = useState<string[]>(
    Array(CODE_LENGTH).fill(""),
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const isPhone = !!data.phone;
  const contactMethod = data.email || data.phone;
  // Token de confirmación del enlace del correo. El botón "Ya verifiqué mi
  // correo" solo aparece cuando el usuario llega con el token en la URL.
  const token = searchParams.get("token");

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = useCallback(
    (index: number, value: string) => {
      const digit = value.slice(-1);
      const newCode = [...localCode];
      newCode[index] = digit;
      setLocalCode(newCode);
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
      const pastedData = e.clipboardData.getData("text/plain").trim();
      if (pastedData.length === CODE_LENGTH && /^\d+$/.test(pastedData)) {
        const newCode = pastedData.split("");
        setLocalCode(newCode);
        inputRefs.current[CODE_LENGTH - 1]?.focus();
      }
    },
    [],
  );

  const handleVerifyClick = useCallback(async () => {
    const completeCode = localCode.join("");
    setIsLoading(true);
    try {
      if (isPhone) {
        if (!confirmationResult) {
          throw new Error(
            "No hay sesión de verificación activa. Regresa e intenta de nuevo.",
          );
        }
        await verifyOTPCode(confirmationResult, completeCode);
        setConfirmationResult(null);
        setCode(completeCode);
      } else {
        const token = searchParams.get("token");
        if (!token) {
          throw new Error(
            "Token de confirmación no encontrado. Abre el enlace desde tu correo.",
          );
        }
        await validateConfirmationTokenMutation({ variables: { token } });
        setCode(token);
      }
      navigate("/auth/formRegister");
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Código incorrecto",
        description:
          error?.graphQLErrors?.[0]?.message ||
          error?.message ||
          "El código ingresado no es válido",
      });
    } finally {
      setIsLoading(false);
    }
  }, [
    localCode,
    isPhone,
    confirmationResult,
    verifyOTPCode,
    validateConfirmationTokenMutation,
    searchParams,
  ]);

  const onResend = useCallback(async () => {
    setIsResending(true);
    try {
      if (isPhone) {
        initRecaptcha("recaptcha-container-verificate");
        const confirmation = await sendOTPCode(data.phone);
        setConfirmationResult(confirmation);
      } else {
        await sendConfirmationEmailMutation({
          variables: { email: data.email },
        });
      }
      showToast({
        type: "success",
        title: "Código reenviado",
        description: `Se envió un nuevo código a ${contactMethod}`,
      });
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error al reenviar",
        description:
          error?.graphQLErrors?.[0]?.message ||
          error?.message ||
          "Intenta de nuevo",
      });
    } finally {
      setIsResending(false);
    }
  }, [isPhone, data, sendOTPCode, sendConfirmationEmailMutation, initRecaptcha]);

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-full">
      <div id="recaptcha-container-verificate" />
      <div className="flex flex-col gap-8 max-w-[459px]">
        <ButtonBack to="/auth/register" className="mb-16 -ml-16 w-fit" />
        <div className="text-center">
          <AtTypographic level="h2" color="neutral1" className="mb-8">
            Verifica tu {isPhone ? "número de celular" : "correo"}
          </AtTypographic>
          <AtTypographic level="p" color="neutral4" className="mb-4">
            {isPhone
              ? `Ingresa el código de 6 dígitos que enviamos al ${contactMethod}`
              : `Revisa tu bandeja de entrada en ${contactMethod} y haz clic en el enlace de verificación`}
            <br />
            ¿No es tu {isPhone ? "número" : "correo"}?
          </AtTypographic>
          <AtTypographic
            level="p"
            color="blue1"
            onClick={() => navigate("/auth/register")}
            className="mb-8 text-center hover:underline truncate cursor-pointer"
          >
            Cambiar {isPhone ? "celular" : "correo"}
          </AtTypographic>
        </div>
      </div>

      <div className="flex flex-col items-center space-y-6 max-w-[459px]">
        {isPhone && (
          <MlInputCode
            code={localCode}
            inputRefs={inputRefs}
            handleChange={handleChange}
            handleKeyDown={handleKeyDown}
            handlePaste={handlePaste}
            CODE_LENGTH={CODE_LENGTH}
          />
        )}
        {isPhone && (
          <AtButton
            className="bg-light-blue4 rounded-lg w-full text-light-neutral9"
            size="lg"
            type="submit"
            variant="solid"
            onPress={handleVerifyClick}
            isDisabled={localCode.some((digit) => !digit) || isLoading}
            isLoading={isLoading}
          >
            Verificar código
          </AtButton>
        )}
        {!isPhone && token && (
          <AtButton
            className="bg-light-blue4 rounded-lg w-full text-light-neutral9"
            size="lg"
            variant="solid"
            onPress={handleVerifyClick}
            isLoading={isLoading}
          >
            Ya verifiqué mi correo
          </AtButton>
        )}
        <AtTypographic level="p" color="neutral4" className="mb-0">
          ¿No recibiste el código?
        </AtTypographic>
        <AtButton
          size="lg"
          variant="ghost"
          onClick={onResend}
          isLoading={isResending}
          className="w-full text-blue-600 hover:text-blue-800 text-sm"
          radius="sm"
        >
          Reenviar {isPhone ? "código" : "correo"}
        </AtButton>
      </div>
    </div>
  );
}
