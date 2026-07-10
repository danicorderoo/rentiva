import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@heroui/button";
import { useLoginStore } from "~/store/loginStore";
import { ButtonBack, InputLabel } from "../../../components";
import { useNavigate } from "@remix-run/react";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { useForm } from "react-hook-form";
import { inputsForgotEmail, inputsForgotPhone } from "~/utils/forms/formLogin";
import { OrForm } from "~/lib/atomic/organisms";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useToast } from "~/hooks";

export default function Forgot() {
  const navigate = useNavigate();
  const [type, setType] = useState<"email" | "phone">("email");
  const { setForgotData, setOtpConfirmation } = useLoginStore();
  const [isDisabled, setIsDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { initRecaptcha, sendOTPCode, sendPasswordResetEmailCode } =
    useFirebaseAuth();
  const { showToast } = useToast();

  const form = useForm<any>({
    mode: "all",
    reValidateMode: "onChange",
  });

  // Inicializar reCAPTCHA cuando el componente se monta
  useEffect(() => {
    if (type === "phone") {
      try {
        initRecaptcha();
      } catch (error) {
        console.error("Error inicializando reCAPTCHA:", error);
      }
    }
  }, [type, initRecaptcha]);

  const email = useMemo(() => {
    return form.watch("email") ?? "";
  }, [form.watch("email")]);
  const phone = useMemo(() => {
    return form.watch("phone") ?? "";
  }, [form.watch("phone")]);

  useEffect(() => {
    if (email !== "" || phone !== "") {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [email, phone]);

  const handleSendCode = async () => {
    setIsLoading(true);
    try {
      if (type === "phone") {
        // Enviar código OTP por SMS
        const phoneNumber = form.getValues("data.phone");
        if (!phoneNumber) {
          showToast({
            type: "warning",
            title: "Error",
            description: "Por favor ingresa un número de teléfono",
          });
          setIsLoading(false);
          return;
        }

        const confirmationResult = await sendOTPCode(phoneNumber);
        setOtpConfirmation(confirmationResult);

        showToast({
          type: "success",
          title: "Código enviado",
          description: "Revisa tu teléfono para el código de verificación",
        });

        setForgotData({
          email: "",
          phone: phoneNumber,
        });
      } else {
        // Enviar email de reset de contraseña
        const emailValue = form.getValues("email");

        console.log("📧 Intentando enviar email a:", emailValue);

        if (!emailValue) {
          showToast({
            type: "warning",
            title: "Error",
            description: "Por favor ingresa un correo electrónico",
          });
          setIsLoading(false);
          return;
        }

        console.log("📧 Llamando a sendPasswordResetEmailCode...");
        await sendPasswordResetEmailCode(emailValue);
        console.log("✅ Email enviado exitosamente");

        showToast({
          type: "success",
          title: "Correo enviado",
          description:
            "Revisa tu correo (incluyendo spam) para las instrucciones de recuperación",
        });

        setForgotData({
          email: emailValue,
          phone: "",
        });
      }

      navigate("/auth/verificate");
    } catch (error: any) {
      console.error("❌ Error completo:", error);
      console.error("❌ Error code:", error.code);
      console.error("❌ Error message:", error.message);

      // Detectar errores de servidor/red primero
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
        console.error("❌ Error de servidor al enviar código:", error);
        // Redirigir a login
        navigate("/auth/login");
        return;
      }

      let errorMessage = "No se pudo enviar. Intenta de nuevo.";

      // Mensajes de error específicos de Firebase
      if (error.code === "auth/user-not-found") {
        errorMessage =
          "No existe una cuenta con este correo electrónico. Por favor regístrate primero.";
      } else if (error.code === "auth/invalid-email") {
        errorMessage = "El correo electrónico no es válido";
      } else if (error.code === "auth/too-many-requests") {
        errorMessage = "Demasiados intentos. Intenta más tarde";
      } else if (error.code === "auth/missing-email") {
        errorMessage = "Por favor ingresa un correo electrónico";
      } else if (error.message) {
        errorMessage = error.message;
      }

      showToast({
        type: "danger",
        title: "Error",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-between items-center w-full min-h-full">
      <div className="flex flex-col gap-1 max-w-[459px]">
        <ButtonBack to="/auth/login" className="mb-16 w-fit" />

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
            Ingrese la{" "}
            {type === "email"
              ? "dirección de correo electrónico"
              : "número de celular"}{" "}
            que utilizó cuando se unió y le enviaremos instrucciones para
            restablecer su contraseña.
          </AtTypographic>

          <AtTypographic level="p" color="neutral4" className="mb-8">
            Por razones de seguridad, NO almacenamos su contraseña. Así que
            tenga la seguridad de que nunca le enviaremos su contraseña por
            correo electrónico.
          </AtTypographic>
        </div>

        {type && (
          <div className="flex flex-col gap-4">
            {type === "email" && (
              <OrForm form={form} inputs={inputsForgotEmail} />
            )}
            {type === "phone" && (
              <OrForm form={form} inputs={inputsForgotPhone} />
            )}
            <AtButton
              size="lg"
              variant="solid"
              className="bg-light-blue4 w-full text-light-neutral9"
              radius="sm"
              onClick={handleSendCode}
              isDisabled={isDisabled || isLoading}
              isLoading={isLoading}
            >
              {isLoading ? "Enviando..." : "Enviar instrucciones"}
            </AtButton>

            {/* Contenedor invisible para reCAPTCHA */}
            <div id="recaptcha-container"></div>

            <AtButton
              onClick={() => {
                setType(type === "email" ? "phone" : "email");
              }}
              className="bg-transparent font-semibold text-light-blue1 text-sm hover:underline truncate"
            >
              Deseo continuar con{" "}
              {type === "phone" ? "correo electrónico" : "celular"}
            </AtButton>
          </div>
        )}
      </div>
    </div>
  );
}
