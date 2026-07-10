import { useNavigate } from "@remix-run/react";
import { Controller, useForm } from "react-hook-form";
import { useState } from "react";
import { Divider } from "@heroui/divider";
import { ButtonBack } from "~/components";
import { AtButton, AtTypographic } from "~/lib/atomic";
import { OrForm } from "~/lib/atomic/organisms";
import { MlLabeled, MlPhoneInput } from "~/lib/atomic/molecules";
import {
  validatePhoneValue,
  type MlPhoneInputValue,
} from "~/lib/atomic/molecules/MlPhoneInput";
import { useRegisterStore } from "~/store/registerStore";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { useAuth, useToast } from "~/hooks";
import { DEFAULT_COUNTRY } from "~/utils/countries";

type EmailForm = { email: string };
type PhoneForm = { phone: MlPhoneInputValue };

export default function Register() {
  const { setContact, setConfirmationResult } = useRegisterStore();
  const { sendOTPCode, initRecaptcha } = useFirebaseAuth();
  const { sendConfirmationEmail } = useAuth();
  const [sendConfirmationEmailMutation] = sendConfirmationEmail;
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [type, setType] = useState<"email" | "phone">("email");

  const emailForm = useForm<EmailForm>({
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const phoneForm = useForm<PhoneForm>({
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

  const activeForm = type === "email" ? emailForm : phoneForm;

  const handleSwitch = () => {
    emailForm.reset();
    phoneForm.reset();
    setType((prev) => (prev === "email" ? "phone" : "email"));
  };

  const onSubmit = async (values: EmailForm | PhoneForm) => {
    try {
      if (type === "phone") {
        const { phone } = values as PhoneForm;
        initRecaptcha("recaptcha-container");
        const confirmation = await sendOTPCode(phone.e164);
        setConfirmationResult(confirmation);
        setContact({
          phone: phone.e164,
          email: "",
          registrationType: "PHONE",
        });
      } else {
        const { email } = values as EmailForm;
        await sendConfirmationEmailMutation({ variables: { email } });
        setContact({ email, phone: "", registrationType: "EMAIL" });
      }
      navigate("/auth/verificateRegister");
    } catch (error: any) {
      showToast({
        type: "danger",
        title: "Error al enviar código",
        description: error?.message || "Intenta de nuevo",
      });
    }
  };

  return (
    <div className="flex flex-col justify-start items-center w-full min-h-full">
      <div id="recaptcha-container" />
      <div className="flex flex-col gap-8 w-full min-w-[435px]">
        <ButtonBack to="/auth/login" className="mb-8 w-fit" />
        <AtTypographic level="h2" className="mt-8 text-center">Regístrate</AtTypographic>

        <form
          onSubmit={activeForm.handleSubmit(onSubmit as any)}
          className="flex flex-col gap-4"
        >
          {type === "email" ? (
            <OrForm
              key="email-form"
              form={emailForm as any}
              inputs={[
                {
                  type: "text",
                  name: "email",
                  variant: "bordered",
                  color: "neutral1",
                  input: { placeholder: "Ingresa tu correo electrónico" },
                  labeled: {
                    label: { title: "Correo electrónico" },
                    required: true,
                  },
                  rules: {
                    required: "Campo requerido",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Ingresa un correo electrónico válido",
                    },
                  },
                },
              ]}
            />
          ) : (
            <Controller
              control={phoneForm.control}
              name="phone"
              rules={{
                validate: (v) =>
                  validatePhoneValue(v) ||
                  "Ingresa un número de celular válido",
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
          )}

          <AtButton
            className="bg-light-blue4 rounded-lg w-full text-light-neutral9"
            size="lg"
            type="submit"
            variant="solid"
            isDisabled={
              !activeForm.formState.isValid || activeForm.formState.isSubmitting
            }
            isLoading={activeForm.formState.isSubmitting}
          >
            Validar{" "}
            {type === "email" ? "correo electrónico" : "número de celular"}
          </AtButton>

          <AtTypographic
            level="p"
            color="blue1"
            onClick={handleSwitch}
            className="text-center hover:underline truncate cursor-pointer"
          >
            Deseo continuar con {type === "email" ? "celular" : "correo"}
          </AtTypographic>
        </form>

        <Divider className="bg-light-blue7 my-0" />

        <div className="flex flex-col gap-8 w-full">
          <AtTypographic level="span" className="w-full text-center">¿Ya tienes cuenta?</AtTypographic>
          <AtButton
            className="bg-light-blue1 rounded-lg w-full text-light-neutral9"
            size="lg"
            variant="solid"
            onClick={() => navigate("/auth/login")}
          >
            Accede a tu cuenta
          </AtButton>
        </div>
      </div>
    </div>
  );
}
