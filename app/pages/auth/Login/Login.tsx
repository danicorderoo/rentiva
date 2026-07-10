import { Divider } from "@heroui/divider";
import { Icon } from "@iconify/react";
import { Link, useNavigate } from "@remix-run/react";
import { useForm } from "react-hook-form";
import DemoLoginCard from "~/components/DemoLoginCard";
import { useToast } from "~/hooks";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { DEMO_MODE } from "~/mocks";
import { inputsLogin } from "~/utils/forms/formLogin";

export default function Login() {
  const { getLoggedUser, loginWithEmail } = useFirebaseAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const form = useForm<any>({
    mode: "all",
    reValidateMode: "onChange",
  });

  const handleRegister = () => {
    navigate("/auth/register");
  };

  const handleLogin = async () => {
    const values = form.getValues();
    if (!values.email || !values.password)
      return showToast({
        type: "danger",
        title: "Error de autenticación",
        description: "Faltan datos",
      });

    try {
      const user = await loginWithEmail(values.email, values.password);

      if (user) {
        navigate("/dashboard");
      }
    } catch (error: any) {
      // Detectar errores de servidor/red
      if (
        error?.code === "auth/cors-error" ||
        error?.code === "auth/network-request-failed" ||
        error?.message?.includes("CORS") ||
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
        console.error("❌ Error de servidor en login:", error);
        // Redirigir a login para limpiar el estado
        navigate("/auth/login");
        return null;
      }

      // Otros errores de autenticación
      showToast({
        type: "warning",
        title: "Error de autenticación",
        description: "Credenciales incorrectas",
      });
      console.error("❌ Error de login:", error);
    }
    return null;
  };

  return (
    <div className="flex justify-center items-center w-full">
      <div className="flex flex-col gap-8 pb-8 min-w-[435px]">
        <AtTypographic level="h1" color="blue1" className="text-center">
          Bienvenido a Rentiva
        </AtTypographic>
        <AtTypographic level="h2" className="mt-8 text-center">
          Inicia sesión
        </AtTypographic>
        {DEMO_MODE && <DemoLoginCard />}
        <div onKeyDown={(e) => e.key === "Enter" && handleLogin()}>
          <OrForm form={form} inputs={inputsLogin} />
        </div>

        <AtButton
          className="bg-light-blue4 rounded-lg w-full text-light-neutral8"
          size="lg"
          onClick={handleLogin}
          variant="solid"
        >
          Iniciar sesión
        </AtButton>

        <AtButton
          className="rounded-lg w-full border border-light-blue1 bg-transparent text-light-blue1"
          size="lg"
          variant="bordered"
          onClick={() => navigate("/auth/loginPhone")}
          startContent={
            <Icon icon="material-symbols:smartphone-outline-rounded" className="size-5" />
          }
        >
          Iniciar sesión con celular
        </AtButton>

        <div className="flex justify-center">
          <Link
            to={"/auth/forgot"}
            className="font-semibold text-light-blue1 text-sm hover:underline truncate"
          >
            ¿Olvidaste la contraseña?
          </Link>
        </div>
        <Divider className="bg-light-blue7 my-0" />
        <div className="w-full">
          <AtTypographic
            level="p"
            color="neutral1"
            className="mb-4 w-full text-center"
          >
            ¿No tienes cuenta?
          </AtTypographic>
          <AtButton
            className="bg-light-blue1 rounded-lg w-full text-light-neutral8"
            size="lg"
            variant="solid"
            onClick={handleRegister}
          >
            Registrarme gratis
          </AtButton>
        </div>
      </div>
    </div>
  );
}

/* TEST */
