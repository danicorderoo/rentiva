import { ButtonBack } from "../../../components";
import { useNavigate } from "@remix-run/react";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import { inputsPassword } from "~/utils/forms/formLogin";
import { useForm } from "react-hook-form";
import { useToast } from "~/hooks";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useLoginStore } from "~/store/loginStore";
import { useState } from "react";

export default function ResetPassword() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { confirmPasswordResetWithCode } = useFirebaseAuth();
  const { code } = useLoginStore();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<any>({
    mode: "all",
    reValidateMode: "onChange",
    defaultValues: {
      "new-password": "",
      password: "",
    },
  });

  const handleSubmit = async (data: any) => {
    setIsLoading(true);
    try {
      // Verificar que las contraseñas coincidan
      if (data["new-password"] !== data.password) {
        showToast({
          title: "Error",
          description: "Las contraseñas no coinciden",
          type: "warning",
        });
        setIsLoading(false);
        return;
      }

      // Confirmar el cambio de contraseña con Firebase
      if (code) {
        await confirmPasswordResetWithCode(code, data.password);
      }

      showToast({
        title: "Contraseña actualizada",
        description: "Tu contraseña ha sido actualizada correctamente",
        type: "success",
      });

      navigate("/auth/login");
    } catch (error: any) {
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
        console.error("❌ Error de servidor al cambiar contraseña:", error);
        // Redirigir a login
        navigate("/auth/login");
        return;
      }

      let errorMessage = "No se pudo actualizar la contraseña";

      if (error.code === "auth/expired-action-code") {
        errorMessage = "El código ha expirado. Solicita uno nuevo.";
      } else if (error.code === "auth/invalid-action-code") {
        errorMessage = "El código no es válido. Solicita uno nuevo.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "La contraseña es muy débil. Usa al menos 6 caracteres.";
      }

      showToast({
        title: "Error",
        description: errorMessage,
        type: "danger",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleButtonClick = async () => {
    // Trigger validation manualmente
    const isValid = await form.trigger();

    if (!isValid) {
      showToast({
        title: "Error de validación",
        description: "Por favor completa todos los campos correctamente",
        type: "warning",
      });
      return;
    }

    // Si es válido, ejecutar el submit
    form.handleSubmit(handleSubmit)();
  };

  return (
    <div className="flex flex-col justify-center items-center w-full min-h-full">
      <div className="flex flex-col gap-8 min-w-[435px]">
        <div className="mb-6 min-w-[435px]">
          <ButtonBack to="/auth/verificate" className="mb-16 -ml-16 w-fit" />

          <AtTypographic
            level="h1"
            color="blue1"
            className="mb-12 text-center"
          >
            Bienvenido a Rentiva
          </AtTypographic>
        </div>

        <div className="flex flex-col items-center space-y-6 max-w-[459px]">
          <AtTypographic level="h2" color="neutral1" className="mb-8">
            Reestablece tu contraseña
          </AtTypographic>
          <div className="w-full">
            <OrForm form={form} inputs={inputsPassword} className="w-full" />
          </div>
          <AtButton
            className="bg-light-blue4 rounded-lg w-full text-light-neutral9"
            size="lg"
            type="button"
            variant="solid"
            onClick={handleButtonClick}
            isDisabled={isLoading}
            isLoading={isLoading}
          >
            {isLoading ? "Cambiando..." : "Cambiar contraseña"}
          </AtButton>
        </div>
      </div>
    </div>
  );
}
