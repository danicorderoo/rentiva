import { FormProvider } from "react-hook-form";
import { AtAvatar, AtButton, AtTypographic, MlValidationInput, OrForm } from "~/lib/atomic";
import { InputLabel } from "~/components";
import { useState, useRef } from "react";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { useSettingsPage } from "../useSettingsPage";
import { useUploadFile } from "~/hooks";

const AccountEdit = ({
  settings,
}: {
  settings: ReturnType<typeof useSettingsPage>;
}) => {
  const { formUser, user } = settings;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(
    user?.photo || null,
  );
  const { handleFileSelect, upload, loadingUpload } = useUploadFile();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Preview local
    const reader = new FileReader();
    reader.onloadend = () => {
      setPhotoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Subir archivo
    handleFileSelect("photo", file);
    try {
      const results = await upload({ photo: [file] });
      if (results && results.length > 0) {
        formUser.setValue("data.photo", results[0].url);
      }
    } catch (error) {
      console.error("Error uploading photo:", error);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <FormProvider {...formUser}>
      <div className="bg-white mb-4 p-[22px] rounded-lg">
        <AtTypographic level="h2" className="mb-4">Foto de perfil</AtTypographic>
        <div className="flex items-center gap-4">
          <AtAvatar
            isBordered
            className="transition-transform"
            src={photoPreview || user?.photo}
            size="lg"
          />
          <div className="flex flex-col gap-2">
            <AtButton
              size="sm"
              color="blue1"
              variant="solid"
              isLoading={loadingUpload}
              onClick={handleButtonClick}
            >
              Subir foto
            </AtButton>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
              disabled={loadingUpload}
            />
            <AtTypographic level="p" color="neutral2">
              Formatos: JPG, PNG. Tamaño máximo: 5MB
            </AtTypographic>
          </div>
        </div>
      </div>
      <Accordion variant="splitted" className="shadow-none">
        <AccordionItem
          key="4"
          className="shadow-none"
          aria-label="Datos de contacto"
          title="Datos de contacto"
        >
          <OrForm
            form={formUser}
            inputs={[
              [
                {
                  type: "text",
                  name: "data.name",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Nombre(s)",
                    },
                    required: true,
                  },
                },
                {
                  type: "text",
                  name: "data.surename",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Apellido(s)",
                    },
                    required: true,
                  },
                },
              ],
              [
                {
                  type: "text",
                  name: "data.email",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Correo electrónico",
                    },
                    required: true,
                  },
                },
                {
                  type: "text",
                  name: "data.phone",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Celular",
                    },
                    required: true,
                  },
                },
              ],
            ]}
          />
        </AccordionItem>
        <AccordionItem
          key="2"
          className="shadow-none"
          aria-label="Dirección personal"
          title="Dirección personal"
        >
          <OrForm
            form={formUser}
            inputs={[
              [
                {
                  type: "text",
                  name: "data.address.province",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Provincia",
                    },
                    required: true,
                  },
                },
                {
                  type: "text",
                  name: "data.address.city",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Ciudad",
                    },
                    required: true,
                  },
                },
              ],
              [
                {
                  type: "text",
                  name: "data.address.neighbor",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Colonia",
                    },
                    required: true,
                  },
                },
                {
                  type: "text",
                  name: "data.address.street",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Calle",
                    },
                    required: true,
                  },
                },
              ],
              [
                {
                  type: "text",
                  name: "data.address.number",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Número exterior",
                    },
                    required: true,
                  },
                },
                {
                  type: "text",
                  name: "data.address.interior",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Número interior",
                    },
                    required: false,
                  },
                },
                {
                  type: "text",
                  name: "data.address.zip",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Código postal",
                    },
                    required: true,
                  },
                },
              ],
            ]}
          />
        </AccordionItem>
        <AccordionItem
          key="5"
          className="shadow-none"
          aria-label="Cambiar contraseña"
          title="Cambiar contraseña"
        >
          <div className="flex flex-wrap gap-4 py-4">
            <div className="w-full md:w-[calc(50%-0.5rem)]">
              <MlValidationInput
                label="Nueva contraseña"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                rules={[
                  {
                    label: "Debe contener al menos 8 caracteres",
                    validator: (value: string) => value.length >= 8,
                  },
                  {
                    label: "Almenos una mayuscula",
                    validator: (value: string) => /[A-Z]/.test(value),
                  },
                  {
                    label: "Debe contener al menos 1 caracter numérico",
                    validator: (value: string) => /\d/.test(value),
                  },
                  {
                    label: "Debe contener al menos 1 caracter especial",
                    validator: (value: string) => /[!@#$%^&*]/.test(value),
                  },
                ]}
                inputWrapperClassName="flex flex-col gap-2"
              />
            </div>
            <div className="w-full md:w-[calc(50%-0.5rem)]">
              <InputLabel
                label="Confirma la contraseña"
                name="confirmPassword"
                type="password"
                placeholder="Ingresa tu contraseña"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                variant="bordered"
              />
            </div>
          </div>
        </AccordionItem>
      </Accordion>
    </FormProvider>
  );
};

export default AccountEdit;
