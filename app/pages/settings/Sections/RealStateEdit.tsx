import { OrForm, OrFormProps } from "~/lib/atomic/organisms";
import { Accordion, AccordionItem } from "@heroui/accordion";
import { FormProvider } from "react-hook-form";
import { AtAvatar, AtButton, AtTypographic } from "~/lib/atomic";
import { useState, useRef } from "react";
import { useSettingsPage } from "../useSettingsPage";
import useUploadFile from "~/hooks/useUploadFile";
import { BankNameField } from "~/components";
import { createPostalCodeFields } from "~/utils/forms/addressFields";
import { REGEX_PATTERNS } from "~/utils/validation";

// Dirección validada por código postal: al escribir el CP se consulta la API y
// se autocompletan estado (province), ciudad/municipio (city) y colonia.
const workspaceAddress = createPostalCodeFields({
  groupKey: "realStateEditAddress",
  zipFieldName: "address.zip",
  stateFieldName: "address.province",
  municipalityFieldName: "address.city",
  neighborFieldName: "address.neighbor",
  municipalityLabel: "Ciudad",
  required: true,
});

const RealStateEdit = ({
  settings,
}: {
  settings: ReturnType<typeof useSettingsPage>;
}) => {
  const { formWorkspaces, workspace } = settings;
  const [logoPreview, setLogoPreview] = useState<string | null>(
    workspace?.logo || null,
  );
  const [logoUploaded, setLogoUploaded] = useState<boolean>(false);
  const { upload, loadingUpload } = useUploadFile();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLogoChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLogoUploaded(false);

    // Preview local
    const reader = new FileReader();
    reader.onloadend = () => {
      setLogoPreview(reader.result as string);
    };
    reader.readAsDataURL(file);

    // Subir archivo
    try {
      const results = await upload({ logo: [file] });
      console.log(
        "Resultados completos de upload:",
        JSON.stringify(results, null, 2),
      );

      if (results && results.length > 0) {
        const result = results[0];
        console.log("Primer resultado:", result);
        console.log("URL del resultado:", result.url);

        const logoUrl = result.url;

        if (!logoUrl) {
          console.error("La URL del logo está vacía");
          return;
        }

        console.log("Logo URL a guardar:", logoUrl);

        formWorkspaces.setValue("logo", logoUrl, {
          shouldDirty: true,
          shouldValidate: true,
        });

        // Verificar que se guardó
        const currentValue = formWorkspaces.getValues("logo");
        console.log(
          "Valor actual en el formulario después de setValue:",
          currentValue,
        );

        setLogoUploaded(true);
      } else {
        console.error("No se recibieron resultados del upload");
      }
    } catch (error) {
      console.error("Error uploading logo:", error);
      setLogoUploaded(false);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <FormProvider {...formWorkspaces}>
      <div>
        <div className="bg-white mb-4 p-[22px] rounded-lg">
          <AtTypographic level="h2" className="mb-4">
            Logo de la inmobiliaria
          </AtTypographic>
          <div className="flex items-center gap-4">
            <AtAvatar
              isBordered
              className="transition-transform"
              src={logoPreview || workspace?.logo || undefined}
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
                onChange={handleLogoChange}
                className="hidden"
                disabled={loadingUpload}
              />
              <AtTypographic level="p" color="neutral2">
                Formatos: JPG, PNG. Tamaño máximo: 5MB
              </AtTypographic>
              {logoUploaded && (
                <AtTypographic level="p" className="text-green-600">
                  ✓ Logo subido correctamente
                </AtTypographic>
              )}
            </div>
          </div>
        </div>
        <Accordion variant="splitted" className="shadow-none">
          <AccordionItem
            key="1"
            className="shadow-none"
            aria-label="Datos de contacto"
            title="Datos de contacto"
          >
            <OrForm
              form={formWorkspaces}
              inputs={[
                {
                  type: "text",
                  name: "name",
                  variant: "bordered",
                  labeled: {
                    label: {
                      title: "Nombre de la inmobiliaria",
                    },
                    required: true,
                  },
                },
                [
                  {
                    type: "text",
                    name: "email",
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
                    name: "phone",
                    variant: "bordered",
                    labeled: {
                      label: {
                        title: "Teléfono de la inmobiliaria",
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
            aria-label="Dirección de la empresa"
            title="Dirección de la empresa"
          >
            <OrForm
              form={formWorkspaces as any}
              inputs={
                [
                  [
                    {
                      type: "text",
                      name: "address.street",
                      variant: "bordered",
                      labeled: {
                        label: { title: "Calle" },
                        required: true,
                      },
                    },
                    {
                      type: "text",
                      name: "address.number",
                      variant: "bordered",
                      labeled: {
                        label: { title: "Número exterior" },
                        required: true,
                      },
                      rules: {
                        required: "Este campo es requerido",
                        pattern: {
                          value: REGEX_PATTERNS.EXTERIOR_NUMBER,
                          message:
                            "Ingrese un número exterior válido (ej: 123, 45A, 67-B)",
                        },
                      },
                    },
                  ],
                  [
                    {
                      type: "text",
                      name: "address.interior",
                      variant: "bordered",
                      labeled: {
                        label: { title: "Número interior" },
                        required: false,
                      },
                      // Opcional: si se ingresa, debe ser numérico (RHF omite el
                      // pattern cuando el campo está vacío).
                      rules: {
                        pattern: {
                          value: REGEX_PATTERNS.NUMBERS_ONLY,
                          message: "Solo se permiten números",
                        },
                      },
                    },
                    // Código postal: al escribir 5 dígitos consulta la API y
                    // autocompleta estado, ciudad y colonia.
                    workspaceAddress.zip,
                  ],
                  [
                    workspaceAddress.state,
                    workspaceAddress.municipality,
                    workspaceAddress.colonia,
                  ],
                ] as OrFormProps["inputs"]
              }
            />
          </AccordionItem>
          <AccordionItem
            key="3"
            className="shadow-none"
            aria-label="Datos bancarios"
            title="Datos bancarios"
          >
            <OrForm
              form={formWorkspaces}
              inputs={[
                [
                  {
                    type: "text",
                    name: "dataBank.beneficiary",
                    variant: "bordered",
                    labeled: {
                      label: {
                        title: "Beneficiario",
                      },
                      required: true,
                    },
                  },
                  {
                    type: "text",
                    name: "dataBank.CLABE",
                    variant: "bordered",
                    labeled: {
                      label: {
                        title: "CLABE interbancaria",
                      },
                      required: true,
                    },
                  },
                ],
                [
                  {
                    type: "component",
                    name: "dataBank.bankName",
                    component: BankNameField,
                    componentProps: { clabeField: "dataBank.CLABE" },
                    labeled: {
                      label: {
                        title: "Banco",
                      },
                      required: true,
                    },
                  },
                  {
                    type: "text",
                    name: "dataBank.invoice",
                    variant: "bordered",
                    labeled: {
                      label: {
                        title: "Facturación",
                      },
                      required: true,
                    },
                  },
                ],
              ]}
            />
          </AccordionItem>
        </Accordion>
      </div>
    </FormProvider>
  );
};

export default RealStateEdit;
