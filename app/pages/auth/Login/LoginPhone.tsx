import { Divider } from "@heroui/divider";
import { useNavigate } from "@remix-run/react";
import { Controller, useForm } from "react-hook-form";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { MlLabeled, MlPhoneInput } from "~/lib/atomic/molecules";
import {
  validatePhoneValue,
  type MlPhoneInputValue,
} from "~/lib/atomic/molecules/MlPhoneInput";
import { ButtonBack } from "~/components";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useToast } from "~/hooks";
import { useLoginStore } from "~/store/loginStore";
import { DEFAULT_COUNTRY } from "~/utils/countries";

type PhoneForm = { phone: MlPhoneInputValue };

export default function LoginPhone() {
  const { sendOTPCode, initRecaptcha } = useFirebaseAuth();
  const { setOtpConfirmation, setForgotData } = useLoginStore();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const form = useForm<PhoneForm>({
    mode: "onChange",
    defaultValues: {
      phone: {
        iso2: DEFAULT_COUNTRY.iso2,
        dialCode: DEFAULT_COUNTRY.dialCode,
        national: "",
        e164: "",
      },
    },
  });

  const onSubmit = async ({ phone }: PhoneForm) => {
    try {
      initRecaptcha("recaptcha-container-login-phone");
      const confirmation = await sendOTPCode(phone.e164);
      setOtpConfirmation(confirmation);
      setForgotData({ email: "", phone: phone.e164 });
      navigate("/auth/loginVerificate");
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error al enviar código",
        description: error?.message || "Intenta de nuevo",
      });
    }
  };

  return (
    <div className="flex justify-center items-center w-full">
      <div className="flex flex-col gap-8 pb-8 min-w-[435px]">
        <div id="recaptcha-container-login-phone" />
        <ButtonBack to="/auth/login" className="-ml-2 w-fit" />
        <AtTypographic level="h1" color="blue1" className="text-center">
          Bienvenido a Rentiva
        </AtTypographic>
        <AtTypographic level="h2" className="mt-4 text-center">
          Inicia sesión con tu celular
        </AtTypographic>
        <AtTypographic level="p" color="neutral4" className="text-center">
          Te enviaremos un código de 6 dígitos por SMS
        </AtTypographic>

        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col gap-6"
        >
          <Controller
            control={form.control}
            name="phone"
            rules={{
              validate: (v) =>
                validatePhoneValue(v) || "Ingresa un número de celular válido",
            }}
            render={({ field, fieldState }) => (
              <MlLabeled
                label={{ title: "Celular" }}
                required
                error={!!fieldState.error}
                errorLabel={{ title: fieldState.error?.message ?? "" }}
              >
                <MlPhoneInput
                  name={field.name}
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  isInvalid={!!fieldState.error}
                />
              </MlLabeled>
            )}
          />

          <AtButton
            className="bg-light-blue4 rounded-lg w-full text-light-neutral8"
            size="lg"
            type="submit"
            variant="solid"
            isDisabled={!form.formState.isValid || form.formState.isSubmitting}
            isLoading={form.formState.isSubmitting}
          >
            Enviar código
          </AtButton>
        </form>

        <Divider className="bg-light-blue7 my-0" />

        <AtButton
          className="bg-light-blue1 rounded-lg w-full text-light-neutral8"
          size="lg"
          variant="solid"
          onClick={() => navigate("/auth/login")}
        >
          Iniciar sesión con correo
        </AtButton>
      </div>
    </div>
  );
}
